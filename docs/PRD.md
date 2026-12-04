# Product Requirements Document (PRD): PresentPerfect

**Document Status:** Baseline (Reflects Current Implementation & Architecture)  
**Version:** 1.0  
**Last Updated:** December 3, 2026  
**Primary References:** [`README.md`](../README.md), [`DESIGN.md`](../DESIGN.md)

---

## 1. Executive Summary & Vision

**PresentPerfect** (*"The Fine Art of Gifting — Artisan Gifting Atelier"*) is an editorial, high-touch luxury gifting e-commerce platform designed to elevate gift discovery, curation, and delivery into a refined boutique ritual. Rather than functioning as a generic online storefront, PresentPerfect pairs bespoke storytelling and tactile UI interactions with a decoupled full-stack web architecture.

### 1.1 Product Goals
1. **Emotional Elevation:** Deliver a calm, museum-like luxury shopping experience grounded in the *Lavender & Amethyst Silk* design system (`DESIGN.md` v1.0.0) rather than generic e-commerce templates.
2. **Effortless Discovery:** Enable patrons to locate an appropriate gift by category, celebratory occasion, recipient context, or keyword search within a few clicks.
3. **Bespoke Presentation & Dispatch:** Allow users to compose a presentation box, attach a complimentary handwritten calligraphy sentiment, schedule a celebration arrival date, and track consignment records.
4. **Resilient Decoupled Architecture:** Pair a reactive Next.js App Router storefront with a Django REST Framework (DRF) API backend while maintaining graceful client-side fallbacks when the API server is unavailable or starting up.

---

## 2. System Architecture & Technology Stack

PresentPerfect uses a decoupled client-server architecture with a legacy Django server-rendered template layer retained as a fallback.

| Layer | Technology | Location | Notes |
|---|---|---|---|
| **Client (Frontend)** | Next.js `16.4.3`, React `19.3.0`, TypeScript `^5`, Tailwind CSS `^4`, `lucide-react` `^1.61.0` | `frontend/` | App Router (`src/app/`), runs on port `3000` |
| **Server (Backend)** | Python Django `5.1` (`5.1.1`), Django REST Framework, `django-cors-headers` | `PresentPerfect/`, `Qpage/` | REST API & legacy template routes, runs on port `8000` |
| **Database** | SQLite (`db.sqlite3`) | `db.sqlite3` | Seeded with 25 curated gift items across 5 categories |
| **Design System** | *Lavender & Amethyst Silk* (`v1.0.0`) | `DESIGN.md`, `frontend/src/app/globals.css` | Playfair Display + Plus Jakarta Sans, Emil Kowalski motion physics |

### 2.1 Frontend Directory Structure
- **Pages (`frontend/src/app/`):**
  - `/` (`page.tsx`): Main boutique landing experience (Navbar, Hero Box Composer, Concierge Matcher, Filterable Catalog, Value Pillars, Newsletter, Footer).
  - `/categories` (`categories/page.tsx`): Deep-linkable catalog filtered via `?category=` and `?occasion=` query parameters.
  - `/cart` (`cart/page.tsx`): Full-page Presentation Box review with quantity controls and itemized shipping/packaging summary.
  - `/checkout` (`checkout/page.tsx`): 3-step consignment dispatch form (Recipient & Courier Transit, Calligraphy Sentiment, Payment Method).
  - `/orders` (`orders/page.tsx`): Patron consignment history and order status archive.
  - `/login` (`login/page.tsx`): Patron portal sign-in.
  - `/register` (`register/page.tsx`): Patron membership registration.
- **State & API Layer (`frontend/src/`):**
  - `context/CartContext.tsx`: Global cart state (`presentPerfectCart` / legacy `cart` in `localStorage`), slide-out drawer toggle, and toast notification queue.
  - `lib/api.ts`: REST client targeting `NEXT_PUBLIC_API_URL` (default `http://127.0.0.1:8000`) with a 25-item `FALLBACK_GIFTS` catalog.
  - `types/index.ts`: Shared TypeScript interfaces (`Gift`, `CartItem`, `Order`, `User`).

