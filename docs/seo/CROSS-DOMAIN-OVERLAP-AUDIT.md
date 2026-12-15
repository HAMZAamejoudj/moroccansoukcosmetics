# Cross-Domain Overlap Audit

Researched 2026-12-15 via live web fetch. `moroccanprivatelabel.com` and `moroccorosewater.com` returned `robots_disallowed` for automated fetching at research time — their rows are marked accordingly rather than filled with assumed data.

| Domain | Title/H1 | Positioning | Primary CTA | Overlap with MoroccanSoukCosmetics.com |
|---|---|---|---|---|
| moroccanorganica.com | "Moroccan Beauty Products Wholesale Supplier / Private Label & Wholesale" | Corporate/main wholesale brand | Get a Quote → essential-oils-wholesale-suppliers; wholesale catalog link | **High.** This site's own "Get your wholesale catalog" CTA currently points here. Same core products (argan, prickly pear, ghassoul, black soap, Nila, Aker Fassi). |
| moroccanorganicproducts.com | "Wholesale Moroccan Beauty Products" | Marrakech manufacturer, bulk + private label | Request a Quote (contact) | **High.** Near-identical catalog (argan, prickly pear, black soap, ghassoul, aker fassi, nila, tbrima). |
| moroccanproductsonline.com | "Build your Moroccan product assortment" | Mixed-product wholesale catalogue | Explore Products / Request a Quote | **Medium-High.** Same "build an assortment" concept as our Collection Builder — closest conceptual overlap of any sister site. |
| moroccanbeautywholesale.com | "Moroccan Beauty Products Wholesale Supplier" | Small-quantity (50pc) ready-to-sell wholesale | Request the Price List | **High.** Argan, black soap, ghassoul, rose water, kessa gloves, hammam kits — nearly our full catalog. |
| moroccanskinecare.com | "Authentic Moroccan skincare ingredients..." | Bulk ingredient + private label finished products | Request a quote / Browse catalogue | **High.** Argan, prickly pear, rose, black soap, ghassoul, nila, aker fassi, kessa gloves. |
| moroccanhammamproducts.com | "Moroccan Hammam Products, Wholesale from Morocco" | Hammam-specific wholesale + private label | Explore products / Request a quote | **High** for our Hammam & Ritual category specifically (black soap, ghassoul, kessa gloves, hammam kits). |
| moroccannilapowder.com | "Moroccan Blue Nila Powder, wholesale & private label" | Specialist single-ingredient site | Request a quote | **Direct** overlap for the Blue Nila product page specifically; low overlap elsewhere (single-SKU site). |
| moroccanblacksoap.com | *(site currently returns a redirect page only — no content retrievable)* | Specialist Beldi soap (per portfolio table) | — | **Direct** overlap for the Black Soap product page specifically, pending content access. |
| moroccanprivatelabel.com | *(robots_disallowed at research time — not retrievable)* | Brand creation/packaging projects (per portfolio table) | — | Likely **Medium** overlap with our Private Label page; cannot confirm current content. |
| pricklypearoilwholesale.com | "Premium Prickly Pear Seed Oil Wholesale and Private Label" | Single-ingredient specialist | Request Wholesale Quote | **Direct** overlap for our Prickly Pear Seed Oil product page specifically; low overlap elsewhere. |
| sidrpowder.com | "Authentic Sidr Powder. Rooted in Nature." | Single-ingredient specialist | Request a Quote | **Direct** overlap for our Sidr Powder product page specifically; low overlap elsewhere. |
| moroccorosewater.com | *(robots_disallowed at research time — not retrievable)* | Specialist rose water site (per portfolio table) | — | Likely **Direct** overlap for our Rose Water product page specifically. |
| moroccansoukcosmetics.com (this site) | "Authentic Products From Morocco" | Traditional/heritage framing, ritual-based | WhatsApp / wholesale catalog → moroccanorganica.com | — |

## Pattern
Every "High" overlap row shares the same structural issue: a near-identical bulk/private-label B2B pitch for largely the same ingredient list, differentiated mainly by domain name and copy — the exact shape of the risk the spec calls "Doorway Abuse". The single-ingredient specialist sites (Nila, Black Soap, Prickly Pear, Sidr, Rose Water) are a different and lower-risk pattern: narrow, deep, single-SKU sites that a specialist buyer might genuinely search for by name.

## Assessment
See `DOORWAY-RISK-REVIEW.md` for the required-independent-value evaluation and remediation recommendation.
