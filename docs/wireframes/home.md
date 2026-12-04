# Wireframe: Boutique Landing (`/`)

## Layout Rationale
An asymmetric split hero pairs editorial storytelling and instant occasion shortcuts on the left with an interactive Bespoke Box Composer on the right, anchoring the luxury gifting proposition above the fold. Below it, a two-column Atelier Concierge card bridges guided discovery into a responsive 4-column catalog gallery, followed by 4 horizontal trust pillars and a high-contrast patron invitation band.

## Default State (Desktop `>= 1024px`)

```text
+--------------------------------------------------------------------------------------------------+
| [Badge: Maison Standard] Complimentary silk box, hand-creased tissue & wax-sealed card           | ①
+--------------------------------------------------------------------------------------------------+
| [Logo: PresentPerfect]   Collection | Curated Ateliers v | Concierge | Orders   [Search] [In][Box(2)] | ②
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|  [Pill: Bespoke Gifting Atelier]                 +--------------------------------------------+  |
|                                                  | Live Showcase: Bespoke Box Composer  [Tag] |  |
|  The Art of Giving,                              | [ Luxury | Handmade | Chocolate | Custom ] | ③|
|  Curated for Legacy.                             | +----------------------------------------+ |  |
|                                                  | | [Product Photo]             | Ribbon | |  |
|  Editorial subtext describing provenance,        | |                             | Strip  | |  |
|  craftsmanship, and wax-sealed sentiment.        | | [Wax Seal Badge]            |        | |  |
|                                                  | +----------------------------------------+ |  |
|  [ Explore Boutique Vault ] [ Concierge ]        | Item Title & Description         $150.00   |  |
|  ----------------------------------------------  | Ribbon Hue: (o)( )( )  Finish: [Silk][Wood] |  |
|  SELECT CELEBRATION                              | [        Curate This Set · $150.00       ] |  |
|  (Anniversary)(Birthday)(Wedding)(Holidays)(Grad)+--------------------------------------------+  |
+--------------------------------------------------------------------------------------------------+
|  ATELIER CONCIERGE: Compose by Recipient & Occasion                            [Instant Match]   | ④
|  1. Recipient: [Partner] [Parents] [Friend] [Peer]   |  +------------------------------------+   |
|  2. Milestone: [Anniv][Bday][Wed][Holiday][Grad]     |  | CONCIERGE RECOMMENDATION   Match  |   |
|  3. Mood:      [Luxury][Craft][Choc][Engraved][Silk] |  | [Img] Tag / Title / $Price         |   |
|  [ Filter Full Catalog by this Match -> ]            |  | [     Curate This Match Now      ] |   |
|                                                      |  +------------------------------------+   |
+--------------------------------------------------------------------------------------------------+
|                                   THE ATELIER VAULT                                              | ⑤
|                         Curated Treasures for Legacy Moments                                     |
|       (All Treasures) (Haute Luxury) (Artisanal Crafts) (Chocolates) (Engraved) (Silk)           |
|                  Occasion: (All) (Anniversary) (Birthday) (Wedding) (Holidays) (Grad)            |
|  +--------------------+  +--------------------+  +--------------------+  +--------------------+  |
|  | [Tag]      [Occas] |  | [Tag]      [Occas] |  | [Tag]      [Occas] |  | [Tag]      [Occas] |  |
|  |     4:5 Photo      |  |     4:5 Photo      |  |     4:5 Photo      |  |     4:5 Photo      |  |
|  | CATEGORY     * 4.9 |  | CATEGORY     * 5.0 |  | CATEGORY     * 4.8 |  | CATEGORY     * 4.9 |  |
|  | Item Title         |  | Item Title         |  | Item Title         |  | Item Title         |  |
|  | 2-line description |  | 2-line description |  | 2-line description |  | 2-line description |  |
|  | $150.00  [+Add Box]|  | $250.00  [+Add Box]|  | $120.00  [+Add Box]|  | $180.00  [+Add Box]|  |
|  +--------------------+  +--------------------+  +--------------------+  +--------------------+  |
+--------------------------------------------------------------------------------------------------+
|  [Pkg] Lavender Silk   |  [Pen] Hand-Penned    |  [Shield] Climate Courier |  [Gem] Ethical      | ⑥
+--------------------------------------------------------------------------------------------------+
|  THE ATELIER CIRCLE: Private Lookbooks & Early Access       [ Email address... ] [Request Access]| ⑦
+--------------------------------------------------------------------------------------------------+
|  PresentPerfect | Signature Vaults | Celebrations | Maison Services               (c) 2026       |
+--------------------------------------------------------------------------------------------------+
```

### Annotations
- ① Announcement bar communicates complimentary presentation packaging upfront to reduce checkout hesitation.
- ② Sticky navigation provides global search, origin-aware `Curated Ateliers` popover, auth status, and live Gift Box counter.
- ③ Interactive Bespoke Box Composer previews category, ribbon hue, and presentation finish before adding directly to the box.
- ④ Concierge Matcher updates its live recommendation immediately on toggle selection and syncs filters to `#catalogSection`.
- ⑤ Dual-tier filter rails narrow the 25-item catalog by type and occasion without full-page reloads.
- ⑥–⑦ Editorial pillars and dark invitation band reinforce provenance and patron membership without competing with product cards.

## Mobile Reflow (`< 768px`)
- Header collapses nav links into a compact mobile menu/action row; Gift Box count remains visible.
- Split hero stacks vertically (editorial pitch and occasion chips first, Box Composer below).
- Concierge toggles wrap into 2-column grids; recommendation card stacks below toggles.
- Catalog grid reflows to 1 column (`< 640px`) or 2 columns (`>= 640px`).

## Edge & System States

### Empty State (No Catalog Matches)
```text
+--------------------------------------------------+
|                  [ Sparkle Icon ]                |
|               No Matching Treasures              |
|  No items match both selected filters. Adjust    |
|  your celebration filter or view all pieces.     |
|             [   Reset All Filters   ]            |
+--------------------------------------------------+
```

### Loading State (Catalog Fetching)
```text
+--------------------+  +--------------------+  +--------------------+  +--------------------+
| [================] |  | [================] |  | [================] |  | [================] |
| [  4:5 Skeleton  ] |  | [  4:5 Skeleton  ] |  | [  4:5 Skeleton  ] |  | [  4:5 Skeleton  ] |
| [----]      [----] |  | [----]      [----] |  | [----]      [----] |  | [----]      [----] |
| [----------]       |  | [----------]       |  | [----------]       |  | [----------]       |
| [$--]   [--------] |  | [$--]   [--------] |  | [$--]   [--------] |  | [$--]   [--------] |
+--------------------+  +--------------------+  +--------------------+  +--------------------+
```
*(Displays 8 placeholder cards matching the 4:5 portrait geometry while the API responds.)*

### Error State (Catalog API Unreachable / Degraded)
```text
+--------------------------------------------------------------------------------------------------+
| [Info Notice] Showing curated boutique archive while live atelier inventory reconnects. [Retry]  |
+--------------------------------------------------------------------------------------------------+
| (Catalog renders curated fallback items seamlessly without blocking browsing or Add to Box.)       |
+--------------------------------------------------------------------------------------------------+
```
