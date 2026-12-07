// "use server";

// import { cookies } from "next/headers";
// import { isLocale, LOCALE_COOKIE, type Locale } from "./config";

// export async function setLocale(locale: Locale) {
//   if (!isLocale(locale)) return; // กันค่าแปลกปลอมที่ส่งมา

//   (await cookies()).set(LOCALE_COOKIE, locale, {
//     path: "/",
//     maxAge: 60 * 60 * 24 * 365, // จำไว้ 1 ปี
//     sameSite: "lax",
//   });
// }