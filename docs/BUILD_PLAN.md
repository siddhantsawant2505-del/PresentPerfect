Status: DRAFT

# PresentPerfect — Build Plan

**Source Inputs:** [`docs/PRD.md`](./PRD.md), [`docs/design.md`](./design.md), [`DESIGN.md`](../DESIGN.md), [`docs/wireframes/`](./wireframes/README.md)

---

## 1. Stack Choice & Rationale

- **Frontend (`frontend/`):** Next.js `16.4.3` (App Router), React `19.3.0`, TypeScript `^5`, Tailwind CSS `^4`, `lucide-react`, plus `shadcn` base UI primitives (`components.json` initialized in `frontend/`).
  - *Rationale:* Specified in `docs/PRD.md` and already configured in `frontend/package.json`; supports App Router pages, client-side `CartProvider` context, URL search-parameter category routing, and token-driven Tailwind CSS v4 styling.
- **Backend (`PresentPerfect/`, `Qpage/`):** Python Django `5.1` (`5.1.1`), Django REST Framework, `django-cors-headers`, SQLite (`db.sqlite3`).
  - *Rationale:* Already houses the seeded 25-gift `Item` table, `Order` persistence, session authentication (`User`), and Django Admin (`/admin/`). Rebuilding the backend API contract layer in place fixes existing payload/session defects while preserving database continuity.

---

## 2. Target Folder Structure

```text
PresentPerfect/
├── DESIGN.md                              # Unified design plan & token source of truth
├── db.sqlite3                             # Seeded SQLite database (25 gifts)
├── PresentPerfect/                        # Django project configuration & CORS/session settings
├── Qpage/                                 # Django models, serializers, REST API views & tests
├── docs/
│   ├── PRD.md                             # Read-only product requirements
│   ├── design.md                          # Read-only technical design baseline
│   ├── DECISIONS.md                       # Architectural & workflow decision log
│   ├── BUILD_PLAN.md                      # This build plan & milestone tracker
│   ├── COMPONENTS.md                      # Phase 5 component sourcing manifest (to be generated)
│   ├── MOTION.md                          # Phase 6 motion verification log (to be generated)
│   ├── POLISH_PLAN.md                     # Phase 7 polish & accessibility audit log (to be generated)
│   ├── TESTING_GUIDE.md                   # Phase 8 verification checklist (to be generated)
│   └── wireframes/                        # Monochrome structural wireframes per screen
└── frontend/
    ├── components.json                    # shadcn configuration (initialized in Phase 4)
    └── src/
        ├── app/
        │   ├── globals.css                # DESIGN.md Section 3 CSS tokens & motion rules
        │   ├── layout.tsx                 # Root layout, fonts, skip link, CartProvider, Drawer & Toasts
        │   ├── page.tsx                   # Boutique Landing (/)
        │   ├── categories/page.tsx        # Category & Occasion Directory (/categories)
        │   ├── cart/page.tsx              # Presentation Box Summary (/cart)
        │   ├── checkout/page.tsx          # Consignment Dispatch & Checkout (/checkout)
        │   ├── orders/page.tsx            # Consignment Records (/orders)
        │   ├── login/page.tsx             # Patron Sign In (/login)
        │   └── register/page.tsx          # Patron Registration (/register)
        ├── components/
        │   ├── ui/                        # shadcn base primitives + Phase 5 sourced components
        │   ├── Navbar.tsx                 # Sticky header, search, Curated Ateliers popover, auth & cart trigger
        │   ├── Hero.tsx                   # Asymmetric split hero & Bespoke Box Composer
        │   ├── Concierge.tsx              # 3-step Atelier Concierge Matcher
        │   ├── Catalog.tsx                # Dual-tier filter rails, product grid, skeletons & empty state
        │   ├── CartDrawer.tsx             # Accessible slide-over Presentation Box sheet
        │   ├── ToastContainer.tsx         # Live-region floating toast stack
        │   ├── Pillars.tsx                # 4 Editorial Value Pillars
        │   ├── Newsletter.tsx             # Atelier Circle subscription band
        │   └── Footer.tsx                 # Editorial footer & quick links
        ├── context/
        │   ├── CartContext.tsx            # Persistent cart, drawer & toast state
        │   └── AuthContext.tsx            # Session-verified patron auth state (/api/auth/me/)
        ├── lib/
        │   └── api.ts                     # Credentialed REST client + FALLBACK_GIFTS
        └── types/
            └── index.ts                   # Gift, CartItem, Order, User interfaces
```

