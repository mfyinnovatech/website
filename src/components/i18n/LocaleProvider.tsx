"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { getClientContent, getClientDict, getNav } from "@/lib/i18n";
import { dirOf, localeHref, type Locale } from "@/lib/i18n/config";

/* Copy arrives as props from the server layout; see getClientDict in lib/i18n. */
type Copy = {
  locale: Locale;
  d: ReturnType<typeof getClientDict>;
  c: ReturnType<typeof getClientContent>;
  nav: ReturnType<typeof getNav>;
};

type Ctx = Copy & { dir: "ltr" | "rtl"; href: (path: string) => string };

const LocaleCtx = createContext<Ctx | null>(null);

export function LocaleProvider({ children, ...copy }: Copy & { children: ReactNode }) {
  const value: Ctx = { ...copy, dir: dirOf(copy.locale), href: (p) => localeHref(copy.locale, p) };
  return <LocaleCtx.Provider value={value}>{children}</LocaleCtx.Provider>;
}

/* Client components read the locale, dictionary and content from here */
export function useLocale() {
  const ctx = useContext(LocaleCtx);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}
