import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { rituals, t as loc } from "@/lib/data";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "rituals" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function RitualsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "rituals" });

  return (
    <div className="container-site py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold">{t("title")}</h1>
        <p className="mt-3 text-(--color-ink-soft)">{t("subtitle")}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {rituals.map((r) => (
          <Link key={r.slug} href={`/rituals/${r.slug}`} className="group overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-white) transition-shadow hover:shadow-lg">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-(--color-sand)">
              <Image
                src={r.image}
                alt={loc(r.imageAlt, locale)}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-8">
              <h2 className="font-display text-2xl font-semibold text-(--color-olive)">{loc(r.name, locale)}</h2>
              <p className="mt-3 text-sm text-(--color-ink-soft)">{loc(r.summary, locale)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
