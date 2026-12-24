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
          <div className="mt-4 flex items-center gap-3">
            <a
              href={CONTACT.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-(--color-line) bg-(--color-white) text-(--color-olive) transition-colors hover:border-(--color-terracotta) hover:text-(--color-terracotta)"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={CONTACT.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-(--color-line) bg-(--color-white) text-(--color-olive) transition-colors hover:border-(--color-terracotta) hover:text-(--color-terracotta)"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
              </svg>
            </a>
            <a
              href={CONTACT.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-(--color-line) bg-(--color-white) text-(--color-olive) transition-colors hover:border-(--color-terracotta) hover:text-(--color-terracotta)"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.34 0 .66.06.96.16V8.96a6.34 6.34 0 0 0-.96-.08A6.33 6.33 0 0 0 3 15.22a6.33 6.33 0 0 0 6.33 6.33 6.33 6.33 0 0 0 6.34-6.33V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-.86-.07Z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-(--color-ink)">{t("categories")}</p>
          <ul className="mt-3 space-y-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products?category=${c.slug}`} rel="nofollow" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">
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
            <li><a href={`https://wa.me/212${CONTACT.whatsapp.replace(/^0/, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-(--color-terracotta)">WhatsApp: {CONTACT.whatsapp}</a></li>
            <li>{CONTACT.address}</li>
            <li>Mon – Sat, 09:00 – 18:00</li>
            <li>MOQ: From 50 pieces · ECOCERT &amp; 100% Organic</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-(--color-line)">
        <div className="container-site grid gap-6 py-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-(--color-olive)">
              Shipping Partners
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {[
                { name: "Aramex", src: "/images/partners/aramex.webp", dark: false },
                { name: "Chronopost", src: "/images/partners/chronopost.webp", dark: false },
                { name: "DHL", src: "/images/partners/dhl.webp", dark: false },
                { name: "EMS", src: "/images/partners/ems.webp", dark: false },
                { name: "FedEx", src: "/images/partners/fedex.webp", dark: true },
                { name: "TNT", src: "/images/partners/tnt.webp", dark: false },
                { name: "UPS", src: "/images/partners/ups.svg", dark: false },
              ].map((partner) => (
                <span
                  key={partner.name}
                  className={`flex h-12 items-center justify-center rounded-xl border px-3.5 py-2 shadow-xs ${
                    partner.dark
                      ? "border-(--color-olive-dark)/40 bg-(--color-olive)"
                      : "border-(--color-line) bg-(--color-white)"
                  }`}
                >
                  <img
                    src={partner.src}
                    alt={partner.name}
                    className="h-7 w-auto object-contain"
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-(--color-olive)">
              Payment Methods
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {[
                { name: "Stripe", src: "/images/partners/stripe.svg", dark: false, big: false },
                { name: "Western Union", src: "/images/partners/western-union.webp", dark: false, big: true },
                { name: "MoneyGram", src: "/images/partners/moneygram.webp", dark: true, big: false },
                { name: "Attijari Bank", src: "/images/partners/attijari.webp", dark: true, big: false },
                { name: "Wise", src: "/images/partners/wise.webp", dark: true, big: true },
                { name: "Credit Card", src: "/images/partners/credit-card.webp", dark: false, big: false },
              ].map((method) => (
                <span
                  key={method.name}
                  className={`flex h-12 items-center justify-center overflow-hidden rounded-xl border px-3.5 py-2 shadow-xs ${
                    method.dark
                      ? "border-(--color-olive-dark)/40 bg-(--color-olive)"
                      : "border-(--color-line) bg-(--color-white)"
                  }`}
                >
                  <img
                    src={method.src}
                    alt={method.name}
                    className={`w-auto object-contain ${method.big ? "h-10 scale-125" : "h-7"}`}
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-(--color-line)">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-6 text-xs text-(--color-ink-soft) md:flex-row">
          <p>© {year} Moroccan Souk Cosmetics. {t("rightsReserved")}</p>
          <p>{t("tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
