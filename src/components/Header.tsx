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
    <header className="sticky top-0 z-40 overflow-x-clip bg-(--color-olive)">
      <div className="container-site relative z-10 flex h-20 items-center justify-between gap-4" style={{ perspective: "800px" }}>
        {/* Logo inside ivory left-cap with smooth S-curve & gold accent */}
        <div className="relative flex h-full shrink-0 items-center bg-(--color-ivory) ltr:pr-2 rtl:pl-2">
          {/* Extend ivory background to the start viewport edge */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 w-screen bg-(--color-ivory) ltr:right-full rtl:left-full" />
          <Link
            href="/"
            className="relative z-10 shrink-0 transition-transform duration-300 ease-out will-change-transform hover:[transform:rotateY(6deg)_rotateX(2deg)_scale(1.03)]"
            aria-label="Moroccan Souk Cosmetics — home"
          >
            <Image
              src="/images/logo.png"
              alt="Moroccan Souk Cosmetics"
              width={1135}
              height={349}
              priority
              className="h-10 w-auto md:h-12"
            />
          </Link>
          <svg
            aria-hidden
            viewBox="0 0 64 80"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-y-0 h-full w-14 shrink-0 ltr:left-[calc(100%-1px)] rtl:right-[calc(100%-1px)] rtl:-scale-x-100"
          >
            <path
              d="M0 0 H56 C38 0, 26 80, 0 80 Z"
              fill="var(--color-ivory)"
            />
            <path
              d="M56 0 C38 0, 26 80, 0 80"
              fill="none"
              stroke="#d4b46a"
              strokeWidth="3"
            />
          </svg>
        </div>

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
