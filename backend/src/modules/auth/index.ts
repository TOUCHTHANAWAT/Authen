import { Elysia, t, type Cookie } from "elysia";
import { eq } from "drizzle-orm";
import { db } from "../../db";
import { users } from "../../db/schema";
import { config } from "../../config";
import { jwtPlugin } from "../../plugins/jwt";
import { authGuard } from "../../plugins/auth-guard";
import {
  createRefreshRecord,
  consumeRefreshRecord,
  revokeRefreshRecord,
} from "./service";

type Cookies = Record<string, Cookie<any>>;
type Signer = { sign: (payload: Record<string, any>) => Promise<string> };

const base = {
  httpOnly: true,
  secure: config.isProd,
  sameSite: "lax" as const,
};

// ออก token คู่ใหม่ แล้วฝังลง cookie
async function startSession(
  userId: number,
  cookie: Cookies,
  accessJwt: Signer,
  refreshJwt: Signer
) {
  const jti = await createRefreshRecord(userId);
  const access = await accessJwt.sign({ sub: String(userId) });
  const refresh = await refreshJwt.sign({ sub: String(userId), jti });

  cookie.access_token.set({
    value: access,
    ...base,
    path: "/",
    maxAge: config.accessTtlSec,
  });
  cookie.refresh_token.set({
    value: refresh,
    ...base,
    path: "/auth", // ส่งไปเฉพาะ /auth/* เท่านั้น
    maxAge: config.refreshTtlSec,
  });
}

function clearSession(cookie: Cookies) {
  cookie.access_token.set({ value: "", ...base, path: "/", maxAge: 0 });
  cookie.refresh_token.set({ value: "", ...base, path: "/auth", maxAge: 0 });
}

export const authModule = new Elysia({ prefix: "/auth" })
  .use(jwtPlugin)
  .use(authGuard)

  // ---------- register ----------
  .post(
    "/register",
    async ({ body, status }) => {
      const exists = await db.query.users.findFirst({
        where: eq(users.email, body.email),
      });
      if (exists) return status(409, { message: "EMAIL_TAKEN" });

      const passwordHash = await Bun.password.hash(body.password); // argon2id
      const [user] = await db
        .insert(users)
        .values({ email: body.email, passwordHash, name: body.name })
        .returning({ id: users.id, email: users.email, name: users.name });
      return user;
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String({ minLength: 8 }),
        name: t.Optional(t.String()),
      }),
    }
  )

  // ---------- login ----------
  .post(
    "/login",
    async ({ body, cookie, accessJwt, refreshJwt, status }) => {
      const user = await db.query.users.findFirst({
        where: eq(users.email, body.email),
      });
      const ok =
        user && (await Bun.password.verify(body.password, user.passwordHash));
      if (!user || !ok) {
        return status(401, { message: "INVALID_CREDENTIALS" });
      }

      await startSession(user.id, cookie, accessJwt, refreshJwt);
      return { id: user.id, email: user.email, name: user.name };
    },
    { body: t.Object({ email: t.String(), password: t.String() }) }
  )

  // ---------- requst new token ----------
  .post("/refresh", async ({ cookie, accessJwt, refreshJwt, status }) => {
    const token = cookie.refresh_token.value as string | undefined;
    if (!token) return status(401, { message: "No refresh token" });

    const payload = await refreshJwt.verify(token);
    if (!payload || !payload.sub || !payload.jti) {
      return status(401, { message: "Invalid refresh token" });
    }

    // ใช้ได้ครั้งเดียว: ยกเลิกใบเก่าก่อน ถ้าไม่สำเร็จแปลว่าถูกใช้ไปแล้ว/หมดอายุ
    const userId = Number(payload.sub);
    const consumed = await consumeRefreshRecord(payload.jti, userId);
    if (!consumed) return status(401, { message: "Refresh token revoked" });

    await startSession(userId, cookie, accessJwt, refreshJwt); // ออกใบใหม่ (rotation)
    return { ok: true };
  })

  // ---------- logout ----------
  .post("/logout", async ({ cookie, refreshJwt }) => {
    const token = cookie.refresh_token.value as string | undefined;
    if (token) {
      const payload = await refreshJwt.verify(token);
      if (payload && payload.jti) await revokeRefreshRecord(payload.jti);
    }
    clearSession(cookie);
    return { ok: true };
  })

  // ---------- data User  ----------
  .get(
    "/me",
    async ({ userId, status }) => {
      const user = await db.query.users.findFirst({
        where: eq(users.id, userId),
        columns: { id: true, email: true, name: true },
      });
      if (!user) return status(404, { message: "User not found" });
      return user;
    },
    { isAuth: true }
  );