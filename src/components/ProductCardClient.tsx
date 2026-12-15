"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { t as loc } from "@/lib/data";
import { categories } from "@/data/categories";
import type { Product, Locale } from "@/data/types";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function ProductCardClient({ product, locale }: { product: Product; locale: Locale }) {
  const t = useTranslations("common");
  const category = categories.find((c) => c.slug === product.category);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-white) transition-shadow hover:shadow-lg"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-(--color-sand)">
        <ImagePlaceholder label={loc(product.name, locale)} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        {category && (
          <span className="text-xs font-medium uppercase tracking-wide text-(--color-terracotta)">
            {loc(category.name, locale)}
          </span>
        )}
        <h3 className="font-display text-lg font-semibold text-(--color-ink)">
          {loc(product.name, locale)}
        </h3>
        <p className="line-clamp-2 flex-1 text-sm text-(--color-ink-soft)">
          {loc(product.shortDescription, locale)}
        </p>
        <span className="mt-2 text-sm font-medium text-(--color-olive) group-hover:text-(--color-terracotta)">
          {t("viewDetails")} →
        </span>
      </div>
    </Link>
  );
}
