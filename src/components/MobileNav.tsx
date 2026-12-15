"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";

export function MobileNav({
  links,
}: {
  links: { href: string; label: string }[];
  locale: Locale;
}) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? t("close") : t("menu")}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-(--color-line)"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto bg-(--color-ivory) px-6 py-8">
          <nav className="flex flex-col gap-5" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-lg text-(--color-ink)"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-(--color-line) pt-6">
            <LocaleSwitcher />
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-full bg-(--color-olive) px-5 py-2 text-sm font-medium text-(--color-ivory)"
            >
              {t("requestQuote")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