---

## 3. Ordered Milestones

### Milestone 1: Design Token Foundation, `shadcn` Setup & API/Auth Stabilization
- **Goal:** Establish `DESIGN.md` Section 3 tokens in `globals.css`, initialize `shadcn`, fix backend/frontend API & session contracts, and create `AuthContext` + rebuilt `CartContext`.
- **Mapped PRD Features:** Global state persistence, Patron Authentication (`/api/auth/*`), Order API contract (`/api/orders/`), Catalog API (`/api/gifts/`).
- **Target Files:**
  - `Qpage/api_views.py`, `Qpage/serializers.py`, `Qpage/tests.py`
  - `frontend/components.json`, `frontend/src/app/globals.css`, `frontend/src/app/layout.tsx`
  - `frontend/src/types/index.ts`, `frontend/src/lib/api.ts`, `frontend/src/context/CartContext.tsx`, `frontend/src/context/AuthContext.tsx`
- **Component Needs:** Base primitives (`button`, `input`, `textarea`, `label`, `badge`, `card`, `alert`, `skeleton`).
- **Acceptance Checks:**
  - [ ] `shadcn` initialized cleanly in `frontend/` and all `DESIGN.md` Section 3 color, typography, spacing, radius, shadow, and motion tokens mapped to CSS custom properties in `globals.css`.
  - [ ] `POST /api/orders/` accepts `snake_case` payload fields reliably and validates cart contents; `GET /api/orders/` no longer leaks other users' orders when unauthenticated.
  - [ ] `api.ts` sends `credentials: 'include'` and surfaces HTTP error messages instead of silently succeeding on `4xx/5xx`.
  - [ ] `AuthContext` hydrates live state from `GET /api/auth/me/` and calls `POST /api/auth/logout/` on sign-out.
  - [ ] `CartContext` supports `addToCart` (with optional `ribbonColor` / `boxStyle`), `updateQuantity`, `removeFromCart`, `clearCart`, and `toasts`.
  - [ ] `npm run lint`, `npx tsc --noEmit`, `npm run build`, and `python manage.py test` pass.

### Milestone 2: Global Shell, Navigation, Slide-Over Drawer & Toast System
- **Goal:** Rebuild the global boutique shell (`Navbar`, `CartDrawer`, `ToastContainer`, `Footer`) with skip-link navigation, WCAG 2.2 AA contrast, focus management, and structural slots for Phase 5 components.
- **Mapped PRD Features:** FR-4.1 (Boutique Navigation & Global Search), FR-4.5 (Slide-Out `CartDrawer` & Toast Feedback), FR-4.9 (Footer).
- **Target Files:**
  - `frontend/src/app/layout.tsx`
  - `frontend/src/components/Navbar.tsx`, `frontend/src/components/CartDrawer.tsx`, `frontend/src/components/ToastContainer.tsx`, `frontend/src/components/Footer.tsx`
