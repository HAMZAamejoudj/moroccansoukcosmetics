import type { LocalizedText } from "./types";

export interface Collection {
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  products: string[];
  image: string;
  imageAlt: LocalizedText;
}

export const collections: Collection[] = [
  {
    slug: "hammam-essentials",
    image: "/images/collections/hammam-essentials.webp",
    imageAlt: { en: "Kessa glove, black soap and hair serum used in a hammam ritual", fr: "Gant de Kessa, savon noir et sérum capillaire utilisés dans un rituel de hammam", ar: "قفاز الكيس والصابون الأسود وسيروم الشعر المستخدمة في طقوس الحمام" },
    name: { en: "Hammam Essentials", fr: "Hammam Essentiel", ar: "أساسيات الحمام" },
    description: {
      en: "The core sequence used in a traditional Moroccan hammam session: black soap, exfoliation and clay cleansing.",
      fr: "La séquence de base d'une séance de hammam marocain traditionnel : savon noir, exfoliation et nettoyage à l'argile.",
      ar: "التسلسل الأساسي المستخدم في جلسة الحمام المغربي التقليدي: الصابون الأسود، والتقشير، والتنظيف بالطين.",
    },
    products: ["moroccan-black-soap", "moroccan-kessa-glove", "ghassoul-clay", "tabrima-powder"],
  },
  {
    slug: "natural-beauty-oils",
    image: "/images/collections/natural-beauty-oils.webp",
    imageAlt: { en: "Rose water, argan oil, hair oil, lotion and clay jars arranged together", fr: "Eau de rose, huile d'argan, huile capillaire, lotion et pots d'argile réunis", ar: "ماء الورد وزيت الأركان وزيت الشعر واللوسيون وأواني الطين مجتمعة" },
    name: { en: "Natural Beauty Oils", fr: "Huiles de Beauté Naturelles", ar: "زيوت الجمال الطبيعية" },
    description: {
      en: "Cold-pressed Moroccan oils for hair, skin and nail-care formulations.",
      fr: "Huiles marocaines pressées à froid pour formulations capillaires, cutanées et des ongles.",
      ar: "زيوت مغربية مضغوطة على البارد لتركيبات العناية بالشعر والبشرة والأظافر.",
    },
    products: ["argan-oil", "prickly-pear-seed-oil", "rose-water"],
  },
  {
    slug: "hair-care-rituals",
    image: "/images/collections/hair-care-rituals.webp",
    imageAlt: { en: "Dried sidr leaves used in traditional Moroccan hair care", fr: "Feuilles de sidr séchées utilisées dans les soins capillaires marocains traditionnels", ar: "أوراق السدر المجففة المستخدمة في العناية التقليدية المغربية بالشعر" },
    name: { en: "Hair Care Rituals", fr: "Rituels de Soin Capillaire", ar: "طقوس العناية بالشعر" },
    description: {
      en: "Traditional botanical powders and oils used in Moroccan hair-care routines.",
      fr: "Poudres et huiles végétales traditionnelles utilisées dans les routines capillaires marocaines.",
      ar: "مساحيق وزيوت نباتية تقليدية تُستخدم في روتينات العناية بالشعر المغربية.",
    },
    products: ["sidr-powder", "ghassoul-clay", "argan-oil"],
  },
  {
    slug: "traditional-colour-cosmetics",
    image: "/images/collections/traditional-colour-cosmetics.webp",
    imageAlt: { en: "Jars of blue Nila powder and red powder with metal lids", fr: "Pots de poudre de Nila bleue et de poudre rouge avec couvercles métalliques", ar: "برطمانات من مسحوق النيلة الأزرق والمسحوق الأحمر بأغطية معدنية" },
    name: { en: "Traditional Colour Cosmetics", fr: "Cosmétiques Colorés Traditionnels", ar: "مستحضرات التجميل الملونة التقليدية" },
    description: {
      en: "Nila and Aker Fassi powders used in traditional Moroccan colour-cosmetic preparations.",
      fr: "Poudres de Nila et d'Aker Fassi utilisées dans les préparations traditionnelles de cosmétique colorée marocaine.",
      ar: "مساحيق النيلة وعكر فاسي المستخدمة في تحضيرات مستحضرات التجميل الملونة التقليدية المغربية.",
    },
    products: ["blue-nila", "aker-fassi-powder"],
  },
];
