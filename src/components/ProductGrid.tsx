"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ProductCardClient } from "./ProductCardClient";
import { t as loc } from "@/lib/data";
import type { Product, Category, Locale } from "@/data/types";

export function ProductGrid({
  products,
  categories,
  locale,
  initialCategory,
}: {
  products: Product[];
  categories: Category[];
  locale: Locale;
  initialCategory?: string;
}) {
  const t = useTranslations("products");
  const common = useTranslations("common");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory ?? "all");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const name = loc(p.name, locale).toLowerCase();
      const desc = loc(p.shortDescription, locale).toLowerCase();
      const matchesQuery =
        query.trim() === "" ||
        name.includes(query.toLowerCase()) ||
        desc.includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [products, category, query, locale]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full max-w-sm rounded-full border border-(--color-line) bg-(--color-white) px-4 py-2.5 text-sm"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("all")}
            className={`rounded-full border px-4 py-2 text-sm ${category === "all" ? "border-(--color-olive) bg-(--color-olive) text-(--color-ivory)" : "border-(--color-line)"}`}
          >
            {t("allCategories")}
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setCategory(c.slug)}
              className={`rounded-full border px-4 py-2 text-sm ${category === c.slug ? "border-(--color-olive) bg-(--color-olive) text-(--color-ivory)" : "border-(--color-line)"}`}
            >
              {loc(c.name, locale)}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-(--color-ink-soft)">
        {t("productCount", { count: filtered.length })}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-10 text-(--color-ink-soft)">{common("noResults")}</p>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCardClient key={p.slug} product={p} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
