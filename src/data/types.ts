export type Locale = "en" | "fr" | "ar";

export type LocalizedText = Record<Locale, string>;

export interface ProductFormat {
  id: string;
  label: LocalizedText;
}

export interface QA {
  q: LocalizedText;
  a: LocalizedText;
}

export interface SpecRow {
  label: LocalizedText;
  value: LocalizedText;
}

export type CategorySlug =
  | "natural-oils"
  | "traditional-powders"
  | "hammam-ritual"
  | "floral-waters";

export interface Category {
  slug: CategorySlug;
  name: LocalizedText;
}

export interface Product {
  slug: string;
  category: CategorySlug;
  name: LocalizedText;
  shortDescription: LocalizedText;
  intro: LocalizedText;
  culturalContext: LocalizedText;
  composition: LocalizedText;
  characteristics: LocalizedText;
  applications: LocalizedText;
  usage: LocalizedText;
  packaging: LocalizedText;
  formats: ProductFormat[];
  privateLabelAvailable: boolean;
  faqs: QA[];
  specs: SpecRow[];
  relatedProducts: string[];
  relatedRituals: string[];
  image: string;
  imageAlt: LocalizedText;
}
