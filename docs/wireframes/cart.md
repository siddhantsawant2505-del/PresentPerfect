# Wireframe: Presentation Box Summary (`/cart`)

## Layout Rationale
Moving from quick browsing to order review justifies a dedicated two-column ledger (`1.6fr / 1fr`) where patrons can verify line-item quantities on the left while reviewing complimentary packaging, courier fees, and the grand total on the right. Grouping complimentary services explicitly in the Order Summary removes unexpected shipping surprises before checkout.

## Default State (Desktop `>= 1024px`)

```text
+--------------------------------------------------------------------------------------------------+
| [Logo: PresentPerfect]   Collection | Curated Ateliers v | Concierge | Orders   [Search] [In][Box] |
+--------------------------------------------------------------------------------------------------+
|  [Pill: Atelier Consignment]                                                                     |
|  Your Presentation Box                                                                           |
|                                                                                                  |
|  +----------------------------------------------------+  +------------------------------------+  |
|  | +----+ LUXURY                                      |  | Order Summary                      |  |
|  | |Img | Designer Leather Handbag                    |  | +--------------------------------+ |  |
|  | |    | $150.00      [ - | 1 | + ]  $150.00  [Trash]|  | | [Gift] Signature Presentation  | | ②|
|  | +----+                                             |  | | Complimentary box, satin ribbon| |  |
|  |----------------------------------------------------|  | | & calligraphy card included.   | |  |
|  | +----+ CHOCOLATE                                   |  | +--------------------------------+ |  |
|  | |Img | Gourmet Belgian Chocolate Box               |  | Treasures Subtotal         $240.00 |  |
|  | |    | $45.00       [ - | 2 | + ]   $90.00  [Trash]|  | Maison Silk Presentation     $0.00 |  |
|  | +----+                                             |  | Handwritten Wax-Sealed Note  $0.00 |  |
|  |                                                    |  | Expedited Climate Courier    $9.99 |  |
|  |                                                    |  | ---------------------------------- |  |
|  |                                                    |  | Grand Total               $249.99  |  |
|  |                                                    |  |                                    |  |
|  |                                                    |  | [ Proceed to Calligraphy & Deliv->]| ③|
|  |                                                    |  | [Shield] Insured Transit           |  |
|  +----------------------------------------------------+  +------------------------------------+  |
+--------------------------------------------------------------------------------------------------+
```

### Annotations
- ① Line-item table shows unit price, tactile quantity stepper (`-` / `+`), computed line total, and immediate remove action.
- ② Signature Presentation Box callout reinforces included value (double-box packaging, satin ribbon, calligraphy sentiment).
- ③ Grand Total dynamically adds the `$9.99` Expedited Climate Courier fee only when at least one item is present.

## Mobile Reflow (`< 1024px`)
- Two-column grid stacks vertically with item rows first and Order Summary directly below.
- Item rows wrap quantity stepper and line total cleanly below the title on narrow viewports (`< 640px`).

## Edge & System States

### Empty State
```text
+----------------------------------------------------+  +------------------------------------+
|                   [ Ribbon Icon ]                  |  | Order Summary                      |
|          Your Presentation Box is Empty            |  | Treasures Subtotal           $0.00 |
|  Explore our curated collection to compose an      |  | Expedited Climate Courier    $0.00 |
|  unforgettable celebration.                        |  | Grand Total                  $0.00 |
|          [ <- Return to Atelier Vault ]            |  | [ Box Is Currently Empty (Disabled)]|
+----------------------------------------------------+  +------------------------------------+
```

### Loading State (Initial Client Hydration)
```text
+----------------------------------------------------+  +------------------------------------+
|  [Img Skel]  [------------------]   [- | . | +]    |  | Order Summary                      |
|  [Img Skel]  [------------------]   [- | . | +]    |  | [------------------]       $--.--  |
+----------------------------------------------------+  +------------------------------------+
```

### Error State (Item Data Corruption / Unavailable Item)
```text
+--------------------------------------------------------------------------------------------------+
| [Error] One item in your saved box could not be verified. Remove the flagged item or retry.      |
+--------------------------------------------------------------------------------------------------+
```
