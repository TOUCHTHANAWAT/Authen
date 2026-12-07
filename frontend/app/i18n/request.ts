// import { cookies } from "next/headers";
// import { getRequestConfig } from "next-intl/server";
// import { defaultLocale, isLocale, LOCALE_COOKIE } from "./config";

// export default getRequestConfig(async () => {
//   const stored = (await cookies()).get(LOCALE_COOKIE)?.value;
//   const locale = isLocale(stored) ? stored : defaultLocale;

//   return {
//     locale,
//     messages: (await import(`../messages/${locale}.json`)).default,
//   };
// });

import { getRequestConfig } from "next-intl/server";
import { defaultLocale } from "./config";

export default getRequestConfig(async () => {
  return {
    locale: defaultLocale,
    messages: {
      th: (await import("@/app/messages/th.json")).default,
      en: (await import("@/app/messages/en.json")).default,
    }[defaultLocale],
    timeZone: "Asia/Bangkok",
  };
});