### 2.2 Backend Directory Structure
- `PresentPerfect/settings.py`: Configures `corsheaders`, `rest_framework`, `Qpage`, SQLite, CORS (`http://localhost:3000`, `http://127.0.0.1:3000`), and static assets.
- `Qpage/models.py`: Relational models (`Item`, `Order`, `Cart`, `CartUser`, `Userlog`, `Adminlog`, plus `django.contrib.auth.models.User`).
- `Qpage/serializers.py`: DRF serializers (`UserSerializer`, `ItemSerializer`, `OrderSerializer`).
- `Qpage/api_views.py`: JSON REST endpoints for catalog, auth, and orders.
- `Qpage/views.py` & `templates/`: Legacy Django HTML template views and fallback endpoints.
- `Qpage/admin.py`: Django Admin registration for `Cart`, `Item`, and `Order` (with custom `OrderAdmin` list display, filters, and search).

---

## 3. Target Personas & Core User Flows

### 3.1 Personas
1. **Guest Gifting Patron:** Visits the boutique to discover a milestone gift quickly, customizes a presentation box, completes checkout without mandatory account creation, and reviews recent orders.
2. **Registered Atelier Patron:** Creates an account (`/register`) or signs in (`/login`) to associate consignments with their Django user account and view personal order history (`/orders`).
3. **Atelier Administrator:** Uses Django Admin (`/admin/`) to manage curated `Item` records and monitor `Order` payment statuses and fulfillment details.

### 3.2 Primary User Journeys
- **Discovery -> Quick Add:** Browse `/` -> filter by Category or Occasion (or search in Navbar) -> click `Add to Box` -> toast confirmation + updated Gift Box badge -> inspect `CartDrawer`.
- **Guided Concierge Match:** Scroll to `#atelierMatcher` -> select Intended Recipient, Celebratory Milestone, and Preferred Aesthetic Mood -> either add the live recommended item directly or apply the match to filter `#catalogSection`.
- **Checkout & Dispatch:** Open `CartDrawer` or `/cart` -> proceed to `/checkout` -> enter Recipient Name, Celebration Arrival Date, Delivery Address, optional Calligraphy Note, and Payment Method -> submit order -> redirect to `/orders`.

---

## 4. Functional Requirements (Implemented System)

### 4.1 Boutique Navigation & Global Search (`Navbar.tsx`)
- **Announcement Banner:** Displays the *Maison Standard* notice highlighting complimentary lavender silk packaging, hand-creased tissue, and wax-sealed calligraphy sentiment.
- **Sticky Glassmorphic Header:** Translucent frosted header (`backdrop-blur`) featuring:
  - Brand mark (`PresentPerfect — Artisan Gifting Atelier`) linking to `/`.
  - Navigation links: `Collection` (`/`), `Curated Ateliers` (origin-aware popover linking to `/categories?category=<slug>` for all 5 categories and `/categories`), `Concierge Matcher` (`#atelierMatcher`), and `Order Status` (`/orders`).
  - Live Search Bar (`lg:` viewports) passing search queries to the catalog filter (`GET /api/gifts/?search=...`).
  - Auth control: `Sign In` CTA (`/login`) when signed out, or `Atelier Patron` badge with sign-out action when `localStorage.isLoggedIn === 'true'`.
  - `Gift Box` trigger displaying live `cartCount` and opening `CartDrawer`.

### 4.2 Editorial Split Hero & Bespoke Box Composer (`Hero.tsx`)
- **Editorial Left Column:**
  - Atelier hallmark pill (*"Bespoke Gifting Atelier · Handcrafted Across 40+ European Studios"*).
  - Display headline (*"The Art of Giving, Curated for Legacy."*) and brand narrative.
  - Dual CTAs: `Explore Boutique Vault` (`#catalogSection`) and `Interactive Concierge` (`#atelierMatcher`).
  - Instant Celebration occasion pills (`Anniversary`, `Birthday Milestone`, `Grand Wedding`, `Winter Holidays`, `Graduation`) that update the catalog occasion filter on click.
