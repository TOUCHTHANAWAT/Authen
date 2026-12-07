import { Elysia } from "elysia";
import { jwtPlugin } from "./jwt";

export const authGuard = new Elysia({ name: "auth-guard" })
  .use(jwtPlugin)
  .macro({
    isAuth: {
      async resolve({ accessJwt, cookie: { access_token }, status }) {
        const token = access_token.value as string | undefined;
        const payload = token ? await accessJwt.verify(token) : false;
        if (!payload || !payload.sub) {
          return status(401, { message: "Unauthorized" });
        }
        return { userId: Number(payload.sub) };
      },
    },
  });