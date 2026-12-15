import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { categories } from "@/data/categories";
import { CONTACT } from "@/data/business";
import { t as loc } from "@/lib/data";
import type { Locale } from "@/i18n/routing";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const legal = await getTranslations({ locale, namespace: "legal" });
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-(--color-line) bg-(--color-sand)">
      <div className="container-site grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Image
            src="/images/logo.png"
            alt="Moroccan Souk Cosmetics"
            width={1135}
            height={349}
            className="h-9 w-auto"
          />
          <p className="mt-3 max-w-xs text-sm text-(--color-ink-soft)">{t("about")}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-(--color-ink)">{t("categories")}</p>
          <ul className="mt-3 space-y-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?category=${c.slug}`} className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">
                  {loc(c.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-(--color-ink)">{t("company")}</p>
          <ul className="mt-3 space-y-2">
            <li><Link href="/about" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">{nav("about")}</Link></li>
            <li><Link href="/blog" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">{nav("blog")}</Link></li>
            <li><Link href="/wholesale" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">{nav("wholesale")}</Link></li>
            <li><Link href="/private-label" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">{nav("privateLabel")}</Link></li>
            <li><Link href="/faq" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">{nav("faq")}</Link></li>
            <li><Link href="/privacy-policy" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">{legal("privacyTitle")}</Link></li>
            <li><Link href="/terms" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">{legal("termsTitle")}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-(--color-ink)">{t("contact")}</p>
          <ul className="mt-3 space-y-2 text-sm text-(--color-ink-soft)">
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-(--color-terracotta)">{CONTACT.email}</a></li>
            <li><a href={`https://wa.me/${CONTACT.whatsapp.replace("+", "")}`} className="hover:text-(--color-terracotta)">WhatsApp</a></li>
            <li>{CONTACT.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-(--color-line)">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-6 text-xs text-(--color-ink-soft) md:flex-row">
          <p>© {year} Moroccan Souk Cosmetics. {t("rightsReserved")} {t("operatedBy")}</p>
          <p>{t("tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
