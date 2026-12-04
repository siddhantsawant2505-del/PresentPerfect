# Wireframe: Presentation Box Slide-Over Drawer (Global Overlay)

## Layout Rationale
A right-anchored slide-over drawer (`max-width: 448px`) lets patrons inspect, adjust, and verify their selected keepsakes without losing scroll position in the catalog. Pinning the packaging confirmation, subtotal, and primary progression button at the bottom ensures checkout remains one tap away regardless of item count.

## Default State (Populated Drawer)

```text
+-------------------------------------------------------+------------------------------------------+
|                                                       |  [Bag] Your Presentation Box        [X]  | ①
|                                                       |        2 unique items selected           |
|                                                       +------------------------------------------+
|                                                       |  +------+                                |
|                                                       |  | Img  | LUXURY                         | ②
|                                                       |  |      | Designer Leather Handbag       |
|                                                       |  |      | $150.00          [ - | 1 | + ] |
|                                                       |  +------+                                |
|          Dimmed & Blurred Page Backdrop               +------------------------------------------+
|          (Click or Press Esc to Close)                |  +------+                                |
|                                                       |  | Img  | CHOCOLATE                      |
|                                                       |  |      | Gourmet Belgian Chocolate Box  |
|                                                       |  |      | $45.00           [ - | 2 | + ] |
|                                                       |  +------+                                |
|                                                       |                                          |
|                                                       |  (Scrollable Item List)                  |
|                                                       |                                          |
|                                                       +------------------------------------------+
|                                                       |  Maison Packaging: Complimentary ($0.00) | ③
|                                                       |  BOX SUBTOTAL                  $240.00   |
|                                                       |  [  Review Calligraphy & Delivery  ->  ] |
+-------------------------------------------------------+------------------------------------------+
```

### Annotations
- ① Modal dialog (`aria-modal="true"`) displays unique item count, traps focus while open, and closes on `Escape`, close button, or backdrop click.
- ② Stepper decrements quantity by `1` when quantity > `1` (or removes when quantity === `1`), with a dedicated trash icon on quantity `1` so removal is unambiguous.
- ③ Pinned footer confirms complimentary presentation packaging before navigating to `/cart`.

## Mobile Reflow (`< 640px`)
- Drawer expands to full viewport width (`100%`) with a top drag-pill indicator (`40px x 4px`) for thumb orientation.

## Edge & System States

### Empty State
```text
+------------------------------------------+
|  [Bag] Your Presentation Box        [X]  |
|        0 unique items selected           |
+------------------------------------------+
|                                          |
|               [ Ribbon Icon ]            |
|        Your Presentation Box is Empty    |
|  Explore our curated vault and add       |
|  bespoke keepsakes to delight someone    |
|  special.                                |
|                                          |
|  [       Explore Boutique Vault       ]  |
+------------------------------------------+
```

### Loading State (Client Hydration)
```text
+------------------------------------------+
|  [Bag] Your Presentation Box        [X]  |
+------------------------------------------+
|  [Img Skel]  [------------]  [- | . | +] |
|  [Img Skel]  [------------]  [- | . | +] |
+------------------------------------------+
|  BOX SUBTOTAL                    $--.--  |
+------------------------------------------+
```

### Error State (Storage Read/Write Unavailable)
```text
+------------------------------------------+
|  [Bag] Your Presentation Box        [X]  |
+------------------------------------------+
|  [Alert] Browser storage is restricted.  |
|  Items remain active for this session    |
|  but may not persist after reload.       |
+------------------------------------------+
```
