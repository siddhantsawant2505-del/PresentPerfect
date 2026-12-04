# Wireframe: Consignment Dispatch & Checkout (`/checkout`)

## Layout Rationale
Checkout separates logistical delivery details, emotional calligraphy personalization, and payment selection into three calm, numbered cards (`1.6fr`) beside a sticky summary rail (`1fr`). This progressive grouping minimizes cognitive overload and keeps line items and total authorization visible while composing the gift card message.

## Default State (Desktop `>= 1024px`)

```text
+--------------------------------------------------------------------------------------------------+
| [Logo: PresentPerfect]   Collection | Curated Ateliers v | Concierge | Orders   [Search] [In][Box] |
+--------------------------------------------------------------------------------------------------+
|  [Pill: Bespoke Dispatch Desk]                                                                   |
|  Finalize Your Consignment                                                                       |
|  Specify recipient coordinates and pen your sentiment for our master calligrapher.               |
|                                                                                                  |
|  +----------------------------------------------------+  +------------------------------------+  |
|  | 1. Recipient & Courier Transit                     |  | Consignment Items (2)              | ④|
|  | Recipient Full Name*     Celebration Arrival Date* |  | Designer Leather Handbag   $150.00 |  |
|  | [e.g. Recipient Name ]   [ YYYY-MM-DD             ]| ①| $150.00 x 1                        |  |
|  | Full Delivery Address & Residence*                 |  | Gourmet Belgian Chocolate   $90.00 |  |
|  | [Suite, Building, Street, City, Postal Code       ]|  | $45.00 x 2                         |  |
|  +----------------------------------------------------+  | ---------------------------------- |  |
|                                                          | Treasures Subtotal         $240.00 |  |
|  +----------------------------------------------------+  | Maison Silk Packaging        $0.00 |  |
|  | 2. Calligraphy Card Sentiment        Complimentary |  | Handwritten Wax-Sealed Note  $0.00 |  |
|  | Archival ink on 300gsm cotton paper, gold wax seal.| ②| Climate Courier              $9.99 |  |
|  | [ Pen your personal message here...               ]|  | ---------------------------------- |  |
|  +----------------------------------------------------+  | Grand Total               $249.99  |  |
|                                                          |                                    |  |
|  +----------------------------------------------------+  | [ Lock: Confirm & Authorize $249.99]|  |
|  | 3. Payment Method                                  | ③| [Shield] Encrypted Transaction     |  |
|  | [ * Payment Card ] [ Wallet ] [ Direct Bank Wire ] |  +------------------------------------+  |
|  +----------------------------------------------------+                                          |
+--------------------------------------------------------------------------------------------------+
```

### Annotations
- ① Required fields enforce recipient name, target celebration arrival date, and full delivery address prior to dispatch.
- ② Warm parchment-tinted textarea distinguishes the complimentary calligraphy sentiment from utilitarian shipping fields.
- ③ Three-option segmented payment selector supports Payment Card, Digital Wallet, and Direct Bank Wire.
- ④ Sticky summary rail stays pinned during scroll on desktop (`sticky top-24`) so authorization cost is always transparent.

## Mobile Reflow (`< 1024px`)
- Summary rail unpins and moves directly below Step 3 above the final Confirm button; Recipient Name and Date inputs stack into a single column below `640px`.

## Edge & System States

### Empty State (Direct Navigation With Empty Box)
```text
+--------------------------------------------------------------------------------------------------+
|  [Ribbon] Your Presentation Box is Empty                                                         |
|  Add at least one curated gift before scheduling courier dispatch.                               |
|  [ <- Return to Boutique Vault ]                                                                 |
+--------------------------------------------------------------------------------------------------+
```

### Loading / Submitting State
```text
+------------------------------------+
| [ Wait: Dispatching Consignment... ]  (Primary submit button disabled; form inputs locked)
+------------------------------------+
```

### Error State (Validation Failure or Server Error)
```text
+--------------------------------------------------------------------------------------------------+
| [Error Banner] Unable to confirm consignment: Please enter a valid delivery date and address.    |
| (First invalid field receives focus and error border + inline field message below input.)        |
+--------------------------------------------------------------------------------------------------+
```
