import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  products,
  getProduct,
  getCategory,
  getRelatedProducts,
  t as loc,
} from "@/lib/data";
import { rituals } from "@/data/rituals";
import Image from "next/image";
import { ProductCardClient } from "@/components/ProductCardClient";
import type { Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const name = loc(product.name, locale as Locale);
  const desc = loc(product.shortDescription, locale as Locale);
  return {
    title: `${name} | Private Label & Wholesale`,
    description: desc,
    openGraph: { title: name, description: desc },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "productDetail" });
  const common = await getTranslations({ locale, namespace: "common" });
  const category = getCategory(product.category);
  const related = getRelatedProducts(product.relatedProducts);
  const relatedRituals = rituals.filter((r) => product.relatedRituals.includes(r.slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: loc(product.name, locale),
    description: loc(product.shortDescription, locale),
    category: category ? loc(category.name, locale) : undefined,
    image: `https://www.moroccansoukcosmetics.com${product.image}`,
  };

  return (
    <div className="container-site py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="text-sm text-(--color-ink-soft)" aria-label="Breadcrumb">
        <Link href="/products" className="hover:text-(--color-terracotta)">{common("backToProducts")}</Link>
      </nav>

      {/* Hero */}
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-(--color-sand)">
          <Image
            src={product.image}
            alt={loc(product.imageAlt, locale)}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          {category && (
            <span className="text-xs font-medium uppercase tracking-wide text-(--color-terracotta)">
              {loc(category.name, locale)}
            </span>
          )}
          <h1 className="mt-2 text-3xl font-semibold md:text-4xl">{loc(product.name, locale)}</h1>
          <p className="mt-4 text-(--color-ink-soft)">{loc(product.shortDescription, locale)}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold text-(--color-ink)">{common("formats")}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.formats.map((f) => (
                <span key={f.id} className="rounded-full border border-(--color-line) px-3 py-1 text-xs text-(--color-ink-soft)">
                  {loc(f.label, locale)}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 text-sm text-(--color-ink-soft)">
            <span className="font-semibold text-(--color-ink)">{common("moq")}: </span>
            {common("onRequest")}
          </div>

          {product.privateLabelAvailable && (
            <p className="mt-2 text-sm font-medium text-(--color-olive)">
              ✓ {common("privateLabelAvailable")}
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark)">
              {common("requestQuote")}
            </Link>
            <Link href="/collection-builder" className="rounded-full border border-(--color-line) px-6 py-3 text-sm font-medium hover:border-(--color-terracotta)">
              {common("addToCollection")}
            </Link>
          </div>
        </div>
      </div>

      {/* Content sections */}
      <div className="mt-16 grid gap-12 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("overview")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(product.intro, locale)}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("culturalContext")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(product.culturalContext, locale)}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("composition")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(product.composition, locale)}</p>
            <p className="mt-3 text-(--color-ink-soft)">{loc(product.characteristics, locale)}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("applications")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(product.applications, locale)}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("usage")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(product.usage, locale)}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("packaging")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(product.packaging, locale)}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("howToStart")}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{t("howToStartBody")}</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-(--color-olive)">{t("faq")}</h2>
            <div className="mt-4 space-y-4">
              {product.faqs.map((faq, i) => (
                <details key={i} className="rounded-xl border border-(--color-line) p-4">
                  <summary className="cursor-pointer font-medium text-(--color-ink)">
                    {loc(faq.q, locale)}
                  </summary>
                  <p className="mt-2 text-sm text-(--color-ink-soft)">{loc(faq.a, locale)}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-8">
          <div className="rounded-2xl border border-(--color-line) p-6">
            <h2 className="text-lg font-semibold text-(--color-olive)">{t("specifications")}</h2>
            <dl className="mt-4 space-y-3">
              {product.specs.map((spec, i) => (
                <div key={i} className="flex justify-between gap-4 border-b border-(--color-line) pb-2 text-sm">
                  <dt className="text-(--color-ink-soft)">{loc(spec.label, locale)}</dt>
                  <dd className="text-right font-medium text-(--color-ink)">{loc(spec.value, locale)}</dd>
                </div>
              ))}
            </dl>
          </div>

          {relatedRituals.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-(--color-olive)">{common("relatedRituals")}</h2>
              <ul className="mt-3 space-y-2">
                {relatedRituals.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/rituals/${r.slug}`} className="text-sm text-(--color-terracotta) hover:underline">
                      {loc(r.name, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-(--color-line) pt-12">
          <h2 className="text-2xl font-semibold">{common("relatedProducts")}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => p && <ProductCardClient key={p.slug} product={p} locale={locale} />)}
          </div>
        </section>
      )}
    </div>
  );
}
