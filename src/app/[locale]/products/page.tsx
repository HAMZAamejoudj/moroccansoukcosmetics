import { getTranslations, setRequestLocale } from "next-intl/server";
import { products, categories } from "@/lib/data";
import { ProductGrid } from "@/components/ProductGrid";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const { category } = await searchParams;
  const t = await getTranslations({ locale, namespace: "products" });

  return (
    <div className="container-site py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold">{t("title")}</h1>
        <p className="mt-3 text-(--color-ink-soft)">{t("subtitle")}</p>
      </div>
      <div className="mt-10">
        <ProductGrid
          products={products}
          categories={categories}
          locale={locale}
          initialCategory={category}
        />
      </div>
    </div>
  );
}
