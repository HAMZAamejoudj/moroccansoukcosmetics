import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { t as loc } from "@/lib/data";
import { getCategory } from "@/lib/data";
import type { Product } from "@/data/types";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";

export async function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "common" });
  const category = getCategory(product.category);

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-white) transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-(--color-sand)">
        <Image
          src={product.image}
          alt={loc(product.imageAlt, locale)}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        {category && (
          <span className="text-xs font-medium uppercase tracking-wide text-(--color-terracotta)">
            {loc(category.name, locale)}
          </span>
        )}
        <p className="font-display text-lg font-semibold text-(--color-ink)">
          <Link
            href={`/products/${product.slug}`}
            className="after:absolute after:inset-0 focus:outline-none"
          >
            {loc(product.name, locale)}
          </Link>
        </p>
        <p className="line-clamp-2 flex-1 text-sm text-(--color-ink-soft)">
          {loc(product.shortDescription, locale)}
        </p>
        <span className="mt-2 text-sm font-medium text-(--color-olive) group-hover:text-(--color-terracotta)" aria-hidden>
          {t("viewDetails")} →
        </span>
      </div>
    </div>
  );
}