- **Component Needs:** Sticky Navigation Header, Origin-Aware Popover Menu, Slide-Over Consignment Drawer (`Sheet`), Quantity Stepper Pill, Floating Confirmation Toast.
- **Acceptance Checks:**
  - [ ] Skip-to-main-content link works via keyboard `Tab`; `<header>`, `<nav>`, `<main>`, `<footer>` landmarks are semantic.
  - [ ] `Curated Ateliers` popover opens/closes on click, `Escape`, and outside click with `aria-expanded`.
  - [ ] Global search input has an accessible `<label>` and routes/filters queries cleanly.
  - [ ] `CartDrawer` decrement (`−`) button calls `updateQuantity(item.id, -1)` (never removing all quantity > 1), traps focus, closes on `Escape`, and renders empty/storage-warning states.
  - [ ] `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass.

### Milestone 3: Editorial Landing (`/`), Concierge Matcher & Category Directory (`/categories`)
- **Goal:** Rebuild the Boutique Landing page (`/`) and `/categories` route matching `docs/wireframes/home.md` and `docs/wireframes/categories.md` with live API filtering, loading skeletons, fallback banner, and empty states.
- **Mapped PRD Features:** FR-4.2 (Editorial Split Hero & Bespoke Box Composer), FR-4.3 (Interactive Atelier Concierge), FR-4.4 (Curated Catalog & Multi-Tier Filtering), FR-4.9 (Value Pillars & Newsletter).
- **Target Files:**
  - `frontend/src/app/page.tsx`, `frontend/src/app/categories/page.tsx`
  - `frontend/src/components/Hero.tsx`, `frontend/src/components/Concierge.tsx`, `frontend/src/components/Catalog.tsx`, `frontend/src/components/Pillars.tsx`, `frontend/src/components/Newsletter.tsx`
- **Component Needs:** Split Showcase Composer, Tactile Multi-Step Selector, Dual-Tier Filter Rail, Editorial Product Card, Inline Alert Banner, Skeleton Grid.
- **Acceptance Checks:**
  - [ ] Hero Box Composer switches categories, ribbon hues, and box finishes, and persists ribbon/finish metadata when adding to the Gift Box.
  - [ ] Concierge Matcher derives recommendations from live fetched gifts (with `FALLBACK_GIFTS` resilience), syncs filters to `#catalogSection`, and avoids unverified `%` claims.
  - [ ] Catalog displays loading skeletons during fetches, fallback info banner if live API is unreachable, and `Reset All Filters` empty state when zero items match.
  - [ ] `/categories` honors `?category=` and `?occasion=` URL parameters and keeps URL state synchronized.
  - [ ] `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass.

### Milestone 4: Presentation Box Summary (`/cart`), Checkout (`/checkout`), Orders (`/orders`) & Auth (`/login`, `/register`)
- **Goal:** Rebuild all transactional and patron account flows with strict validation, accessible form errors, loading/empty/error states, and end-to-end order archival.
- **Mapped PRD Features:** FR-4.5 (`/cart`), FR-4.6 (`/checkout`), FR-4.7 (`/orders`), FR-4.8 (`/login`, `/register`).
- **Target Files:**
  - `frontend/src/app/cart/page.tsx`, `frontend/src/app/checkout/page.tsx`, `frontend/src/app/orders/page.tsx`, `frontend/src/app/login/page.tsx`, `frontend/src/app/register/page.tsx`
- **Component Needs:** Quantity Stepper Pill, Stepped Consignment Form, Inline Alert Banner, Consignment Record Card.
- **Acceptance Checks:**
  - [ ] `/cart` shows itemized subtotal, complimentary packaging/calligraphy, `$9.99` courier fee (when non-empty), and empty-state recovery CTA.
  - [ ] `/checkout` enforces required recipient, date, and address fields with accessible inline error messages (`aria-invalid`, `role="alert"`), submits `POST /api/orders/`, updates `localStorage.orders`, clears cart, and redirects to `/orders`.
  - [ ] `/orders` displays loading skeletons, server orders (when authenticated) + local device consignments, empty state, and `Clear Local Archive`.
  - [ ] `/login` and `/register` display real API validation errors (`400`/`401`), never falsify `isLoggedIn` on failure, and support password paste/autofill.
  - [ ] `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass.

---

## 4. Component Sourcing Plan (Phase 5)

During Phase 5, for each pattern in `DESIGN.md` Section 7, we will search both `21st.dev` (via `21st-cli-use` if authenticated) and `Watermelon UI` (via connected MCP or `https://registry.watermelon.sh/r/registry.json`), compare at least two candidates, and fall back to `shadcn` primitives where needed:

