"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { NextIntlClientProvider } from "next-intl";

import {
  defaultLocale,
  isLocale,
  type Locale,
} from "@/app/i18n/config";

import th from "@/app/messages/th.json";
import en from "@/app/messages/en.json";

const messages = { th, en };

type LanguageContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("locale");

    if (isLocale(stored)) {
      setLocaleState(stored);
    }

    setIsReady(true);
  }, []);

  const setLocale = (nextLocale: Locale) => {
    localStorage.setItem("locale", nextLocale);
    setLocaleState(nextLocale);
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      <NextIntlClientProvider
        locale={locale}
        messages={messages[locale]}
        timeZone="Asia/Bangkok"
      >
        <div style={{ visibility: isReady ? "visible" : "hidden" }}>
          {children}
        </div>
      </NextIntlClientProvider>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }

  return context;
}