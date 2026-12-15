import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { products, collections, rituals, blogPosts, t as loc } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return { title: t("defaultTitle"), description: t("defaultDescription") };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home" });
  const common = await getTranslations({ locale, namespace: "common" });

  const featured = products.slice(0, 8);

  return (
    <>
      {/* 01 — Hero */}
      <section className="relative overflow-hidden bg-(--color-olive) py-24 text-(--color-ivory) md:py-32">
        <div className="container-site relative z-10 max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-(--color-sand)">
            {t("hero.eyebrow")}
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,4.5rem)] font-semibold leading-[1.05]">
            {t("hero.title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-(--color-sand)">{t("hero.subtitle")}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/products" className="rounded-full bg-(--color-terracotta) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-terracotta-dark)">
              {t("hero.ctaPrimary")}
            </Link>
            <Link href="/rituals" className="rounded-full border border-(--color-ivory)/40 px-6 py-3 text-sm font-medium hover:bg-(--color-ivory)/10">
              {t("hero.ctaSecondary")}
            </Link>
          </div>
        </div>
      </section>

      {/* 02 — Collections */}
      <section className="container-site py-20">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold md:text-4xl">{t("collectionsSection.title")}</h2>
          <p className="mt-3 text-(--color-ink-soft)">{t("collectionsSection.subtitle")}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {collections.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="group relative flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl border border-(--color-line) bg-(--color-sand) p-8"
            >
              <h3 className="font-display text-2xl font-semibold text-(--color-olive)">
                {loc(c.name, locale)}
              </h3>
              <p className="mt-2 max-w-md text-sm text-(--color-ink-soft)">{loc(c.description, locale)}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-(--color-terracotta)">
                {common("viewAll")} <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 03 — Featured products */}
      <section className="bg-(--color-sand)/50 py-20">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">{t("featuredSection.title")}</h2>
              <p className="mt-3 text-(--color-ink-soft)">{t("featuredSection.subtitle")}</p>
            </div>
            <Link href="/products" className="text-sm font-medium text-(--color-olive) hover:text-(--color-terracotta)">
              {common("viewAll")} →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} product={p} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Rituals */}
      <section className="container-site py-20">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold md:text-4xl">{t("ritualsSection.title")}</h2>
          <p className="mt-3 text-(--color-ink-soft)">{t("ritualsSection.subtitle")}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {rituals.map((r) => (
            <Link key={r.slug} href={`/rituals/${r.slug}`} className="rounded-2xl border border-(--color-line) p-6 transition-colors hover:border-(--color-terracotta)">
              <h3 className="font-display text-xl font-semibold text-(--color-olive)">{loc(r.name, locale)}</h3>
              <p className="mt-2 text-sm text-(--color-ink-soft)">{loc(r.summary, locale)}</p>
              <span className="mt-4 inline-block text-sm font-medium text-(--color-terracotta)">
                {t("ritualsSection.cta")} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 05 — Heritage */}
      <section className="bg-(--color-olive) py-20 text-(--color-ivory)">
        <div className="container-site grid gap-10 md:grid-cols-2 md:items-center">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-(--color-olive-dark)">
            <ImagePlaceholder label="Moroccan Beauty Heritage" />
          </div>
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">{t("heritageSection.title")}</h2>
            <p className="mt-4 text-(--color-sand)">{t("heritageSection.body")}</p>
          </div>
        </div>
      </section>

      {/* 06 — Collection builder */}
      <section className="container-site py-20 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">{t("builderSection.title")}</h2>
        <p className="mx-auto mt-3 max-w-xl text-(--color-ink-soft)">{t("builderSection.subtitle")}</p>
        <Link href="/collection-builder" className="mt-8 inline-block rounded-full bg-(--color-terracotta) px-8 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-terracotta-dark)">
          {t("builderSection.cta")}
        </Link>
      </section>

      {/* 07/08 — Wholesale + Private Label */}
      <section className="bg-(--color-sand)/50 py-20">
        <div className="container-site grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-(--color-line) bg-(--color-white) p-8">
            <h3 className="font-display text-2xl font-semibold text-(--color-olive)">{t("wholesaleSection.title")}</h3>
            <p className="mt-3 text-sm text-(--color-ink-soft)">{t("wholesaleSection.body")}</p>
            <Link href="/wholesale" className="mt-5 inline-block text-sm font-medium text-(--color-terracotta)">
              {t("wholesaleSection.cta")} →
            </Link>
          </div>
          <div className="rounded-2xl border border-(--color-line) bg-(--color-white) p-8">
            <h3 className="font-display text-2xl font-semibold text-(--color-olive)">{t("privateLabelSection.title")}</h3>
            <p className="mt-3 text-sm text-(--color-ink-soft)">{t("privateLabelSection.body")}</p>
            <Link href="/private-label" className="mt-5 inline-block text-sm font-medium text-(--color-terracotta)">
              {t("privateLabelSection.cta")} →
            </Link>
          </div>
        </div>
      </section>

      {/* 09 — Quality */}
      <section className="container-site py-20 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">{t("qualitySection.title")}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-(--color-ink-soft)">{t("qualitySection.body")}</p>
      </section>

      {/* 10 — Blog */}
      <section className="bg-(--color-sand)/50 py-20">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">{t("blogSection.title")}</h2>
              <p className="mt-3 text-(--color-ink-soft)">{t("blogSection.subtitle")}</p>
            </div>
            <Link href="/blog" className="text-sm font-medium text-(--color-olive) hover:text-(--color-terracotta)">
              {t("blogSection.cta")} →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="rounded-2xl border border-(--color-line) bg-(--color-white) p-6 hover:border-(--color-terracotta)">
                <h3 className="font-display text-lg font-semibold text-(--color-ink)">{loc(post.title, locale)}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-(--color-ink-soft)">{loc(post.excerpt, locale)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — Final CTA */}
      <section className="container-site py-24 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">{t("finalCta.title")}</h2>
        <p className="mx-auto mt-3 max-w-xl text-(--color-ink-soft)">{t("finalCta.body")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="rounded-full bg-(--color-olive) px-8 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark)">
            {t("finalCta.ctaPrimary")}
          </Link>
          <Link href="/contact" className="rounded-full border border-(--color-line) px-8 py-3 text-sm font-medium hover:border-(--color-terracotta)">
            {t("finalCta.ctaSecondary")}
          </Link>
        </div>
      </section>
    </>
  );
}
