"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { LOCALE_COOKIE, LOCALE_NAMES, locales, splitLocale, switchHref, type Locale } from "@/lib/i18n/config";

const remember = (l: Locale) => {
  try {
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
  } catch {
    /* cookies disabled — the link still works for this visit */
  }
};

/* Links to the current page in every language (or that language's home page when the
   page has no translation). Sets the locale cookie so the proxy honours the choice,
   then does a full navigation (each language has its own <html lang>).
   "menu" is a dropdown for the header; "list" shows every language inline. */
export function LanguageSwitch({ className = "", variant = "menu" }: { className?: string; variant?: "menu" | "list" }) {
  const { locale, d } = useLocale();
  const [, bare] = splitLocale(usePathname() || "/");
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const link = (l: Locale, cls: string) => (
    <a
      href={switchHref(l, bare)}
      onClick={() => remember(l)}
      lang={l}
      hrefLang={l}
      aria-current={l === locale ? "true" : undefined}
      className={`font-display text-[15px] font-semibold transition-colors hover:text-blue ${l === locale ? "text-blue" : "text-navy"} ${cls}`}
    >
      {LOCALE_NAMES[l]}
    </a>
  );

  if (variant === "list") {
    return (
      <nav aria-label={d.footer.language} className={className}>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {locales.map((l) => (
            <li key={l}>{link(l, "")}</li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <div
      ref={root}
      className={`relative flex items-center ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`${d.footer.language}: ${LOCALE_NAMES[locale]}`}
        className="inline-flex items-center gap-1.5 whitespace-nowrap font-display text-[15px] font-semibold uppercase"
      >
        <Globe size={15} strokeWidth={2.2} /> {locale} <ChevronDown size={14} strokeWidth={2.2} />
      </button>
      <ul
        hidden={!open}
        className="absolute end-0 top-[calc(100%+22px)] min-w-44 rounded-[20px] bg-white p-2 shadow-[0_24px_60px_-24px_rgba(6,16,48,0.35)] ring-1 ring-navy/[0.08]"
      >
        {locales.map((l) => (
          <li key={l}>{link(l, "block rounded-xl px-4 py-2.5 hover:bg-cloud")}</li>
        ))}
      </ul>
    </div>
  );
}
