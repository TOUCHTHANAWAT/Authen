"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"              // ใส่ธีมเป็น class ที่ <html>
      defaultTheme="system"          // เริ่มต้นตามค่าเครื่อง
      enableSystem
      disableTransitionOnChange      // ปิด animation ตอนสลับ กันสีทยอยเปลี่ยนไม่พร้อมกัน
    >
      {children}
    </NextThemesProvider>
  );
}