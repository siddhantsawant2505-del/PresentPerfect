# Iteration 1: System Audit & Refactoring Plan

**Date:** 2026-12-03  
**User Request:** *"Check the changes and then refactor what else needs to be changed to improve the system"*  
**Baseline References:** [`docs/PRD.md`](./PRD.md), [`DESIGN.md`](../DESIGN.md), [`docs/BUILD_PLAN.md`](./BUILD_PLAN.md)

---

## 1. Itemized Findings & Classification

| ID | Feedback / Audit Finding (One Line) | Classification | Affected Targets (`Code`, `PRD`, `DESIGN`) | Planned Change | Risk |
|---|---|---|---|---|---|
| **IT1-01** | `POST /api/orders/` drops checkout recipient, address, calligraphy note, and total because client sends `snake_case` while server reads `camelCase`, and `GET /api/orders/` exposes recent orders to unauthenticated users. | `bug` | `Qpage/api_views.py`, `Qpage/tests.py`, `docs/PRD.md` §5.2 & §7 | Accept both `snake_case` and `camelCase` keys in `api_orders`, validate numeric `total_amount`, return `[]` for unauthenticated `GET /api/orders/`, and add API unit tests. | `low` |
| **IT1-02** | `CartDrawer` decrement button deletes the entire line item instead of decrementing quantity by 1. | `bug` | `frontend/src/components/CartDrawer.tsx`, `docs/PRD.md` §7.3, `DESIGN.md` §7 | Change the decrement button handler from `removeFromCart(item.id)` to `updateQuantity(item.id, -1)`. | `low` |
| **IT1-03** | `CartContext` triggers React 19 `react-hooks/set-state-in-effect` ESLint errors when hydrating from `localStorage`. | `bug` | `frontend/src/context/CartContext.tsx` | Replace effect-based `setCart` hydration with `useSyncExternalStore` backed by `localStorage` + custom change events (preserving SSR safety and `presentPerfectCart` / `cart` keys). | `low` |
| **IT1-04** | `/categories` triggers `react-hooks/set-state-in-effect` ESLint errors when synchronizing `searchParams` into local state. | `bug` | `frontend/src/app/categories/page.tsx` | Key `CategoriesContent` by `searchParams.toString()` so URL query changes reset initial filter state without a synchronous `useEffect` `setState`. | `low` |
| **IT1-05** | Remaining ESLint errors (`set-state-in-effect`, `no-explicit-any`, `no-unescaped-entities`) and unused imports span 10+ files across multiple screens (`page.tsx`, `Navbar.tsx`, `Hero.tsx`, `Concierge.tsx`, `Catalog.tsx`, `checkout/page.tsx`, `orders/page.tsx`, `login/page.tsx`, `register/page.tsx`, `api.ts`). | `bug` | 10+ frontend files across all routes | Replace `any` with typed interfaces, fix `page.tsx`/`Navbar.tsx` effect `setState` patterns, escape entities, and remove unused imports. *(Touches >3 files across screens -> high risk)* | `high` |
| **IT1-06** | Authentication and session cookies are disconnected (`api.ts` omits `credentials: 'include'`, `/login` and `/register` falsify `isLoggedIn` on errors, `Navbar` never calls `/api/auth/logout/`). | `bug` | `api.ts`, new `AuthContext.tsx`, `Navbar.tsx`, `login/page.tsx`, `register/page.tsx`, `orders/page.tsx`, `docs/PRD.md` §4.8 & §5.2 | Add `AuthContext` wired to `/api/auth/me/`, pass `credentials: 'include'`, surface real `400`/`401` errors, and wire sign-out to `/api/auth/logout/`. *(Touches >3 files across screens + auth flow)* | `high` |
| **IT1-07** | Current frontend components hardcode pre-plan hex colors (`#FAF8FD`, `#1E142B`, `#8C7F9D` failing WCAG AA), lack `prefers-reduced-motion`, skip-links, `scroll-margin-top`, and contain unverified/slop copy claims flagged in `DESIGN.md` §9 & §10. | `visual` / `copy` / `usability friction` | `globals.css`, `layout.tsx`, and all screen components; `DESIGN.md` §3, §8, §9, §10 | Refactor all screens to `DESIGN.md` tokens (`#6E6180` muted, `#8A6228` gold text, motion tokens, `prefers-reduced-motion`, skip link, `unslop-ui` copy cleanup) or execute `docs/BUILD_PLAN.md` Phases 4–8. *(Touches >3 files across all screens)* | `high` |
| **IT1-08** | Hero Box Composer customization (`ribbonColor`, `boxStyle`) is visual-only, Concierge filters `FALLBACK_GIFTS` instead of live inventory, and Newsletter/Password Reset lack backend endpoints. | `new requirement` | `types/index.ts`, `CartContext.tsx`, `Hero.tsx`, `CartDrawer.tsx`, `cart/page.tsx`, `checkout/page.tsx`, `Concierge.tsx`, `Qpage/` | Persist packaging options into `CartItem` & `Order.cart`, wire Concierge to live data, and add newsletter/reset endpoints. *(Data model + >3 files + new features)* | `high` |

---

## 2. Execution Scope for Iteration 1
- **Applied immediately (`low` risk):** `IT1-01`, `IT1-02`, `IT1-03`, `IT1-04`.
- **Gated for user approval (`high` risk):** `IT1-05`, `IT1-06`, `IT1-07`, `IT1-08` (also noting `docs/BUILD_PLAN.md` remains at `Status: DRAFT` awaiting user approval to begin the full Phase 4–8 rebuild).
