export const config = {
  accessSecret: process.env.JWT_ACCESS_SECRET!,
  refreshSecret: process.env.JWT_REFRESH_SECRET!,
  accessTtlSec: 15 * 60,          // 15 minute
  refreshTtlSec: 24 * 60 * 60, // 1 day
  frontendUrl: process.env.FRONTEND_URL!,
  isProd: process.env.NODE_ENV === "production",
  // config.ts
  // accessTtlSec: Number(process.env.ACCESS_TTL_SEC ?? 15 * 60),
};