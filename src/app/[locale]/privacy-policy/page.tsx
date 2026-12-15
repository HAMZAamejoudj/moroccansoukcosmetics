import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return { title: t("privacyTitle") };
}

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "legal" });
  const body = t.raw("privacyBody") as string[];

  return (
    <div className="container-site max-w-2xl py-16">
      <h1 className="text-4xl font-semibold">{t("privacyTitle")}</h1>
      <p className="mt-4 rounded-xl bg-(--color-sand) p-4 text-sm text-(--color-ink-soft)">{t("placeholderNotice")}</p>
      <div className="mt-8 space-y-4">
        {body.map((p, i) => (
          <p key={i} className="text-(--color-ink-soft)">{p}</p>
        ))}
      </div>
    </div>
  );
}
