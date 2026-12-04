# Wireframe: Category & Occasion Directory (`/categories`)

## Layout Rationale
Visitors arriving from navbar popovers, footer links, or occasion deep-links need immediate catalog access rather than repeating the marketing hero. Removing the hero and concierge sections brings the dual-tier filter rails and 4-column product grid directly to the top of the viewport.

## Default State (Desktop `>= 1024px`)

```text
+--------------------------------------------------------------------------------------------------+
| [Logo: PresentPerfect]   Collection | Curated Ateliers v | Concierge | Orders   [Search] [In][Box] |
+--------------------------------------------------------------------------------------------------+
|                                                                                                  |
|                                   THE ATELIER VAULT                                              | ①
|                         Curated Treasures for Legacy Moments                                     |
|                                                                                                  |
|       (All Treasures) ([Haute Luxury]) (Artisanal Crafts) (Chocolates) (Engraved) (Silk)         | ②
|                  Occasion: (All) ([Anniversary]) (Birthday) (Wedding) (Holidays) (Grad)          | ③
|                                                                                                  |
|  +--------------------+  +--------------------+  +--------------------+  +--------------------+  | ④
|  | [Tag]      [Occas] |  | [Tag]      [Occas] |  | [Tag]      [Occas] |  | [Tag]      [Occas] |  |
|  |     4:5 Photo      |  |     4:5 Photo      |  |     4:5 Photo      |  |     4:5 Photo      |  |
|  | LUXURY       * 4.9 |  | LUXURY       * 4.9 |  | LUXURY       * 5.0 |  | LUXURY       * 4.8 |  |
|  | Item Title         |  | Item Title         |  | Item Title         |  | Item Title         |  |
|  | 2-line description |  | 2-line description |  | 2-line description |  | 2-line description |  |
|  | $150.00  [+Add Box]|  | $180.00  [+Add Box]|  | $250.00  [+Add Box]|  | $120.00  [+Add Box]|  |
|  +--------------------+  +--------------------+  +--------------------+  +--------------------+  |
|                                                                                                  |
+--------------------------------------------------------------------------------------------------+
|  Editorial Footer                                                                                |
+--------------------------------------------------------------------------------------------------+
```

### Annotations
- ① Deep-link query parameters (`?category=` and `?occasion=`) pre-select active pills on route entry.
- ② Primary category tabs switch active vault collections without leaving `/categories`.
- ③ Secondary occasion chips refine results in place and allow instant cross-occasion pivoting.
- ④ Product cards maintain identical 4:5 museum framing and instant `Add to Box` feedback as `/`.

## Edge & System States

### Loading State (Route Suspense / Query Transition)
```text
+--------------------------------------------------------------------------------------------------+
|                            Loading curated collection...                                         |
|  +--------------------+  +--------------------+  +--------------------+  +--------------------+  |
|  | [  4:5 Skeleton  ] |  | [  4:5 Skeleton  ] |  | [  4:5 Skeleton  ] |  | [  4:5 Skeleton  ] |  |
|  +--------------------+  +--------------------+  +--------------------+  +--------------------+  |
+--------------------------------------------------------------------------------------------------+
```

### Empty State (Invalid or Over-Constrained Combination)
```text
+--------------------------------------------------+
|                  [ Sparkle Icon ]                |
|               No Matching Treasures              |
|  No items match both selected filters. Adjust    |
|  your celebration filter or view all pieces.     |
|             [   Reset All Filters   ]            |
+--------------------------------------------------+
```

### Error State (Query Fetch Failure)
```text
+--------------------------------------------------------------------------------------------------+
| [Warning] Unable to refresh live vault inventory. Showing curated catalog archive.  [ Try Again ]|
+--------------------------------------------------------------------------------------------------+
```
