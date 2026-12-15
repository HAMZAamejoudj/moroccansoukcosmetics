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
  email: "orders@moroccanorganica.com", // confirmed — current live site footer
  whatsapp: "+212648273228", // confirmed — current live site "Discuss Your Order" link
  address: "Marrakech, Morocco", // confirmed — current live site footer; no street address published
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
    value: [] as string[], // none published on the live site or confirmed for this site specifically
    verified: false,
    note: "No certification has been confirmed as covering MoroccanSoukCosmetics.com products specifically. Sister-site certificates (e.g. for black soap or rose water alone) do not automatically apply here.",
  },
} as const;

export const SUPPLY = {
  wholesaleMOQNote:
    "Minimum order quantities vary by product and format and are confirmed in your quotation.",
  privateLabelMOQNote:
    "Where private label is available, typical ready-to-brand runs start from 50 pieces per product — confirmed per product in your quotation.",
  sampleNote: "Sample availability and cost are confirmed per product on request.",
  leadTimeNote: "Production and shipping lead times are confirmed with your quotation.",
} as const;
