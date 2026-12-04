# System & Technical Design Document: PresentPerfect

**Document Status:** Baseline (As-Built Architecture + Remediation Notes)  
**Version:** 1.0  
**Last Updated:** December 3, 2026  
**Related Documents:** [`PRD.md`](./PRD.md), [`DESIGN.md`](../DESIGN.md), [`README.md`](../README.md)

---

## 1. Architectural Overview

PresentPerfect implements a **decoupled client-server web architecture** designed around a high-touch luxury gifting experience:

- **Client Tier (`frontend/`):** Next.js `16.4.3` (App Router) with React `19.3.0`, TypeScript `^5`, and Tailwind CSS `^4`. Handles all user-facing UI, client-side filtering/concierge interactions, `localStorage` cart/archive persistence, and asynchronous REST calls.
- **API & Application Tier (`PresentPerfect/`, `Qpage/`):** Python Django `5.1` (`5.1.1`) with Django REST Framework (DRF) and `django-cors-headers`. Serves JSON REST endpoints (`/api/*`), Django Admin (`/admin/`), and legacy server-rendered Django template routes (`templates/`).
- **Persistence Tier (`db.sqlite3`):** SQLite database storing `Item` catalog entries, `Order` consignments, `User` accounts, and legacy models.

```mermaid
flowchart LR
    Browser["Browser Client (Port 3000)"] --> NextApp["Next.js 16 App Router (frontend/)"]
    NextApp -->|"Cart & Archive State"| LocalStorage["Browser localStorage"]
    NextApp -->|"REST JSON over HTTP"| DjangoAPI["Django 5.1 + DRF (Port 8000)"]
    NextApp -.->|"Fallback on API error"| FallbackData["FALLBACK_GIFTS (25 items)"]
    DjangoAPI --> ORM["Django ORM (Qpage/models.py)"]
    ORM --> SQLite["db.sqlite3"]
    DjangoAdmin["Django Admin (/admin/)"] --> ORM
    LegacyViews["Legacy Template Views (Qpage/views.py)"] --> ORM
```

---

## 2. Backend Design (`PresentPerfect/` & `Qpage/`)

### 2.1 Configuration & Middleware (`PresentPerfect/settings.py`)
- **Installed Apps:** `corsheaders`, `rest_framework`, `Qpage.apps.QpageConfig`, and standard Django auth/admin/session/staticfiles apps.
- **Middleware Stack:** `CorsMiddleware` is placed first, followed by `SecurityMiddleware`, `SessionMiddleware`, `CommonMiddleware`, `CsrfViewMiddleware`, `AuthenticationMiddleware`, `MessageMiddleware`, and `XFrameOptionsMiddleware`.
- **CORS & CSRF Configuration:**
  - `CORS_ALLOW_ALL_ORIGINS = True` and `CORS_ALLOW_CREDENTIALS = True`
  - `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` whitelist `http://localhost:3000` and `http://127.0.0.1:3000`.
- **Static Assets:** `STATIC_URL = 'static/'`, `STATICFILES_DIRS = [BASE_DIR / "static"]`.

### 2.2 Database Schema (`Qpage/models.py`)

```mermaid
erDiagram
    AUTH_USER {
        int id PK
        string username
        string email
        string password
        string first_name
        string last_name
    }
    ITEM {
        bigint id PK
        string name
        text description
        decimal price
        string image
        string category
        string occasion
        string tag
        string rating
    }
    ORDER {
        bigint id PK
        int user_id FK
        string recipient_name
        string delivery_date
        text delivery_address
        text calligraphy_note
        json cart
        decimal total_amount
        string payment_method
        string payment_status
        datetime timestamp
    }
    CART_USER {
        bigint id PK
        int user_id FK
        datetime created_at
        datetime updated_at
    }
    CART {
        bigint id PK
        string name
        text description
        decimal price
        string image
    }

    AUTH_USER ||--o{ ORDER : "places"
    AUTH_USER ||--o{ CART_USER : "owns"
```