- **Live Atelier Showcase (Right Column):**
  - Category segmented tabs (`Luxury`, `Handmade`, `Chocolate`, `Custom` -> `personalized`) switching the featured item with a blur-morph image transition.
  - Visual Silk Ribbon Hue selector (`Amethyst Silk`, `Imperial Champagne`, `Petal Rose Silk`) updating an overlaid ribbon graphic on the preview image, plus a Presentation Finish toggle (`Lavender Silk`, `Walnut Atelier`).
  - Live item metadata (tag badge, name, description, formatted price, *"In Stock · Ready to Ship"* status) and `Curate This Set` button with animated `Curated into Your Box` confirmation.

### 4.3 Interactive Atelier Concierge (`Concierge.tsx`)
- **3-Step Tactile Selector:**
  1. **Intended Recipient:** `Spouse & Partner`, `Parents & Family`, `Cherished Friend`, `Mentor & Peer`.
  2. **Celebratory Milestone:** `Anniversary`, `Birthday`, `Wedding`, `Holidays`, `Graduation`.
  3. **Preferred Aesthetic Mood:** `Haute Luxury & Heirlooms` (`luxury`), `Artisanal Studio Crafts` (`handmade`), `Belgian Confectionery` (`chocolate`), `Engraved Keepsakes` (`personalized`), `Mulberry Silk & Accents` (`fashion`), `Any Masterpiece` (`all`).
- **Live Recommendation Card:** Dynamically resolves a matching gift from `FALLBACK_GIFTS` based on selected category and occasion, displaying tag, price, description, and a `Curate This Match Now` quick-add button.
- **Catalog Sync:** `Filter Full Catalog by this Match` applies the selected `occasion` and `category` to the main catalog and smoothly scrolls to `#catalogSection`.

### 4.4 Curated Catalog & Multi-Tier Filtering (`Catalog.tsx`, `app/categories/page.tsx`)
- **Primary Category Filter Bar:** `All Treasures` (`all`), `Haute Luxury` (`luxury`), `Artisanal Crafts` (`handmade`), `Fine Chocolates` (`chocolate`), `Engraved Keepsakes` (`personalized`), `Silk & Accessories` (`fashion`).
- **Secondary Occasion Filter Rail:** `All Occasions` (`all`), `Anniversary`, `Birthday`, `Wedding`, `Holidays`, `Graduation`.
- **Product Card Specification:**
  - 4:5 portrait image with hover zoom (`scale-104`), top-left origin tag (`gift.tag`), and top-right occasion badge (`gift.occasion`).
  - Category label, star rating (`★ {rating}`), serif title, 2-line clamped description, formatted price, and `Add to Box` button transitioning temporarily to `Curated`.
- **Empty State:** Displays a *"No Matching Treasures"* card with a `Reset All Filters` button resetting both category and occasion to `all`.
- **Dedicated Category Route (`/categories`):** Reads `?category=` and `?occasion=` URL parameters and renders the full `Catalog` experience.
- **Seeded Catalog Inventory:** 25 curated items (5 per category, spanning `$25`–`$250`) backed by SQLite `Item` records and mirrored in `FALLBACK_GIFTS`.

### 4.5 Presentation Box State, Cart Drawer & Cart Page (`CartContext.tsx`, `CartDrawer.tsx`, `app/cart/page.tsx`)
- **Client-Side Persistence:** Cart items are hydrated on mount and persisted to `localStorage` (`presentPerfectCart` and legacy `cart`).
- **Toast Notifications (`ToastContainer.tsx`):** Adding an item triggers an accessible (`aria-live="polite"`) floating toast (*`✨ "<name>" placed into your gift box`*) that auto-dismisses after 3.2 seconds.
- **Slide-Out `CartDrawer`:**
  - Dismissible via backdrop click, close button, or `Escape` key.
  - Displays unique item count, item thumbnails, category, price, quantity controls, complimentary Maison Packaging notice, Box Subtotal, and `Review Calligraphy & Delivery` link to `/cart`.
