import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { rituals } from "@/data/rituals";
import { blogPosts } from "@/data/blog";

const base = "https://www.moroccansoukcosmetics.com";

const staticPaths = [
  "",
  "/products",
  "/collections",
  "/rituals",
  "/benefits",
  "/wholesale",
  "/private-label",
  "/about",
  "/blog",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms",
  "/collection-builder",
];

function localizedEntry(path: string) {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] =
      locale === routing.defaultLocale ? `${base}${path}` : `${base}/${locale}${path}`;
  }
  return {
    url: languages[routing.defaultLocale],
    alternates: { languages },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    entries.push({ ...localizedEntry(path), changeFrequency: "weekly", priority: path === "" ? 1 : 0.7 });
  }
  for (const p of products) {
    entries.push({ ...localizedEntry(`/products/${p.slug}`), changeFrequency: "monthly", priority: 0.8 });
  }
  for (const c of collections) {
    entries.push({ ...localizedEntry(`/collections/${c.slug}`), changeFrequency: "monthly", priority: 0.6 });
  }
  for (const r of rituals) {
    entries.push({ ...localizedEntry(`/rituals/${r.slug}`), changeFrequency: "monthly", priority: 0.5 });
  }
  for (const b of blogPosts) {
    entries.push({ ...localizedEntry(`/blog/${b.slug}`), changeFrequency: "yearly", priority: 0.5 });
  }

  return entries;
}
