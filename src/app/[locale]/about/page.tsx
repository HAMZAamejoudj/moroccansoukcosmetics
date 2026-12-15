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
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="mt-4 text-lg leading-relaxed text-(--color-ink-soft)">{t("intro")}</p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
          <Image
            src="/images/rituals/facial-care-ritual.webp"
            alt="Authentic Moroccan beauty ritual ingredients and natural skincare"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {paragraphs.map((key) => (
          <div key={key} className="rounded-2xl border border-(--color-line) bg-(--color-white) p-6">
            <p className="leading-relaxed text-(--color-ink-soft)">{t(key)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
