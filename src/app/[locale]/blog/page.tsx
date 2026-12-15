import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { blogPosts, t as loc } from "@/lib/data";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "blog" });

  return (
    <div className="container-site py-16">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-semibold">{t("title")}</h1>
        <p className="mt-3 text-(--color-ink-soft)">{t("subtitle")}</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="flex flex-col rounded-2xl border border-(--color-line) bg-(--color-white) p-6 hover:border-(--color-terracotta)">
            <time className="text-xs text-(--color-ink-soft)">{post.date}</time>
            <h2 className="mt-2 font-display text-lg font-semibold text-(--color-ink)">{loc(post.title, locale)}</h2>
            <p className="mt-2 flex-1 text-sm text-(--color-ink-soft)">{loc(post.excerpt, locale)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
