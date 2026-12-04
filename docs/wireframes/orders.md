# Wireframe: Patron Consignment Records (`/orders`)

## Layout Rationale
Order tracking is a vertical review task rather than a grid-browsing exercise, so a centered single-column timeline (`max-width: 960px`) maximizes scannability. Each consignment card surfaces the recipient and fulfillment status at the top, followed by a 2-column keepsake grid and total summary.

## Default State (Desktop `>= 768px`)

```text
+--------------------------------------------------------------------------------------------------+
| [Logo: PresentPerfect]   Collection | Curated Ateliers v | Concierge | Orders   [Search] [In][Box] |
+--------------------------------------------------------------------------------------------------+
|        [Pill: Client Consignment Archive]                                                        |
|        Your Consignment Records                                            [Clear Local Archive] | ①
|        ----------------------------------------------------------------------------------------  |
|                                                                                                  |
|        +--------------------------------------------------------------------------------------+  |
|        | CONSIGNMENT #1000                                                                    | ②|
|        | Recipient: Lady Vivienne Montgomery       [Clock: Preparing Lavender Silk Packaging] |  |
|        | ------------------------------------------------------------------------------------ |  |
|        | CURATED KEEPSAKES (2)                                                                |  |
|        | +------------------------------------+  +------------------------------------+       |  |
|        | | Designer Leather Handbag (x1) $150 |  | Gourmet Belgian Chocolate (x2) $90 |       |  |
|        | +------------------------------------+  +------------------------------------+       |  |
|        | ------------------------------------------------------------------------------------ |  |
|        | Packaging: Maison Lavender Silk & Gold Wax Seal        Consignment Total: $249.99    |  |
|        +--------------------------------------------------------------------------------------+  |
|                                                                                                  |
|        +--------------------------------------------------------------------------------------+  |
|        | CONSIGNMENT #1001                                                                    |  |
|        | Recipient: Julian Vance                   [Clock: Archived in Studio: Silk Box]      |  |
|        | ...                                                                                  |  |
|        +--------------------------------------------------------------------------------------+  |
+--------------------------------------------------------------------------------------------------+
```

### Annotations
- ① Header displays archival context and a low-emphasis `Clear Local Archive` action (only shown for locally cached guest records).
- ② Each card prioritizes recipient name and current studio packaging status before listing items and total.

## Mobile Reflow (`< 640px`)
- Status badge wraps neatly beneath the recipient heading; the 2-column keepsake grid collapses to 1 column; packaging note and consignment total stack vertically.

## Edge & System States

### Empty State
```text
+--------------------------------------------------+
|                  [ Package Icon ]                |
|             No Recorded Consignments             |
|  When you compose and finalize an order, its     |
|  wax-sealing progress and tracking updates will  |
|  be archived here.                               |
|          [ Explore Boutique Vault -> ]           |
+--------------------------------------------------+
```

### Loading State
```text
+--------------------------------------------------------------------------------------------------+
|  +--------------------------------------------------------------------------------------------+  |
|  | [------------]                              [Status Pill Skeleton]                         |  |
|  | [Item Skeleton]  [Item Skeleton]                                                           |  |
|  | [--------------------]                                        [Total Skeleton]             |  |
|  +--------------------------------------------------------------------------------------------+  |
|  Retrieving authenticated atelier archives...                                                    |
+--------------------------------------------------------------------------------------------------+
```

### Error State (Archive Fetch Failure)
```text
+--------------------------------------------------------------------------------------------------+
| [Warning] Could not reach live studio records. Showing consignments saved on this device. [Retry]|
+--------------------------------------------------------------------------------------------------+
```
