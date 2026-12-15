import { getTranslations, setRequestLocale } from "next-intl/server";
import { CONTACT } from "@/data/business";
import { ContactForm } from "@/components/ContactForm";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <div className="container-site max-w-4xl py-16">
      <h1 className="text-4xl font-semibold">{t("title")}</h1>
      <p className="mt-3 text-(--color-ink-soft)">{t("subtitle")}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <ContactForm />
        <div className="rounded-2xl border border-(--color-line) p-6">
          <h2 className="text-lg font-semibold text-(--color-olive)">{t("directContact")}</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-(--color-ink-soft)">{t("email")}</dt>
              <dd><a href={`mailto:${CONTACT.email}`} className="font-medium text-(--color-terracotta)">{CONTACT.email}</a></dd>
            </div>
            <div>
              <dt className="text-(--color-ink-soft)">{t("whatsapp")}</dt>
              <dd><a href={`https://wa.me/${CONTACT.whatsapp.replace("+", "")}`} className="font-medium text-(--color-terracotta)">{CONTACT.whatsapp}</a></dd>
            </div>
            <div>
              <dt className="text-(--color-ink-soft)">{t("address")}</dt>
              <dd className="font-medium text-(--color-ink)">{CONTACT.address}</dd>
            </div>
            <div>
              <dt className="text-(--color-ink-soft)">Business Hours</dt>
              <dd className="font-medium text-(--color-ink)">Mon – Sat, 09:00 – 18:00 (GMT+1)</dd>
            </div>
            <div>
              <dt className="text-(--color-ink-soft)">Minimum Order (MOQ)</dt>
              <dd className="font-medium text-(--color-ink)">From 50 pieces and up</dd>
            </div>
            <div>
              <dt className="text-(--color-ink-soft)">Certifications</dt>
              <dd className="font-medium text-(--color-ink)">ECOCERT, 100% Organic</dd>
            </div>
            <div>
              <dt className="text-(--color-ink-soft)">Shipping</dt>
              <dd className="font-medium text-(--color-ink)">Worldwide export from Marrakech, Morocco</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