#### Model Design Notes
- **`Item`:** Stores the curated gift catalog. `category` defaults to `'luxury'`, `occasion` defaults to `'anniversary'`, `tag` defaults to `'Curated Keepsake'`, and `rating` defaults to `'4.9 (120)'`. Image paths reference `/images/<filename>.jpg`.
- **`Order`:** Uses `user = ForeignKey(User, null=True, blank=True)` to support both guest and authenticated consignments. Stores line items denormalized in `cart = JSONField(default=list)` to preserve item price/title snapshots at purchase time. Ordered newest-first via `Meta.ordering = ['-timestamp']`.
- **Legacy Models (`Cart`, `CartUser`, `Userlog`, `Adminlog`):** Retained in `Qpage/models.py` for backward compatibility with earlier template views; not used by the Next.js REST API.

### 2.3 Serialization & API Layer (`Qpage/serializers.py`, `Qpage/api_views.py`)
- **`UserSerializer`:** Exposes `['id', 'username', 'email', 'first_name', 'last_name']`.
- **`ItemSerializer`:** Casts `DecimalField` `price` to `serializers.FloatField()` for direct numeric JSON consumption on the frontend.
- **`OrderSerializer`:** Includes `username` (`source='user.username'`, `read_only=True`) and casts `total_amount` to `FloatField()`.
- **Endpoints (`Qpage/urls.py`):**
  - `GET /api/gifts/`: Filters `Item.objects.all()` by `category__iexact`, `occasion__iexact`, and `Q(name__icontains) | Q(description__icontains) | Q(tag__icontains)` when non-`'all'` params are provided.
  - `GET /api/gifts/<gift_id>/`: Fetches a single `Item` by primary key or returns `404`.
  - `POST /api/auth/login/`: Validates `username` + `password` via `django.contrib.auth.authenticate()` and creates a Django session via `login()`.
  - `POST /api/auth/register/`: Checks username uniqueness, creates a user via `User.objects.create_user()`, and immediately establishes a session via `login()`.
  - `GET /api/auth/me/`: Returns `{ authenticated, user }` based on `request.user.is_authenticated`.
  - `POST /api/auth/logout/`: Calls `django.contrib.auth.logout(request)`.
  - `GET /api/orders/`: Returns `Order.objects.filter(user=request.user)` if authenticated, or `Order.objects.all()[:15]` if unauthenticated.
  - `POST /api/orders/`: Validates non-empty `cart`, creates an `Order` with `payment_status='Paid'`, and returns `201 Created`.

---

## 3. Frontend Design (`frontend/src/`)

### 3.1 Route Architecture (`frontend/src/app/`)

| Route | File | Rendering / Behavior | Primary Components & Data |
|---|---|---|---|
| `/` | `app/page.tsx` | Client Component (`'use client'`) | `Navbar`, `Hero`, `Concierge`, `Catalog`, `Pillars`, `Newsletter`, `Footer`; fetches `fetchGifts()` on filter/search state changes |
| `/categories` | `app/categories/page.tsx` | Client Component wrapped in `<Suspense>` | Reads `?category=` and `?occasion=` via `useSearchParams()`; renders `Catalog` |
| `/cart` | `app/cart/page.tsx` | Client Component | Uses `useCart()`; line-item table, quantity steppers, `$9.99` courier calculation, link to `/checkout` |
| `/checkout` | `app/checkout/page.tsx` | Client Component | Consignment form (`recipientName`, `deliveryDate`, `deliveryAddress`, `calligraphyNote`, `paymentMethod`); calls `createOrder()`, writes `localStorage.orders`, clears cart, redirects to `/orders` |
| `/orders` | `app/orders/page.tsx` | Client Component | Calls `fetchOrders()` with `localStorage.orders` fallback; renders consignment cards and `Clear Local Archive` action |
| `/login` | `app/login/page.tsx` | Client Component | Calls `apiLogin()`, writes `localStorage.isLoggedIn`, redirects to `/` |
| `/register` | `app/register/page.tsx` | Client Component | Calls `apiRegister()`, writes `localStorage.isLoggedIn`, redirects to `/` |

### 3.2 Component Hierarchy & Responsibilities

