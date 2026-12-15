"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useParams } from "next/navigation";
import { routing, localeNames, type Locale } from "@/i18n/routing";

export function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams();

  return (
    <select
      aria-label="Language"
      className="rounded-full border border-(--color-line) bg-transparent px-3 py-1.5 text-sm text-(--color-ink)"
      defaultValue={(params.locale as string) ?? routing.defaultLocale}
      onChange={(e) => {
        const nextLocale = e.target.value as Locale;
        router.replace(pathname, { locale: nextLocale });
      }}
    >
      {routing.locales.map((locale) => (
        <option key={locale} value={locale}>
          {localeNames[locale]}
        </option>
      ))}
    </select>
  );
}
