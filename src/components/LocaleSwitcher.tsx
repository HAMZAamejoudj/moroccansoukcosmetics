"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { ChevronDown, Check } from "lucide-react";
import { routing, localeNames, type Locale } from "@/i18n/routing";

function FlagIcon({ locale }: { locale: Locale }) {
  if (locale === "fr") {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-xs" aria-hidden>
        <rect width="8" height="16" fill="#002395" />
        <rect x="8" width="8" height="16" fill="#FFFFFF" />
        <rect x="16" width="8" height="16" fill="#ED2939" />
      </svg>
    );
  }
  if (locale === "ar") {
    return (
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-xs" aria-hidden>
        <rect width="24" height="16" fill="#C1272D" />
        <path
          d="M12 3.5l1.1 3.4h3.6l-2.9 2.1 1.1 3.4-2.9-2.1-2.9 2.1 1.1-3.4-2.9-2.1h3.6z"
          fill="none"
          stroke="#006233"
          strokeWidth="1.1"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className="h-3.5 w-5 shrink-0 rounded-[2px] shadow-xs" aria-hidden>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.5" />
      <path d="M12 0v16M0 8h24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}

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
        <FlagIcon locale={current} />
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
              <FlagIcon locale={locale} />
              <span className="flex-1">{localeNames[locale]}</span>
              {locale === current && <Check size={15} className="text-(--color-terracotta)" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
