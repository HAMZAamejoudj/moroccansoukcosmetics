"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? t("close") : t("menu")}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-(--color-ivory)/25 bg-(--color-ivory)/10 text-(--color-ivory) transition-colors hover:bg-(--color-ivory)/20"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-50 overflow-y-auto bg-(--color-olive) px-6 py-8">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-lg font-medium text-(--color-ivory)/90 transition-colors hover:bg-(--color-ivory)/10 hover:text-(--color-ivory)"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-(--color-ivory)/15 pt-6">
            <LocaleSwitcher />
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full bg-(--color-terracotta) px-5 py-2.5 text-sm font-semibold text-(--color-ivory) shadow-[0_4px_0_var(--color-terracotta-dark)]"
            >
              {t("requestQuote")}
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