```mermaid
flowchart TD
    RootLayout["app/layout.tsx (CartProvider)"] --> Page["Active Route Page"]
    RootLayout --> CartDrawer["components/CartDrawer.tsx"]
    RootLayout --> ToastContainer["components/ToastContainer.tsx"]
    Page --> Navbar["components/Navbar.tsx"]
    Page --> Hero["components/Hero.tsx"]
    Page --> Concierge["components/Concierge.tsx"]
    Page --> Catalog["components/Catalog.tsx"]
    Page --> Pillars["components/Pillars.tsx"]
    Page --> Newsletter["components/Newsletter.tsx"]
    Page --> Footer["components/Footer.tsx"]
```

- **`RootLayout` (`app/layout.tsx`):** Loads Google Fonts (`Playfair Display`, `Plus Jakarta Sans`, `Material Symbols Outlined`), wraps children in `CartProvider`, and mounts global `CartDrawer` and `ToastContainer`.
- **`Navbar.tsx`:** Tracks scroll offset (`window.scrollY > 15`) for glassmorphic elevation, outside clicks for the `Curated Ateliers` popover, `localStorage.isLoggedIn` for auth UI, live `searchQuery` callbacks, and `cartCount` from `CartContext`.
- **`Hero.tsx`:** Maintains local state for `activeCategory` (`luxury | handmade | chocolate | personalized`), `ribbonColor` (`amethyst | gold | blush`), `boxStyle` (`lavender | walnut`), `isMorphing` (160ms blur-crossfade trigger), and `isAdded` (1400ms button confirmation).
- **`Concierge.tsx`:** Maintains `recipient`, `occasion`, and `category` selections. Resolves `recommendedGift` from `FALLBACK_GIFTS` and invokes `onMatch()` to synchronize parent filters on `app/page.tsx` before scrolling to `#catalogSection`.
- **`Catalog.tsx`:** Stateless regarding gift data (receives `gifts`, `activeCategory`, `activeOccasion`, and callbacks via props); manages per-card `addedIds` confirmation timers (1200ms).

### 3.3 State Management (`CartContext.tsx`)
`CartContext` acts as the single client-side store for:
- `cart: CartItem[]` — Hydrated from `localStorage.getItem('presentPerfectCart')` on mount; writes back to both `presentPerfectCart` and legacy `cart` keys on every mutation.
- Derived values: `cartCount` (sum of quantities) and `subtotal` (sum of `price * quantity`).
- Actions: `addToCart(item, qty)`, `removeFromCart(id)`, `updateQuantity(id, delta)` (auto-removes when quantity reaches `0`), `clearCart()`.
- UI state: `isDrawerOpen` (`openDrawer`, `closeDrawer`) and `toasts` (`showToast`, auto-expiring after `3200ms`).

### 3.4 API Client & Resilience Pattern (`lib/api.ts`)
- Targets `process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'`.
- `fetchGifts(category, occasion, search)` uses `cache: 'no-store'` and falls back to client-side filtering on `FALLBACK_GIFTS` (25 items) if the Django backend is unreachable or returns a non-OK response.
- `fetchOrders()` returns `[]` on failure, allowing `orders/page.tsx` to fall back to `localStorage.getItem('orders')`.

---

## 4. Key Runtime Data Flows

### 4.1 Catalog Discovery & Concierge Flow
```mermaid
sequenceDiagram
    participant U as User
    participant H as Hero / Concierge / Navbar
    participant P as Home Page State
    participant A as lib/api.ts
    participant D as Django GET /api/gifts/

    U->>H: Select category, occasion, or search query
    H->>P: Update activeCategory / activeOccasion / searchQuery
    P->>A: fetchGifts(category, occasion, search)
    A->>D: HTTP GET /api/gifts/?category=...&occasion=...&search=...
    alt Backend Available
        D-->>A: 200 JSON { status, count, results }
        A-->>P: Normalized Gift[]
    else Network / Server Error
        A-->>P: Filtered FALLBACK_GIFTS[]
    end
    P-->>U: Re-render Catalog grid
```

### 4.2 Checkout & Consignment Persistence Flow
```mermaid
sequenceDiagram
    participant U as User
    participant C as CheckoutPage
    participant A as lib/api.ts
    participant D as Django POST /api/orders/
    participant L as localStorage

    U->>C: Submit recipient, date, address, calligraphy note, payment
    C->>A: createOrder(payload)
    A->>D: POST /api/orders/
    alt API Success
        D-->>A: 201 Created { order }
    else API Failure
        D-->>A: Error (caught in CheckoutPage)
    end
    C->>L: Append order summary to localStorage.orders
    C->>L: clearCart() (presentPerfectCart = [])
    C->>U: Toast confirmation + router.push('/orders')
```

