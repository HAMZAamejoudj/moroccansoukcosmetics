# Product Content Research & Catalog Decisions

## Method
1. Fetched the live moroccansoukcosmetics.com landing page (2026-12-15) — confirmed products: argan oil, black soap, ghassoul clay, rose water ("traditional soaps", "pure plant oils" mentioned without specifics).
2. Cross-checked against this company's own other properties (moroccanorganica.com — the stated corporate site — and the related domains listed in the engineering spec, all explicitly described as "our company's" websites), plus this Project's saved owner-verification checklists for MoroccanBlackSoap.com, MoroccoRoseWater.com and SidrPowder.com, which confirm those three are "Operated by Moroccan Organica" — the same operator as this site.
3. Included a product in the final 10-item catalog only where it had this kind of same-company corroboration. Proposed catalog items from the spec with no such corroboration (Jojoba Oil, Nigella Sativa/Black Seed Oil, Cyperus Rotundus Oil, Henna, Mehka, Aker Fassi Matliya, Musk Bars) were **excluded** rather than invented — see "Deferred products" below.

## Final catalog (10 products)

| Product | Category | Evidence |
|---|---|---|
| Moroccan Argan Oil | Natural Oils | Live site + moroccanorganica.com |
| Prickly Pear Seed Oil | Natural Oils | moroccanorganica.com |
| Moroccan Black Soap | Hammam & Ritual | Live site + moroccanorganica.com + sister site moroccanblacksoap.com |
| Ghassoul Clay | Hammam & Ritual | Live site + moroccanorganica.com |
| Moroccan Rose Water | Floral Waters | Live site + moroccanorganica.com + sister site moroccorosewater.com |
| Blue Nila — Powder & Stone | Traditional Powders | moroccanorganica.com + sister site moroccannilapowder.com |
| Aker Fassi Powder | Traditional Powders | moroccanorganica.com |
| Sidr Powder | Traditional Powders | sister site sidrpowder.com (confirmed in this Project's owner checklist) |
| Moroccan Kessa Glove | Hammam & Ritual | Sister sites moroccanhammamproducts.com / moroccanskinecare.com / moroccanbeautywholesale.com |
| Moroccan Tabrima Powder | Traditional Powders | Sister site moroccanorganicproducts.com |

## Deferred products (not published — insufficient same-company evidence)
- **Jojoba Oil, Nigella Sativa (Black Seed) Oil, Cyperus Rotundus Oil** — not listed on moroccanorganica.com or any related-domain catalog we could inspect. Per the spec, Cyperus Rotundus in particular must not carry hair-growth/hair-removal claims even if added later.
- **Henna Powder** — appears on competitor sites, not confirmed in our own company's catalogs.
- **Aker Fassi Matliya (clay pot)** — the spec itself flags verifying "pigment vs. empty container" before publishing; we have Aker Fassi *powder* confirmed but not the clay-pot presentation specifically, so it is deferred.
- **Moroccan Mehka (foot exfoliator)** — not found on any of our own company's sites during this research pass.
- **Moroccan Musk Bars** — not found on our own company's sites during this research pass (only on a sister site reference in the original, superseded MoroccanPrivateLabel.com spec).

**Action for owner:** confirm whether any of the above are genuinely stocked; if so, we can add complete product pages following the same template once composition, packaging and MOQ are confirmed.

## Claims deliberately NOT made
Per the "do not invent" instruction, the following are explicitly avoided across all ten product pages:
- No skin-whitening, melasma-treatment, or "heavy-metal-free" claims for Nila or Aker Fassi.
- No detoxification, cellulite-removal or therapeutic claims for Ghassoul, black soap or the Kessa glove.
- No assumption that Nila powder and Nila stone share an identical composition.
- No single "universal" Tabrima recipe.
- No assumption of Moroccan origin for ingredients where this is not established (not applicable to the final 10, since all 10 are Morocco-sourced per available evidence, but the principle is coded into `src/data/business.ts`'s "verified" flags for reuse on future products).
- No organic/certification claims — `CLAIMS.certifications` in `src/data/business.ts` is intentionally empty until the owner supplies a certificate.

## Still open (owner action needed)
See the project-attached owner checklist pattern (as used for MoroccanBlackSoap.com, MoroccoRoseWater.com, SidrPowder.com) — a matching checklist for this site should be created once the owner is ready to verify: exact INCI declarations, COAs, MOQs, pack sizes, certifications, and genuine product photography (see "Image sourcing" below).

## Image sourcing
No approved, genuine product photography was supplied for this task, and none could be safely reused from sister sites without confirming rights and that it depicts the *correct* product (per spec section 16). Every product and section image in this build uses a clearly labeled "Photography pending" placeholder (`src/components/ImagePlaceholder.tsx`) rather than a stock photo, an AI-generated image, or a sister-site image presented as genuine. **Missing assets:** all 10 product photos, category/collection imagery, hero imagery, and the logo file (`public/images/logo.png`, referenced in the Organization structured data but not yet supplied).
