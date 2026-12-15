import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { rituals, getRitual, getRitualProducts, t as loc } from "@/lib/data";
import { ProductCardClient } from "@/components/ProductCardClient";
import type { Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return rituals.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const ritual = getRitual(slug);
  if (!ritual) return {};
  return { title: loc(ritual.name, locale as Locale), description: loc(ritual.summary, locale as Locale) };
}

export default async function RitualDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const ritual = getRitual(slug);
  if (!ritual) notFound();
  const t = await getTranslations({ locale, namespace: "rituals" });
  const productList = getRitualProducts(slug);

  return (
    <div className="container-site py-16">
      <div className="relative mb-10 aspect-[21/9] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
        <Image
          src={ritual.image}
          alt={loc(ritual.imageAlt, locale)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <h1 className="text-4xl font-semibold">{loc(ritual.name, locale)}</h1>
      <p className="mt-3 max-w-2xl text-(--color-ink-soft)">{loc(ritual.summary, locale)}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("context")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(ritual.context, locale)}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("steps")}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-(--color-ink-soft)">
              {ritual.steps.map((step, i) => (
                <li key={i}>{loc(step, locale)}</li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("precautions")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(ritual.precautions, locale)}</p>
          </section>
        </div>
        <aside>
          <h2 className="text-lg font-semibold text-(--color-olive)">{t("relatedProducts")}</h2>
          <div className="mt-4 space-y-4">
            {productList.map((p) => p && <ProductCardClient key={p.slug} product={p} locale={locale} />)}
          </div>
        </aside>
      </div>
    </div>
  );
}
