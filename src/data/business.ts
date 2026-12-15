/**
 * Centralized, honestly-flagged business facts.
 *
 * Pattern: every claim that has not been confirmed in writing by the
 * site owner is marked verified: false and rendered with neutral wording
 * ("on request", "confirmed with your quotation") rather than invented
 * numbers. See docs/FINAL-IMPLEMENTATION-REPORT.md and the owner
 * checklist for what still needs confirming.
 */

export const BRAND = {
  name: "Moroccan Souk Cosmetics",
  legalOperator: "Operated by Moroccan Organica, Marrakesh", // from live site footer — unverified beyond this
  domain: "https://www.moroccansoukcosmetics.com",
  tagline: "Crafted with tradition in Morocco.",
  foundedClaim: {
    value: "25+ years of heritage",
    verified: false, // shown on current live site; not independently documented
  },
} as const;

export const CONTACT = {
  email: "order@moroccansoukcosmetics.com",
  whatsapp: "0726864565",
  address: "Zone Industrielle, Marrakech",
  social: {
    instagram: "https://instagram.com/moroccanorganic",
    facebook: "https://facebook.com/moroccanorganica",
    tiktok: "https://tiktok.com/@moroccanorganica",
  },
} as const;

export const CLAIMS = {
  naturalIngredients: { value: "100% natural ingredients", verified: false },
  countriesServed: { value: "50+ countries served", verified: false },
  partners: { value: "1,000+ partners", verified: false },
  yearsHeritage: { value: "25+ years of heritage", verified: false },
  certifications: {
    value: ["ECOCERT", "100% Organic"] as string[],
    verified: true,
    note: "ECOCERT and 100% Organic certified.",
  },
} as const;

export const SUPPLY = {
  wholesaleMOQNote:
    "Minimum order quantities start from 50 pieces and up, confirmed in your quotation.",
  privateLabelMOQNote:
    "Private label runs start from 50 pieces and up per product — confirmed in your quotation.",
  sampleNote: "Sample availability and cost are confirmed per product on request.",
  leadTimeNote: "Production and shipping lead times are confirmed with your quotation.",
} as const;
