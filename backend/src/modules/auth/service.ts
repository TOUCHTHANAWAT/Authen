import { and, eq, gt, isNull } from "drizzle-orm";
import { db } from "../../db";
import { refreshTokens } from "../../db/schema";
import { config } from "../../config";

// สร้างแถว refresh token ใหม่ คืนค่า id เพื่อเอาไปใส่เป็น jti
export async function createRefreshRecord(userId: number) {
  const expiresAt = new Date(Date.now() + config.refreshTtlSec * 1000);
  const [row] = await db
    .insert(refreshTokens)
    .values({ userId, expiresAt })
    .returning({ id: refreshTokens.id });
  return row.id;
}

// "ใช้" refresh token: ยกเลิกแถวนี้ ถ้ายังไม่ถูกยกเลิกและยังไม่หมดอายุ
// คืน true เฉพาะเมื่อยกเลิกสำเร็จ (ใช้ได้ครั้งเดียว)
export async function consumeRefreshRecord(id: string, userId: number) {
  const rows = await db
    .update(refreshTokens)
    .set({ revokedAt: new Date() })
    .where(
      and(
        eq(refreshTokens.id, id),
        eq(refreshTokens.userId, userId),
        isNull(refreshTokens.revokedAt),
        gt(refreshTokens.expiresAt, new Date())
      )
    )
    .returning({ id: refreshTokens.id });
  return rows.length > 0;
}

// ยกเลิกตอน logout (ไม่ error ถ้าถูกยกเลิกไปแล้ว)
export async function revokeRefreshRecord(id: string) {
  await db
    .update(refreshTokens)
    .set({ revokedAt: new Date() })
    .where(and(eq(refreshTokens.id, id), isNull(refreshTokens.revokedAt)));
}