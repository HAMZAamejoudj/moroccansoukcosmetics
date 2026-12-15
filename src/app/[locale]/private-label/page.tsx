import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privateLabel" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function PrivateLabelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "privateLabel" });

  const rows = [
    ["selection", "selectionBody"],
    ["packaging", "packagingBody"],
    ["labeling", "labelingBody"],
    ["samples", "samplesBody"],
    ["documentation", "documentationBody"],
    ["planning", "planningBody"],
    ["process", "processBody"],
  ] as const;

  return (
    <div className="container-site py-16">
      <div className="relative mb-10 aspect-[21/9] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
        <Image
          src="/images/site/private-label.webp"
          alt="Moroccan rose water bottle and dried rose buds, ready for private label"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold">{t("title")}</h1>
        <p className="mt-4 text-(--color-ink-soft)">{t("intro")}</p>
      </div>

      <div className="mt-8 max-w-2xl rounded-2xl border border-(--color-terracotta)/30 bg-(--color-terracotta)/5 p-6">
        <p className="text-sm text-(--color-ink-soft)">{t("relationNote")}</p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {rows.map(([titleKey, bodyKey]) => (
          <div key={titleKey} className="rounded-2xl border border-(--color-line) p-6">
            <h2 className="text-lg font-semibold text-(--color-olive)">{t(titleKey)}</h2>
            <p className="mt-2 text-sm text-(--color-ink-soft)">{t(bodyKey)}</p>
          </div>
        ))}
      </div>
      <Link href="/contact" className="mt-10 inline-block rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark)">
        {t("cta")}
      </Link>
    </div>
  );
}