- **Full Cart Page (`/cart`):**
  - Line-item list with `−` / `+` quantity buttons (`updateQuantity`), line totals, and delete action (`removeFromCart`).
  - Order Summary panel detailing:
    - Treasures Subtotal
    - Maison Silk Presentation: `Complimentary ($0.00)`
    - Handwritten Wax-Sealed Note: `Complimentary ($0.00)`
    - Expedited Climate Courier: `$9.99` (when cart is non-empty; `$0.00` when empty)
    - Grand Total (`subtotal + 9.99`)
  - `Proceed to Calligraphy & Delivery` link to `/checkout` (disabled when empty).

### 4.6 Checkout & Consignment Dispatch (`app/checkout/page.tsx`)
- **Form Sections:**
  1. **Recipient & Courier Transit:** Required fields for `Recipient Full Name`, `Celebration Arrival Date` (`type="date"`), and `Full Delivery Address & Residence`.
  2. **Calligraphy Card Sentiment:** Optional multi-line note (`calligraphyNote`) for transcription on 300gsm French cotton rag paper with gold wax seal.
  3. **Payment Method:** Tactile selector supporting `Credit Card / Apple Pay`, `PayPal Checkout`, and `Direct Bank Wire`.
- **Order Submission Flow:**
  - Validates cart is non-empty.
  - Calls `POST /api/orders/`.
  - Appends a local consignment summary to `localStorage.orders` (both on API success and in the error fallback) with status `"Preparing Signature Lavender Packaging"`.
  - Clears the cart, displays a confirmation toast, and navigates to `/orders`.

### 4.7 Consignment Records / Order History (`app/orders/page.tsx`)
- Fetches `GET /api/orders/` on load; falls back to `localStorage.orders` if the API returns empty or fails.
- Renders each consignment card with Consignment ID (`#1000 + idx`), Recipient Name, Status pill, grid of curated keepsakes (`name`, `quantity`, line total), packaging indicator (`Maison Lavender Silk & Gold Wax Seal`), and Consignment Total.
- Provides a `Clear Local Archive` action to wipe `localStorage.orders` after user confirmation.

### 4.8 Patron Authentication (`app/login/page.tsx`, `app/register/page.tsx`)
- **Sign In (`/login`):** Submits username/email and password to `POST /api/auth/login/`, stores `isLoggedIn = 'true'` in `localStorage`, shows welcome toast, and redirects to `/`.
- **Register (`/register`):** Submits username, email, and password to `POST /api/auth/register/`, creates a Django `User` and session, sets `isLoggedIn = 'true'`, shows welcome toast, and redirects to `/`.

### 4.9 Value Pillars, Atelier Circle Newsletter & Footer (`Pillars.tsx`, `Newsletter.tsx`, `Footer.tsx`)
- **4 Value Pillars:** Lavender Silk Presentation, Hand-Penned Sentiment, Climate-Guaranteed Courier, and Ethical Master Ateliers.
- **Atelier Circle Newsletter:** Email subscription form displaying a confirmation toast and temporary `Invited` state.
- **Editorial Footer:** Brand narrative, European Concierge Desk locations (Paris, London, Milan), and navigation links across Signature Vaults, Celebrations, and Maison Services.

---

## 5. Data Model & API Specification

### 5.1 Core Database Models (`Qpage/models.py`)
- **`Item`**:
  - `id` (Auto BigInt PK)
  - `name` (`CharField(255)`)
  - `description` (`TextField`)
  - `price` (`DecimalField(10, 2)`)
  - `image` (`CharField(500)`)
  - `category` (`CharField(100)`, default `'luxury'`)
  - `occasion` (`CharField(100)`, default `'anniversary'`)
  - `tag` (`CharField(100)`, default `'Curated Keepsake'`)
  - `rating` (`CharField(50)`, default `'4.9 (120)'`)
