import type { Metadata } from "next";

import { ThemeProvider } from "@/app/context/theme-provider";
import { AuthProvider } from "@/app/context/auth-provider";
import { LanguageProvider } from "@/app/context/language-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: "Authentication System",
  icons: { icon: "/iconlogo.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              {children}
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}