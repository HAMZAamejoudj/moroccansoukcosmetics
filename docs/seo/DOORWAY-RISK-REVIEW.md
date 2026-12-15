# Doorway Abuse Risk Review

## Starting position (per the live site audit)
Before this rebuild, moroccansoukcosmetics.com was a single landing page whose own wholesale-catalog CTAs ("Contact us now to get the wholesale catalog", "Get your wholesale catalog") pointed directly at moroccanorganica.com, and whose contact email (`orders@moroccanorganica.com`) is the same inbox used across the group. In its prior state, this is close to a textbook doorway pattern: a page capturing search intent for Moroccan beauty products and funnelling the commercial outcome to a different domain, with no independent functionality of its own.

## Is shared ownership itself the problem?
No. Per Google's own guidance (reviewed in `developers.google.com/search/docs/essentials/spam-policies`) and restated in the engineering spec, shared ownership, shared accurate specifications, shared authentic photography, selling the same genuine product, and legitimate translations are not automatically violations. The risk is specifically pages "with substantially identical commercial purposes and insufficient independent usefulness."

## What this rebuild changes
1. **Ritual-based information architecture** (`/rituals`, `/rituals/[slug]`) — none of the four external competitors or the sister sites organize content this way. This is genuine, functioning content, not a cosmetic relabeling.
2. **Working Collection Builder** (`/collection-builder`) — a real client-side tool (persists selections, lets a buyer assemble a multi-product quotation request) rather than a static "build an assortment" marketing line like moroccanproductsonline.com's homepage copy.
3. **Honest, product-specific documentation posture** — every product page states plainly what is "confirmed in your quotation" vs. verified today (`src/data/business.ts`), rather than repeating the same certification/claims language across every sister site.
4. **Distinct visual system** — warm ivory/olive/terracotta palette and editorial layout, explicitly not reusing the template described for MoroccanProductsOnline.com, MoroccanOrganicProducts.com, MoroccanPrivateLabel.com, MoroccanBeautyWholesale.com or MoroccanHammamProducts.com (spec section 8).
5. **Original blog content** — six articles focused on buyer decision-making (format comparisons, collection-building logic) rather than per-ingredient "benefits" guides that would duplicate soukcosmetics.com's or our own sister sites' blog patterns.

## What this rebuild does NOT change (owner decisions required)
- The contact email is still the shared group inbox (`orders@moroccanorganica.com`) — this is disclosed honestly on the About and Private Label pages rather than hidden, per spec section 23 ("do not hide common business ownership").
- We have **not** implemented the old external wholesale-catalog redirect to moroccanorganica.com; the new Wholesale and Collection Builder pages replace it with on-site functionality. The owner should confirm this change is acceptable, since it alters a previously live conversion path.
- We have **not** implemented any cross-domain redirect, noindex, or canonical pointing at another domain — per the spec's explicit prohibition, these remain proposals only.

## Recommended remediation by sister-site pair

| Pair | Overlap level | Recommendation |
|---|---|---|
| moroccansoukcosmetics.com ↔ moroccanorganica.com | High (was near-total before this rebuild) | **Keep and differentiate** — now justified by ritual/collection framing above. Re-audit after launch with real analytics to confirm differentiated search queries actually land here. |
| moroccansoukcosmetics.com ↔ moroccanorganicproducts.com / moroccanbeautywholesale.com / moroccanskinecare.com / moroccanproductsonline.com | High | **Keep and differentiate**, same reasoning. If post-launch Search Console data shows these four plus this site ranking for the same queries with this site underperforming, consolidation (canonical or redirect to the strongest-performing domain) should be revisited — **do not implement without owner approval**, per spec. |
| moroccansoukcosmetics.com ↔ moroccanhammamproducts.com | Medium (specific to the Hammam & Ritual category only) | **Keep.** Our hammam content is ritual-sequenced (`/rituals/hammam-ritual`), not a duplicate of a hammam-specific storefront. |
| Single-ingredient specialist sites (sidrpowder.com, moroccannilapowder.com, pricklypearoilwholesale.com, moroccorosewater.com, moroccanblacksoap.com) ↔ this site's matching product pages | Direct but narrow | **Keep both.** A specialist buyer searching "Sidr powder wholesale" by name is different search intent from a buyer browsing a heritage collection; this is the kind of legitimate overlap the spec explicitly says is not automatically a violation. Recommend this site **links out to the specialist site** from the matching product page (e.g. the Sidr Powder page could credit/link sidrpowder.com as "our dedicated Sidr Powder site") rather than silently competing for the same exact-match query — this is a disclosure improvement, not implemented in this pass; flagged for owner decision. |

## Explicitly not done in this pass
Per spec section 28, no cross-domain redirects, no sitewide noindex, and no domain consolidation were implemented. This document is a proposal for owner review, not an executed change.
