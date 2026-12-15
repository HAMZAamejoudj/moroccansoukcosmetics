import { getTranslations, setRequestLocale } from "next-intl/server";
import { CollectionBuilder } from "@/components/CollectionBuilder";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "collectionBuilder" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function CollectionBuilderPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "collectionBuilder" });

  return (
    <div className="container-site max-w-4xl py-16">
      <h1 className="text-4xl font-semibold">{t("title")}</h1>
      <p className="mt-3 text-(--color-ink-soft)">{t("subtitle")}</p>
      <div className="mt-10">
        <CollectionBuilder locale={locale} />
      </div>
    </div>
  );
}
