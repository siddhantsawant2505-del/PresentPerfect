# Changelog

## 2026-12-03 — Iteration 1 (Low-Risk Bug Fixes)

See [`docs/ITERATION_1.md`](./ITERATION_1.md) for the full audit and pending high-risk refactor items.

### Fixed
- **Backend Order API Contract & Privacy (`IT1-01`):** Updated `Qpage/api_views.py` so `POST /api/orders/` accepts both `snake_case` (`recipient_name`, `delivery_date`, `delivery_address`, `calligraphy_note`, `total_amount`, `payment_method`) and legacy `camelCase` keys, validates `total_amount` as non-negative `Decimal`, and scopes `GET /api/orders/` to return `[]` for unauthenticated callers instead of exposing other users' orders. Added 4 automated API tests in `Qpage/tests.py` (`python manage.py test Qpage` — 4 passed).
- **Drawer Quantity Decrement (`IT1-02`):** Updated `frontend/src/components/CartDrawer.tsx` so the decrement (`−` / trash) button calls `updateQuantity(item.id, -1)` instead of `removeFromCart(item.id)`.
- **Cart Hydration Render Loop Guard (`IT1-03`):** Refactored `frontend/src/context/CartContext.tsx` to hydrate `localStorage` cart state via `useSyncExternalStore`, resolving the React 19 `react-hooks/set-state-in-effect` ESLint error.
- **Category Query Param Sync (`IT1-04`):** Refactored `frontend/src/app/categories/page.tsx` to key `CategoriesCatalog` by `searchParams`, resolving the `react-hooks/set-state-in-effect` ESLint error.

### Pending Approval (High-Risk)
- `IT1-05` (Multi-screen lint & `any` type cleanup across 10+ files)
- `IT1-06` (End-to-end session cookie & authentication flow refactor)
- `IT1-07` (Full `DESIGN.md` token, WCAG 2.2 AA, reduced-motion, and `unslop-ui` copy refactor)
- `IT1-08` (Hero customization persistence, live Concierge inventory matching, newsletter & password reset endpoints)
