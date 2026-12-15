import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { collections } from "@/data/collections";
import { rituals } from "@/data/rituals";
import { blogPosts } from "@/data/blog";
import type { Locale } from "@/data/types";

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string) {
  return products.find((c) => c) && products.filter((p) => p.category === category);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function getCollectionProducts(slug: string) {
  const collection = getCollection(slug);
  if (!collection) return [];
  return collection.products
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean);
}

export function getRitual(slug: string) {
  return rituals.find((r) => r.slug === slug);
}

export function getRitualProducts(slug: string) {
  const ritual = getRitual(slug);
  if (!ritual) return [];
  return ritual.products.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
}

export function getBlogPost(slug: string) {
  return blogPosts.find((b) => b.slug === slug);
}

export function getRelatedProducts(slugs: string[]) {
  return slugs.map((s) => products.find((p) => p.slug === s)).filter(Boolean);
}

export function t<T extends Record<Locale, string>>(obj: T, locale: Locale): string {
  return obj[locale] ?? obj.en;
}

export { products, categories, collections, rituals, blogPosts };
