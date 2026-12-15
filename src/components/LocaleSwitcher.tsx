"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { ChevronDown, Check } from "lucide-react";
import { routing, localeNames, type Locale } from "@/i18n/routing";

const FLAGS: Record<Locale, string> = {
  en: "🇬🇧",
  fr: "🇫🇷",
  ar: "🇲🇦",
};

const CODES: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
  ar: "AR",
};

export function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();
  const current = ((params.locale as string) ?? routing.defaultLocale) as Locale;

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (locale: Locale) => {
    setOpen(false);
    router.replace(pathname, { locale });
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-(--color-ivory)/25 bg-(--color-ivory)/10 px-3.5 py-1.5 text-sm font-medium text-(--color-ivory) transition-colors hover:bg-(--color-ivory)/20"
      >
        <span className="text-base leading-none" aria-hidden>{FLAGS[current]}</span>
        <span>{CODES[current]}</span>
        <ChevronDown size={14} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Languages"
          className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-(--color-line) bg-(--color-white) py-1.5 shadow-xl"
        >
          {routing.locales.map((locale) => (
            <button
              key={locale}
              type="button"
              role="option"
              aria-selected={locale === current}
              onClick={() => select(locale)}
              className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm text-(--color-ink) transition-colors hover:bg-(--color-sand)"
            >
              <span className="text-base leading-none" aria-hidden>{FLAGS[locale]}</span>
              <span className="flex-1">{localeNames[locale]}</span>
              {locale === current && <Check size={15} className="text-(--color-terracotta)" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
