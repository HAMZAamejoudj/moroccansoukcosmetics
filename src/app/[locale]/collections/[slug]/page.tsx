import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { collections, getCollection, getCollectionProducts, t as loc } from "@/lib/data";
import { Link } from "@/i18n/navigation";
import { ProductCardClient } from "@/components/ProductCardClient";
import type { Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return {
    title: loc(collection.name, locale as Locale),
    description: loc(collection.description, locale as Locale),
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const collection = getCollection(slug);
  if (!collection) notFound();
  const common = await getTranslations({ locale, namespace: "common" });
  const productList = getCollectionProducts(slug);

  return (
    <div className="container-site py-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold">{loc(collection.name, locale)}</h1>
          <p className="mt-3 text-(--color-ink-soft)">{loc(collection.description, locale)}</p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
          <Image
            src={collection.image}
            alt={loc(collection.imageAlt, locale)}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {productList.map((p) => p && <ProductCardClient key={p.slug} product={p} locale={locale} />)}
      </div>
      <div className="mt-10">
        <Link href="/contact" className="rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark)">
          {common("requestQuote")}
        </Link>
      </div>
    </div>
  );
}
