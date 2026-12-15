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
    <article className="container-site max-w-3xl py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className="text-sm text-(--color-ink-soft) hover:text-(--color-terracotta)">
        {common("backToBlog")}
      </Link>
      <time className="mt-4 block text-xs text-(--color-ink-soft)">
        {t("publishedOn")} {post.date}
      </time>
      <h1 className="mt-2 text-3xl font-semibold md:text-4xl">{loc(post.title, locale)}</h1>
      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
        <Image
          src={post.image}
          alt={loc(post.imageAlt, locale)}
          fill
          priority
          sizes="(min-width: 1024px) 768px, 100vw"
          className="object-cover"
        />
      </div>
      <p className="mt-6 text-lg text-(--color-ink-soft)">{loc(post.excerpt, locale)}</p>

      <div className="mt-10 space-y-8">
        {post.sections.map((section, i) => (
          <section key={i}>
            <h2 className="text-xl font-semibold text-(--color-olive)">{loc(section.heading, locale)}</h2>
            <p className="mt-3 text-(--color-ink-soft)">{loc(section.body, locale)}</p>
          </section>
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-(--color-line) pt-10">
          <h2 className="text-xl font-semibold">{common("relatedProducts")}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.map((p) => p && <ProductCardClient key={p.slug} product={p} locale={locale} />)}
          </div>
        </section>
      )}
    </article>
  );
}
