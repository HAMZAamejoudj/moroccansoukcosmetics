import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  const paragraphs = ["identityBody", "approachBody", "sourcingBody", "qualityBody"] as const;

  return (
    <div className="container-site py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold">{t("title")}</h1>
        <p className="mt-4 text-lg text-(--color-ink-soft)">{t("intro")}</p>
      </div>
      <div className="relative mt-10 aspect-[21/9] overflow-hidden rounded-2xl bg-(--color-sand)">
        <Image
          src="/images/site/about.webp"
          alt="Carved terracotta clay pieces used in traditional Moroccan craft"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="mt-10 max-w-2xl space-y-6">
        {paragraphs.map((key) => (
          <p key={key} className="text-(--color-ink-soft)">{t(key)}</p>
        ))}
      </div>
    </div>
  );
}
