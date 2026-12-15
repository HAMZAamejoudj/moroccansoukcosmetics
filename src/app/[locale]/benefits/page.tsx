import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { getRelatedProducts } from "@/lib/data";
import { ProductCardClient } from "@/components/ProductCardClient";
import type { Locale } from "@/i18n/routing";

const groups = [
  { key: "skinCare", products: ["argan-oil", "prickly-pear-seed-oil", "rose-water"] },
  { key: "hairCare", products: ["sidr-powder", "argan-oil", "ghassoul-clay"] },
  { key: "bodyCare", products: ["moroccan-black-soap", "ghassoul-clay"] },
  { key: "cleansing", products: ["moroccan-black-soap", "ghassoul-clay", "tabrima-powder"] },
  { key: "exfoliation", products: ["moroccan-kessa-glove"] },
  { key: "colourFragrance", products: ["blue-nila", "aker-fassi-powder"] },
] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "benefits" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function BenefitsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "benefits" });

  return (
    <div className="container-site py-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="mt-3 text-(--color-ink-soft)">{t("subtitle")}</p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
          <Image
            src="/images/site/benefits.webp"
            alt="Range of Moroccan face masks and skincare jars"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 space-y-10">
        {groups.map((group) => {
          const groupProducts = getRelatedProducts([...group.products]);
          return (
            <section
              key={group.key}
              className="rounded-2xl border border-(--color-line)/70 bg-(--color-white)/60 p-6 md:p-8"
            >
              <h2 className="text-2xl font-semibold text-(--color-olive)">{t(group.key)}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {groupProducts.map((p) => p && <ProductCardClient key={p.slug} product={p} locale={locale} />)}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
