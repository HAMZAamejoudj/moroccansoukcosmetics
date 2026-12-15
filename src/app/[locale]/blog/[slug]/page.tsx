import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { blogPosts, getBlogPost, getRelatedProducts, t as loc } from "@/lib/data";
import { ProductCardClient } from "@/components/ProductCardClient";
import type { Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return { title: loc(post.title, locale as Locale), description: loc(post.excerpt, locale as Locale) };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const post = getBlogPost(slug);
  if (!post) notFound();
  const t = await getTranslations({ locale, namespace: "blog" });
  const common = await getTranslations({ locale, namespace: "common" });
  const related = getRelatedProducts(post.relatedProducts);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: loc(post.title, locale),
    datePublished: post.date,
    image: `https://www.moroccansoukcosmetics.com${post.image}`,
  };

  return (
    <article className="container-site max-w-5xl py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">
        {common("backToBlog")}
      </Link>
      <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
        <div>
          <time className="block text-xs font-medium uppercase tracking-wider text-(--color-terracotta)">
            {t("publishedOn")} {post.date}
          </time>
          <h1 className="mt-2 text-3xl font-semibold leading-tight md:text-4xl">{loc(post.title, locale)}</h1>
          <p className="mt-4 text-base leading-relaxed text-(--color-ink-soft)">{loc(post.excerpt, locale)}</p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
          <Image
            src={post.image}
            alt={loc(post.imageAlt, locale)}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 space-y-6">
        {post.sections.map((section, i) => (
          <section
            key={i}
            className="rounded-2xl border border-(--color-line) bg-(--color-white) p-6 md:p-8"
          >
            <h2 className="text-xl font-semibold text-(--color-olive)">{loc(section.heading, locale)}</h2>
            <p className="mt-3 leading-relaxed text-(--color-ink-soft)">{loc(section.body, locale)}</p>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-(--color-olive) p-8 text-(--color-ivory)">
        <div>
          <h2 className="text-xl font-semibold">{common("requestQuote")}</h2>
          <p className="mt-1 text-sm text-(--color-sand)">
            MOQ from 50 pieces · ECOCERT &amp; 100% Organic · EU/US label design
          </p>
        </div>
        <Link
          href="/contact"
          className="rounded-full bg-(--color-terracotta) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-terracotta-dark)"
        >
          {common("requestQuote")}
        </Link>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-(--color-line) pt-10">
          <h2 className="text-xl font-semibold">{common("relatedProducts")}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => p && <ProductCardClient key={p.slug} product={p} locale={locale} />)}
          </div>
        </section>
      )}
    </article>
  );
}