- **`Order`** (ordered by `-timestamp`):
  - `id` (Auto BigInt PK)
  - `user` (nullable `ForeignKey(User, on_delete=CASCADE)`)
  - `recipient_name` (`CharField(255)`, blank)
  - `delivery_date` (`CharField(100)`, blank)
  - `delivery_address` (`TextField`, blank)
  - `calligraphy_note` (`TextField`, blank)
  - `cart` (`JSONField`, default `list`)
  - `total_amount` (`DecimalField(10, 2)`)
  - `payment_method` (`CharField(100)`, default `'Credit Card'`)
  - `payment_status` (`CharField(50)`, default `'Paid'`)
  - `timestamp` (`DateTimeField`, default `timezone.now`)
- **Auxiliary / Legacy Models:** `Cart`, `CartUser`, `Userlog`, `Adminlog` (retained from earlier template implementation).

### 5.2 REST API Endpoints (`Qpage/urls.py`, `Qpage/api_views.py`)

| Method | Endpoint | Auth / Permissions | Query / Body Parameters | Response Summary |
|---|---|---|---|---|
| `GET` | `/api/gifts/` | `AllowAny` | `?category=`, `?occasion=`, `?search=` (matches `name`, `description`, `tag`) | `{ status, count, results: Item[] }` |
| `GET` | `/api/gifts/<id>/` | `AllowAny` | Path `gift_id` | `{ status, data: Item }` or `404` |
| `POST` | `/api/auth/login/` | `AllowAny` | `{ username, password }` | `{ status, message, user }` or `400`/`401` |
| `POST` | `/api/auth/register/` | `AllowAny` | `{ username, email?, password }` | `201` `{ status, message, user }` or `400` |
| `GET` | `/api/auth/me/` | `AllowAny` | Session cookie | `{ authenticated: boolean, user: User \| null }` |
| `POST` | `/api/auth/logout/` | `AllowAny` | Session cookie | `{ status, message }` |
| `GET` | `/api/orders/` | `AllowAny` | Session cookie (returns authenticated user's orders; returns `[]` when unauthenticated) | `{ status, orders: Order[] }` |
| `POST` | `/api/orders/` | `AllowAny` | Accepts `snake_case` (`recipient_name`, `delivery_date`, `delivery_address`, `calligraphy_note`, `total_amount`, `payment_method`) and legacy `camelCase` equivalents + `cart` | `201` `{ status, message, order: Order }` or `400` |

### 5.3 Legacy Template Endpoints (`Qpage/views.py`)
Server-rendered HTML routes remain mounted at `/`, `/home.html`, `/categories.html`, `/categories1.html`, `/mycart.html`, `/myorder.html`, `/myorder/`, `/checkout/`, `/process_checkout/`, `/userlogin.html`, `/login/`, `/userregistration.html`, `/register/`, and `/add-to-cart/<product_id>/`.

---

## 6. Design & Non-Functional Requirements

### 6.1 Visual & Typography Standards (`DESIGN.md`, `globals.css`)
- **Color Palette:** Nightshade plum (`#251838` / `#1E142B`) for high-contrast typography (`14.5:1` target contrast on white), Imperial Lavender (`#794ACF` / `#6E39C4`) for primary accents, Champagne Gold (`#C89B58` / `#C29352`) for luxury tags/ratings, and Lavender Alabaster (`#F8F6FB` / `#FAF8FD`) for canvas backgrounds.
- **Typography:** `Playfair Display` for display/section/card titles; `Plus Jakarta Sans` for UI controls and body copy; `tabular-nums` (`font-variant-numeric: tabular-nums`) on all prices, ratings, and item counters.
- **Layout:** Max content width `1260px`–`1360px` (`1280px` spec in `DESIGN.md`) with responsive 1–4 column product grids and pill-shaped (`9999px`) controls.
- **Motion & Accessibility:**
  - Tactile press physics (`press-tactile`, `press-icon`), Ionic drawer curve (`drawer-enter`), origin-aware popover scaling (`popover-enter`), and blur-morph crossfades (`morph-blur`).
  - Must respect `prefers-reduced-motion` per `DESIGN.md` guidelines.
  - Image optimization disabled (`images.unoptimized: true` in `frontend/next.config.ts`) for local `/images/*.jpg` static serving.

---

## 7. Known Implementation Gaps & Technical Debt

The following discrepancies exist between the current codebase and production-ready product expectations and should be addressed in upcoming iterations:

1. **Checkout API Payload Key Mismatch (Resolved in Backend):**  
   `Qpage/api_views.py` now accepts both `snake_case` and `camelCase` keys on `POST /api/orders/` and enforces authenticated scoping on `GET /api/orders/` (returning `[]` when unauthenticated).
2. **Authentication & Session Continuity (High Priority):**  
   - `frontend/src/lib/api.ts` does not pass `credentials: 'include'` on `fetch` calls, so Django session cookies from `/api/auth/login/` and `/api/auth/register/` are not sent on subsequent `/api/orders/` or `/api/auth/me/` requests.
   - `login/page.tsx` and `register/page.tsx` set `localStorage.isLoggedIn = 'true'` even when authentication fails or returns an error status.
   - `Navbar.tsx` signs out by clearing `localStorage` without calling `POST /api/auth/logout/`.
3. **CartDrawer Decrement Action (Resolved):**  
   Updated `frontend/src/components/CartDrawer.tsx` so the decrement button calls `updateQuantity(item.id, -1)`.
4. **Hero Customizer & Concierge Feature Completeness:**  
   - Ribbon color and presentation box finish selections in `Hero.tsx` are preview-only and are not persisted to `CartItem` or `Order`.
   - `Concierge.tsx` filters against hardcoded `FALLBACK_GIFTS` rather than live API data, does not factor the selected `recipient` or a price-tier selector (referenced in `DESIGN.md`) into matching, and displays a static `"99.4% Match Score"` badge.
   - The `Newsletter.tsx` form and the `"Forgot?"` password link on `/login` are currently UI-only placeholders without backend handlers.
5. **Security, Configuration & Automated Testing:**  
   - `PresentPerfect/settings.py` has `DEBUG = True`, `CORS_ALLOW_ALL_ORIGINS = True`, and an inline development `SECRET_KEY` that must be externalized via environment variables before production deployment.
   - `Qpage/tests.py` and `test.py` currently contain no unit or integration tests; `Qpage/views.py` contains unused/broken legacy code paths (e.g., `add_to_cart`, `admin_view`, `process_checkout` referencing `created_at` instead of `timestamp`).

---

## 8. Recommended Roadmap

| Phase | Scope | Key Deliverables |
|---|---|---|
| **Phase 1: Core Stabilization** | Fix API contracts & auth flow | Align `/api/orders/` field names (accept both snake_case & camelCase or standardize on snake_case); enable `credentials: 'include'`; enforce real auth error states on `/login` & `/register`; restrict `GET /api/orders/` to authenticated users or order tokens; fix `CartDrawer` quantity decrement (`updateQuantity(item.id, -1)`). |
| **Phase 2: Bespoke Personalization** | Carry customization through checkout | Persist `ribbon_color` and `box_finish` options in `CartItem` and `Order`; wire `Concierge.tsx` to live catalog data + recipient/price-tier scoring; add backend endpoint for Atelier Circle newsletter signups. |
| **Phase 3: Production Readiness** | Testing, security & payments | Add DRF unit/API tests in `Qpage/tests.py` and Playwright/React tests in `frontend/`; externalize `SECRET_KEY`, `DEBUG`, and `ALLOWED_HOSTS`; integrate a real payment gateway (e.g., Stripe) to replace simulated `'Paid'` status; implement `prefers-reduced-motion` media query rules in `globals.css`. |