---

## 5. UI Design System Implementation (`DESIGN.md` & `globals.css`)

PresentPerfect enforces the *Lavender & Amethyst Silk* aesthetic defined in [`DESIGN.md`](../DESIGN.md) via CSS custom properties in [`frontend/src/app/globals.css`](../frontend/src/app/globals.css):

- **Color Architecture:**
  - Primary Nightshade Plum: `--color-primary: #251838`, `--color-primary-deep: #1E142B`
  - Imperial Lavender Accent: `--color-accent: #794ACF`, `--color-accent-deep: #6E39C4`
  - Champagne Gold: `--color-gold: #C89B58`, `--color-gold-deep: #C29352`
  - Surfaces & Borders: `--color-neutral-bg: #F8F6FB`, `--color-surface: #FFFFFF`, `--color-border: #E8E1F0`
- **Typography:**
  - `--font-serif`: `'Playfair Display', Georgia, serif` for headings (`font-weight: 600`, `line-height: 1.15`, `letter-spacing: -0.015em`).
  - `--font-sans`: `'Plus Jakarta Sans', ...` for UI controls and body text (`line-height: 1.6`).
  - `.tabular-nums` applied to prices, ratings, and item counts to prevent layout jitter.
- **Motion Physics Tokens:**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (`140ms` `.press-tactile` scale `0.97`; `120ms` `.press-icon` scale `0.92`; `180ms` `.popover-enter`).
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (`320ms` `.drawer-enter` slide-in).
  - `.morph-blur` (`160ms` `blur(2px)` + `opacity: 0.75` crossfade for Hero showcase transitions).

---

## 6. Known Design & Implementation Defects (Remediation Plan)

1. **Order Payload Contract Mismatch:**
   - *Current:* `checkout/page.tsx` posts `snake_case` keys (`recipient_name`, `delivery_date`, `delivery_address`, `calligraphy_note`, `total_amount`, `payment_method`), while `Qpage/api_views.py` reads `camelCase` keys (`recipientName`, `deliveryDate`, `deliveryAddress`, `calligraphyNote`, `totalAmount`, `paymentMethod`).
   - *Design Fix:* Standardize on `snake_case` across `Order` serializer/API and frontend `Order` type, or normalize in `api_orders` (`data.get('recipient_name') or data.get('recipientName', '')`) and validate via `OrderSerializer` instead of manual field extraction.
2. **Session Cookie & Auth State Synchronization:**
   - *Current:* `lib/api.ts` omits `credentials: 'include'`, `login/page.tsx` sets `localStorage.isLoggedIn = 'true'` regardless of API status/errors, and `Navbar.tsx` does not call `/api/auth/logout/`.
   - *Design Fix:* Add `credentials: 'include'` to authenticated `fetch` calls, check `res.ok && data.status === 'success'` before setting auth state, hydrate user state from `GET /api/auth/me/`, and wire logout to `POST /api/auth/logout/`.
3. **CartDrawer Quantity Decrement Bug:**
   - *Current:* `CartDrawer.tsx` binds the minus button to `removeFromCart(item.id)` instead of `updateQuantity(item.id, -1)`.
   - *Design Fix:* Switch the handler to `updateQuantity(item.id, -1)` so items with `quantity > 1` decrement cleanly and reach removal only at `0`.
4. **Data Privacy on `GET /api/orders/`:**
   - *Current:* Unauthenticated `GET /api/orders/` returns `Order.objects.all()[:15]`, exposing other users' orders.
   - *Design Fix:* Require authentication (`IsAuthenticated`) or issue signed guest order lookup tokens, returning only orders belonging to the requesting patron.
5. **Hero & Concierge Persistence + Security Hardening:**
   - Persist `ribbonColor` and `boxStyle` metadata onto `CartItem` and `Order.cart`.
   - Externalize Django `SECRET_KEY`, `DEBUG`, and `CORS_ALLOW_ALL_ORIGINS` to environment variables, and add `@media (prefers-reduced-motion: reduce)` overrides in `globals.css`.
