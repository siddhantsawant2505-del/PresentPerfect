# PresentPerfect Wireframes Index

Pure structural monochrome wireframes for every screen and global overlay defined in `docs/PRD.md`. Each screen uses a layout tailored to its task density rather than forcing a single uniform template, and explicitly specifies default, empty, loading, and error states.

| Screen / Overlay | Route / Trigger | Layout Archetype | File |
|---|---|---|---|
| Boutique Landing | `/` | Asymmetric split hero + guided matcher + 4-column gallery grid | [`home.md`](./home.md) |
| Category & Occasion Directory | `/categories` | Compact context header + dual filter rails + 4-column grid | [`categories.md`](./categories.md) |
| Presentation Box Drawer | Global Header Trigger | Right-anchored slide-over sheet (`448px`) with pinned footer | [`cart-drawer.md`](./cart-drawer.md) |
| Presentation Box Summary | `/cart` | Asymmetric 2-column ledger (`1.6fr / 1fr`) + sticky summary | [`cart.md`](./cart.md) |
| Consignment Checkout | `/checkout` | 3-section progressive form stack + sticky summary rail | [`checkout.md`](./checkout.md) |
| Consignment Records | `/orders` | Centered single-column archival timeline (`960px` max) | [`orders.md`](./orders.md) |
| Patron Sign In & Registration | `/login`, `/register` | Centered single-card authentication focus (`448px` max) | [`auth.md`](./auth.md) |
