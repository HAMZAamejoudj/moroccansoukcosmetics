import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav } from "./MobileNav";
import type { Locale } from "@/i18n/routing";

export async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "nav" });

  const links: { href: string; label: string }[] = [
    { href: "/products", label: t("products") },
    { href: "/collections", label: t("collections") },
    { href: "/rituals", label: t("rituals") },
    { href: "/benefits", label: t("benefits") },
    { href: "/private-label", label: t("privateLabel") },
    { href: "/blog", label: t("blog") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-(--color-olive) shadow-sm">
      <div className="container-site flex h-20 items-center justify-between gap-4" style={{ perspective: "800px" }}>
        <Link
          href="/"
          className="shrink-0 transition-transform duration-300 ease-out will-change-transform hover:[transform:rotateY(6deg)_rotateX(2deg)_scale(1.03)]"
          aria-label="Moroccan Souk Cosmetics — home"
        >
          <Image
            src="/images/logo.png"
            alt="Moroccan Souk Cosmetics"
            width={1135}
            height={349}
            priority
            className="h-10 w-auto drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)] md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-(--color-ivory)/90 transition-colors hover:text-(--color-ivory)"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LocaleSwitcher />
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-(--color-terracotta) px-5 py-2.5 text-sm font-semibold text-(--color-ivory) shadow-[0_4px_0_var(--color-terracotta-dark),0_10px_18px_-4px_rgba(0,0,0,0.5)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_6px_0_var(--color-terracotta-dark),0_14px_22px_-4px_rgba(0,0,0,0.55)] active:translate-y-0 active:shadow-[0_1px_0_var(--color-terracotta-dark),0_4px_8px_-2px_rgba(0,0,0,0.5)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/30 to-transparent"
            />
            {t("requestQuote")}
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <MobileNav links={links} locale={locale} />
      </div>
    </header>
  );
}
