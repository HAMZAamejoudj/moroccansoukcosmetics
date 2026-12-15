"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { t as loc } from "@/lib/data";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import type { Locale } from "@/data/types";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const STORAGE_KEY = "msc-collection-builder-v1";

interface Item {
  slug: string;
  formatId: string;
  quantity: number;
}

export function CollectionBuilder({ locale }: { locale: Locale }) {
  const t = useTranslations("collectionBuilder");
  const common = useTranslations("common");
  const [items, setItems] = useState<Item[]>([]);
  const [notes, setNotes] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    // One-time hydration from localStorage on mount (client-only state,
    // not derivable from props/state, so an effect is the correct tool here).
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client storage hydration
        setItems(parsed.items ?? []);
        setNotes(parsed.notes ?? "");
        setCountry(parsed.country ?? "");
      }
    } catch {
      // ignore unavailable storage
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, notes, country }));
    } catch {
      // ignore unavailable storage
    }
  }, [items, notes, country]);

  function addProduct(slug: string) {
    const product = products.find((p) => p.slug === slug);
    if (!product) return;
    if (items.some((i) => i.slug === slug)) return;
    setItems((prev) => [...prev, { slug, formatId: product.formats[0]?.id ?? "", quantity: 1 }]);
  }

  function updateItem(slug: string, patch: Partial<Item>) {
    setItems((prev) => prev.map((i) => (i.slug === slug ? { ...i, ...patch } : i)));
  }

  function removeItem(slug: string) {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }

  function addSuggested(slugs: string[]) {
    slugs.forEach(addProduct);
  }

  async function handleSubmit() {
    if (!WEB3FORMS_KEY) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const summary = items
      .map((i) => {
        const product = products.find((p) => p.slug === i.slug);
        const format = product?.formats.find((f) => f.id === i.formatId);
        return `${product ? loc(product.name, locale) : i.slug} — ${format ? loc(format.label, locale) : i.formatId} × ${i.quantity}`;
      })
      .join("\n");

    const body = new FormData();
    body.append("access_key", WEB3FORMS_KEY);
    body.append("subject", "Collection builder quotation request");
    body.append("collection", summary);
    body.append("notes", notes);
    body.append("country", country);

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      const json = await res.json();
      setStatus(json.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <div className="rounded-2xl border border-(--color-line) p-6">
        <h2 className="text-lg font-semibold text-(--color-olive)">{t("suggested")}</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {collections.map((c) => (
            <button
              key={c.slug}
              onClick={() => addSuggested(c.products)}
              className="rounded-full border border-(--color-line) px-4 py-2 text-sm hover:border-(--color-terracotta)"
            >
              + {loc(c.name, locale)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-(--color-line) p-6">
        <h2 className="text-lg font-semibold text-(--color-olive)">{common("exploreProducts")}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {products.map((p) => (
            <button
              key={p.slug}
              onClick={() => addProduct(p.slug)}
              disabled={items.some((i) => i.slug === p.slug)}
              className="rounded-full border border-(--color-line) px-3 py-1.5 text-xs disabled:opacity-40"
            >
              + {loc(p.name, locale)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {items.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-(--color-line) p-8 text-center text-(--color-ink-soft)">
            {t("empty")}
          </p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => {
              const product = products.find((p) => p.slug === item.slug);
              if (!product) return null;
              return (
                <div key={item.slug} className="flex flex-wrap items-center gap-4 rounded-2xl border border-(--color-line) p-4">
                  <span className="flex-1 font-medium text-(--color-ink)">{loc(product.name, locale)}</span>
                  <select
                    value={item.formatId}
                    onChange={(e) => updateItem(item.slug, { formatId: e.target.value })}
                    className="rounded-full border border-(--color-line) px-3 py-1.5 text-sm"
                  >
                    {product.formats.map((f) => (
                      <option key={f.id} value={f.id}>{loc(f.label, locale)}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateItem(item.slug, { quantity: Number(e.target.value) || 1 })}
                    className="w-20 rounded-full border border-(--color-line) px-3 py-1.5 text-sm"
                  />
                  <button onClick={() => removeItem(item.slug)} className="text-sm text-(--color-terracotta)">
                    {common("removeFromCollection")}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <input
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          placeholder={t("country")}
          className="rounded-xl border border-(--color-line) px-4 py-3 text-sm"
        />
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t("notesPlaceholder")}
          rows={3}
          className="rounded-xl border border-(--color-line) px-4 py-3 text-sm md:col-span-2"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          onClick={handleSubmit}
          disabled={items.length === 0 || status === "sending"}
          className="rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark) disabled:opacity-50"
        >
          {t("requestQuote")}
        </button>
        <button onClick={() => setItems([])} className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">
          {t("clear")}
        </button>
      </div>

      {status === "success" && (
        <p className="mt-4 rounded-xl border border-(--color-olive)/30 bg-(--color-olive)/5 p-4 text-sm text-(--color-olive)">
          Thank you — we have received your collection request.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 rounded-xl border border-(--color-line) bg-(--color-sand)/50 p-4 text-sm text-(--color-ink-soft)">
          Online submission is not yet configured for this site. Please copy your selection and send it to us by email or WhatsApp from the Contact page.
        </p>
      )}
    </div>
  );
}