| Component Need (`DESIGN.md` §7) | Candidate Sourcing Strategy |
|---|---|
| Base Primitives (`Button`, `Input`, `Textarea`, `Label`, `Badge`, `Card`, `Alert`, `Skeleton`) | `shadcn` CLI base primitives styled with `DESIGN.md` §3 tokens |
| Sticky Navigation Header & Popover | `21st.dev` / `Watermelon UI` navbar/header patterns + `shadcn` `Popover` |
| Split Showcase Composer (Hero) | `21st.dev` / `Watermelon UI` split hero showcase adapted to 2D Box Composer |
| Tactile Multi-Step Selector (Concierge) | `21st.dev` / `Watermelon UI` interactive filter/selector card + `shadcn` toggle buttons |
| Editorial Product Card & Dual Filter Rail | `21st.dev` / `Watermelon UI` e-commerce product card + pill tabs |
| Slide-Over Consignment Drawer | `shadcn` `Sheet` / `Dialog` with focus trap + `DESIGN.md` §8 drawer motion |
| Floating Confirmation Toast | `shadcn` / `Watermelon UI` toast or custom accessible `aria-live` stack |
| Stepped Consignment Form & Order Cards | `shadcn` `Card`, `Input`, `Label`, `Alert` + `Watermelon UI` checkout/order layout blocks |

All sourced components will be stripped of demo copy, unused variants, and non-approved animations, wired to real PresentPerfect data, reviewed with `shadcn-component-review`, and documented in `docs/COMPONENTS.md`.

---

## 5. Motion Plan (Summary of `DESIGN.md` Section 8)

- **Tokens Only:** All motion reads from CSS variables generated in Milestone 1 (`--duration-icon-press: 120ms`, `--duration-press: 140ms`, `--duration-morph: 160ms`, `--duration-popover: 180ms`, `--duration-drawer: 320ms`, `--duration-spinner-loop: 1000ms`, `--ease-out`, `--ease-in-out`, `--ease-drawer`, `--ease-linear-progress`).
- **GPU Properties Only:** Animate `transform` and `opacity` (plus `filter: blur(2px)` crossfade on Hero image switch); never animate `width`, `height`, `margin`, `padding`, `top`, or `left`.
- **Pointer & Reduced Motion Gating:** Hover image scale (`1.04`) gated behind `@media (hover: hover) and (pointer: fine)`; `@media (prefers-reduced-motion: reduce)` removes translation/scale/zoom motion while preserving short opacity/color transitions (`<= 180ms`).
- **No Unapproved Motion:** Imported component animations not listed in `DESIGN.md` Section 8 are stripped in Phase 5 and replaced/verified in Phase 6 (`docs/MOTION.md`).

---

## 6. Risks & Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `21st.dev` CLI requires authentication or is offline | Blocks 21st.dev sourcing in Phase 5 | Follow Phase 5 rule: skip `21st.dev`, source from `Watermelon UI` registry and `shadcn` base primitives, and log in `docs/COMPONENTS.md`. |
| CORS / cookie mismatch between `localhost:3000` and `127.0.0.1:8000` | Session cookies dropped on cross-origin requests | Configure `API_BASE_URL` consistently (`http://localhost:8000` vs `http://127.0.0.1:8000`), enable `credentials: 'include'`, and verify `SESSION_COOKIE_SAMESITE='Lax'` in `PresentPerfect/settings.py`. |
| Existing hardcoded hex colors or inline Tailwind arbitrary colors re-entering UI | Token drift from `DESIGN.md` | Map all colors, typography, radii, shadows, and durations into `@theme` / `:root` CSS variables in `globals.css` and audit diffs. |
| `localStorage` unavailable in private browsing or SSR hydration | Hydration mismatch or runtime crash | Guard `localStorage` reads in `useEffect` and catch exceptions with non-blocking session-only fallback warning. |

---

## 7. Testing Plan

- **Static & Build Checks (Every Milestone):**
  - `npx tsc --noEmit` (TypeScript strict check)
  - `npm run lint` (ESLint)
  - `npm run build` (Next.js production build)
  - `python manage.py test` (Django API & model tests covering `/api/gifts/`, `/api/auth/*`, and `/api/orders/` snake_case + privacy scoping)
- **Live Browser & Accessibility Verification (Phases 6–8):**
  - Full screen screenshots across desktop and mobile viewports.
  - Interactive walkthrough of every PRD flow (Hero composer, Concierge match, catalog filters/search, CartDrawer increment/decrement, `/cart`, `/checkout`, `/orders`, `/login`, `/register`, `prefers-reduced-motion`).
  - Live-DOM accessibility audit (`accessibility-scan` / WCAG 2.2 AA check) and `docs/TESTING_GUIDE.md` verification checklist.
