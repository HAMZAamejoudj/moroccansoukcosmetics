import { getTranslations } from "next-intl/server";
import Image from "next/image";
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
    <header className="sticky top-0 z-40 border-b border-(--color-line) bg-(--color-ivory)/95 backdrop-blur">
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Moroccan Souk Cosmetics — home">
          <Image
            src="/images/logo.png"
            alt="Moroccan Souk Cosmetics"
            width={1135}
            height={349}
            priority
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-(--color-ink) transition-colors hover:text-(--color-terracotta)"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LocaleSwitcher />
          <Link
            href="/contact"
            className="rounded-full bg-(--color-olive) px-5 py-2 text-sm font-medium text-(--color-ivory) transition-colors hover:bg-(--color-olive-dark)"
          >
            {t("requestQuote")}
          </Link>
        </div>

        <MobileNav links={links} locale={locale} />
      </div>
    </header>
  );
}
