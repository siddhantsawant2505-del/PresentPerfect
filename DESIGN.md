# PresentPerfect — Design Plan

## 1. Overview

**PresentPerfect** is an editorial luxury gifting boutique that transforms gift selection, presentation customization, and scheduled delivery into a calm, high-touch experience. Patrons browse a curated catalog of luxury keepsakes, handmade studio crafts, fine chocolates, personalized items, and silk accessories; receive guided matches by recipient, milestone, and mood; compose a presentation box with complimentary calligraphy; and track scheduled consignments.

- **Primary Users:** Guest gifting patrons, registered patrons managing recurring celebrations, and atelier administrators fulfilling orders.
- **Target Platforms:** Responsive web across mobile (`320px–639px`), tablet (`640px–1023px`), and desktop (`1024px+`, max content container `1280px–1360px`).
- **Core Constraint:** All interactive storefront flows must remain usable even when live inventory or storage services degrade, using graceful archival fallbacks and clear status communication.

---

## 2. Principles and aesthetic direction

### Design Principles
1. **Quiet Editorial Authority:** Generous whitespace, unhurried typography, and restrained borders allow product photography to read like curated museum pieces rather than crowded retail tiles.
2. **Guided Discovery Without Clutter:** Patrons narrow gifts within two clicks using structured category tabs, occasion chips, live search, or the three-step concierge matcher.
3. **Tactile Certainty:** Every press, filter switch, drawer reveal, and quantity adjustment provides crisp, fast visual confirmation without blocking subsequent actions.
4. **Transparent Ritual Value:** Complimentary presentation packaging, handwritten sentiment transcription, and flat courier fees are surfaced early and consistently through checkout.
5. **Accessible Luxury by Default:** High-contrast plum inks, visible focus rings, `>= 44px` comfortable touch targets, and reduced-motion respect ensure elegance never compromises usability.

- **Should feel like:** Stepping into an intimate Parisian gifting atelier with textured lavender silk, deep plum stationery ink, and warm champagne wax-seal details.
- **Must never look like:** A generic mass-market discount store, a dark neon-gradient template, or a utilitarian form-heavy dashboard.

---

## 3. Design tokens

```yaml
version: "2.0.0"
name: "Lavender & Amethyst Silk"
description: "Unified design tokens for PresentPerfect luxury gifting boutique."

colors:
  background: "#F8F6FB"
  surface: "#FFFFFF"
  surface-subtle: "#F4F0F9"
  surface-inverse: "#1E142B"
  text: "#251838"
  text-secondary: "#5C4F6E"
  muted: "#6E6180"
  text-inverse: "#FFFFFF"
  accent: "#6E39C4"
  accent-hover: "#5A29A6"
  accent-subtle: "#F0EBF7"
  gold-accent: "#C89B58"
  gold-text: "#8A6228"
  gold-surface: "#FDF8F0"
  gold-on-dark: "#E7C58E"
  border: "#E8E1F0"
  border-hover: "#D7C9E3"
  border-focus: "#794ACF"
  success: "#2E7D58"
  warning: "#9A671F"
  warning-surface: "#FDF8F0"
  danger: "#C24141"
  danger-surface: "#FDF2F2"

typography:
  headline-display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.01em
  body-lg:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.02em
  label-sm:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.04em

spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 36px
  2xl: 48px
  3xl: 72px

radius:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 18px
  xl: 26px
  full: 9999px

shadow:
  subtle: "0 1px 3px rgba(30, 20, 43, 0.04), 0 1px 2px rgba(30, 20, 43, 0.02)"
  card: "0 4px 16px -2px rgba(30, 20, 43, 0.05), 0 1px 4px rgba(30, 20, 43, 0.02)"
  hover: "0 16px 32px -6px rgba(110, 57, 196, 0.14), 0 4px 8px -2px rgba(30, 20, 43, 0.04)"
  float: "0 20px 40px -10px rgba(30, 20, 43, 0.14)"

motion:
  duration:
    icon-press: 120ms
    press: 140ms
    morph: 160ms
    popover: 180ms
    drawer: 320ms
    spinner-loop: 1000ms
    toast-lifetime: 3200ms
  easing:
    out: "cubic-bezier(0.23, 1, 0.32, 1)"
    in-out: "cubic-bezier(0.77, 0, 0.175, 1)"
    drawer: "cubic-bezier(0.32, 0.72, 0, 1)"
    linear-progress: "linear"
```

---

## 4. Information architecture

### Navigation & Site Topology
- **Top Announcement Strip:** Persistent single-line value promise above the header.
- **Primary Header:** Brand home link, `Collection` (`/`), `Curated Ateliers` popover (`/categories?category=...` for 5 vaults + full directory `/categories`), `Concierge Matcher` (`#atelierMatcher`), `Order Status` (`/orders`), live search bar, Patron Auth entry (`/login` or signed-in badge + sign out), and `Gift Box` drawer trigger.
- **Footer Directory:** Three structured link columns (`Signature Vaults`, `Celebrations`, `Maison Services`) linking directly into pre-filtered `/categories` views and transactional routes (`/orders`, `/cart`, `/login`, `/register`).

### Feature-to-Route Mapping

| PRD Feature | Primary Destination | Supporting State / Overlay |
|---|---|---|
| Global navigation, live keyword search, auth status | Persistent Header (all routes) | Origin-aware category popover |
| Editorial split hero & Bespoke Box Composer | `/` (`Hero` section) | Local category, ribbon hue, and finish preview |
| 3-step Atelier Concierge Matcher | `/` (`#atelierMatcher`) | Live recommendation card + catalog filter sync |
| Multi-tier category & occasion catalog (25 gifts) | `/` (`#catalogSection`) & `/categories` | URL query params `?category=` & `?occasion=` |
| Slide-over presentation box inspection | Global `CartDrawer` overlay | Persistent box storage + floating toast queue |
| Full presentation box review & courier breakdown | `/cart` | Line-item quantity mutation & `$9.99` courier calc |
| Recipient, arrival date, calligraphy note & payment | `/checkout` | Progressive validation, submission & local archive |
| Consignment history & packaging status | `/orders` | Authenticated history + guest local archive |
| Patron sign-in & account registration | `/login`, `/register` | Session authentication + inline error feedback |
| Value pillars & Atelier Circle email signup | `/` (`Pillars` & `Newsletter` sections) | Toast confirmation on newsletter submission |

---

## 5. Screen inventory

| Screen / Overlay | Route / Trigger | Primary Goal | Entry Points | Primary Action |
|---|---|---|---|---|
| **Boutique Landing** | `/` | Inspire, guide via Concierge, and convert to Gift Box | Direct URL, Header logo, `Collection` link | `Add to Box` / `Curate This Set` |
| **Category Directory** | `/categories` | Deep-linked browsing by category and/or occasion | Header popover, Footer links | Filter pills & `Add to Box` |
| **Presentation Box Drawer** | Header `Gift Box` button | Quick item count verification without leaving catalog | Any page header | `Review Calligraphy & Delivery` (`/cart`) |
| **Presentation Box Summary** | `/cart` | Adjust quantities and inspect packaging/courier totals | Drawer CTA, Footer `Review Presentation Box` | `Proceed to Calligraphy & Delivery` (`/checkout`) |
| **Consignment Checkout** | `/checkout` | Capture recipient, arrival date, calligraphy note, payment | `/cart` primary CTA | `Confirm & Authorize` |
| **Consignment Records** | `/orders` | Track packaging status and past consignments | Checkout redirect, Header `Order Status`, Footer | Review order cards / `Explore Boutique Vault` |
| **Patron Sign In** | `/login` | Authenticate returning patron account | Header `Sign In`, Footer, `/register` | `Sign In to Atelier` |
| **Patron Registration** | `/register` | Create new patron account | `/login` cross-link, Footer | `Join Atelier Patron Circle` |

---

## 6. Wireframes

All structural monochrome wireframes are stored in [`docs/wireframes/`](./docs/wireframes/README.md) with layout rationale, numbered UX annotations, mobile reflow rules, and explicit **empty**, **loading**, and **error** states:

- **Boutique Landing (`/`):** Asymmetric split hero + Concierge matcher card + 4-column gallery grid — [`docs/wireframes/home.md`](./docs/wireframes/home.md)
- **Category Directory (`/categories`):** Compact context header + dual filter rails + 4-column gallery grid — [`docs/wireframes/categories.md`](./docs/wireframes/categories.md)
- **Presentation Box Drawer (Global Overlay):** Right-anchored `448px` sheet with pinned subtotal footer — [`docs/wireframes/cart-drawer.md`](./docs/wireframes/cart-drawer.md)
- **Presentation Box Summary (`/cart`):** Asymmetric `1.6fr / 1fr` editable ledger + sticky summary — [`docs/wireframes/cart.md`](./docs/wireframes/cart.md)
- **Consignment Checkout (`/checkout`):** Three progressive form sections + sticky consignment rail — [`docs/wireframes/checkout.md`](./docs/wireframes/checkout.md)
- **Consignment Records (`/orders`):** Centered `960px` single-column archival card timeline — [`docs/wireframes/orders.md`](./docs/wireframes/orders.md)
- **Patron Sign In & Registration (`/login`, `/register`):** Centered `448px` focus card — [`docs/wireframes/auth.md`](./docs/wireframes/auth.md)

---

## 7. Component requirements

| Pattern | Where used | Behavior | States |
|---|---|---|---|
| **Sticky Navigation Header** | Global top bar | Remains pinned on scroll; collapses nav into compact mobile controls; hosts live search & category popover | Default, scrolled elevation, popover open, authenticated vs guest |
| **Origin-Aware Popover Menu** | Header `Curated Ateliers` | Opens anchored to trigger (`top left`); closes on outside click, `Escape`, or link selection | Closed, open, item hover, focus-visible |
| **Split Showcase Composer** | `/` Hero right column | Switches featured category item, ribbon color overlay, and box finish; adds curated item to box | Default, morphing preview, added confirmation, disabled |
| **Tactile Multi-Step Selector** | `/` Concierge (`#atelierMatcher`) | Single-select button groups for Recipient, Milestone, and Aesthetic Mood updating live recommendation | Unselected, selected, hover, focus-visible |
| **Dual-Tier Filter Rail** | `/` Catalog & `/categories` | Category pill tabs + occasion micro-chips update filtered inventory without page reload | Inactive, active, hover, focus-visible |
| **Editorial Product Card** | `/` Catalog & `/categories` | Displays 4:5 image, origin tag, occasion badge, rating, title, 2-line description, price, quick-add trigger | Default, hover lift/image zoom, added confirmation (`Curated`), loading skeleton |
| **Slide-Over Consignment Drawer** | Global overlay | Slides from right (`100%` width on mobile); manages backdrop dismiss, `Escape`, and item quantity steppers | Closed, opening, populated, empty, storage warning |
| **Quantity Stepper Pill** | Drawer & `/cart` | Increments or decrements quantity by `1`; switches `-` to remove affordance at quantity `1` | Active, hover, minimum (`1`), disabled |
| **Floating Confirmation Toast** | Global bottom-right stack | Announces cart, newsletter, and auth actions politely (`aria-live="polite"`); auto-dismisses after `3200ms` | Entering, visible, stacking, dismissed |
| **Stepped Consignment Form** | `/checkout`, `/login`, `/register` | Groups inputs into clear labeled cards with client validation, inline field errors, and submit lock | Pristine, focused, inline error (`aria-invalid`), submitting, disabled |
| **Inline Alert Banner** | `/checkout`, `/login`, `/register`, `/orders`, `/` | Communicates API fallback, validation errors, or empty-box warnings with icon + actionable recovery text | Info/degraded archive, warning, error (`role="alert"`) |
| **Consignment Record Card** | `/orders` | Summarizes order ID, recipient, packaging status pill, 2-column item grid, and total | Archived/default, status pill variants, loading skeleton |

---

## 8. Motion, 3D, and scroll plan

### Interaction Inventory

| Element | Trigger | What animates | Duration token | Easing token | Purpose |
|---|---|---|---|---|---|
| **Action Buttons & Pills** | Pointer press (`:active`) | `transform` (`scale(0.97)`) | `press` (`140ms`) | `out` | Feedback |
| **Icon Controls** | Pointer press (`:active`) | `transform` (`scale(0.92)`) | `icon-press` (`120ms`) | `out` | Feedback |
| **Curated Ateliers Popover** | Trigger click | `opacity` (`0 -> 1`) and `transform` (`scale(0.96) translateY(-4px) -> scale(1) translateY(0)`) from trigger origin | `popover` (`180ms`) | `out` | Spatial consistency |
| **Presentation Box Drawer** | `Gift Box` click / close | `transform` (`translateX(100%) -> translateX(0)`) + backdrop `opacity` | `drawer` (`320ms`) | `drawer` | Spatial consistency |
| **Hero Preview Image** | Category tab switch | `filter` (`blur(2px) -> 0`) and `opacity` (`0.75 -> 1`) | `morph` (`160ms`) | `in-out` | State indication |
| **Product Card Image** | Pointer hover (`hover: hover` + `pointer: fine` only) | `transform` (`scale(1) -> scale(1.04)`) | `drawer` (`320ms`) | `out` | Subtle tactile depth |
| **Confirmation Toast** | Add to Box / Newsletter / Auth | `opacity` (`0 -> 1`) and `transform` (`scale(0.96) translateY(-4px) -> settled`) from bottom-right | `popover` (`180ms`) | `out` | Preventing jarring change |
| **Submit Spinners / Progress** | Form submission (`submitting`) | Continuous rotation or linear progress indicator | `spinner-loop` (`1000ms`) | `linear-progress` | State indication |

### Do Not Animate
- **Global Search Input & Keyboard Focus Jumps:** Typing in the header search bar and keyboard tab/focus navigation must never animate; catalog results update immediately without entrance stagger.
- **High-Frequency Navigation Links:** Top-bar text links and footer links use color transitions only (`press`), never scale or translation.
- **Functional Pricing, Quantities, and Order Totals:** Numerical totals in `/cart`, `/checkout`, and `/orders` update synchronously with zero count-up or bounce decoration.
- **Layout Properties:** Never animate `width`, `height`, `margin`, `padding`, `top`, or `left` (use `transform` and `opacity` only).

### Reduced Motion Policy (`prefers-reduced-motion: reduce`)
- Remove all `transform`-based sliding, scaling, and zoom motion across the drawer, popovers, toasts, buttons, and product images.
- Preserve short `opacity` and `color` transitions (`<= popover` `180ms`) so state changes (toast appearance, confirmation badges, drawer visibility) remain legible without spatial movement.
- Disable smooth-scrolling (`scroll-behavior: auto`) for anchor jumps such as `#catalogSection` and `#atelierMatcher`.

### 2D vs 3D Decision
- **Default to 2D across all screens:** High-resolution editorial product photography paired with the 2D interactive ribbon overlay in the Hero Box Composer communicates craftsmanship faster and loads reliably across all devices without heavy asset payloads.
- **Future 3D Scope:** Real-time 3D box previewing is intentionally excluded for v1; if introduced later for bespoke unboxing, it must remain optional on `/` only, gated behind a loading indicator and a static 2D photograph fallback.

### Scroll Experience Plan
- **Landing Page (`/` only):** Uses subtle scroll-linked header elevation (`backdrop-blur` and hairline shadow past `15px` scroll) and direct anchor navigation to `#atelierMatcher` and `#catalogSection`. Avoid scroll-jacking, parallax text overlays, or scroll-triggered entrance hides that delay catalog scanning.
- **Transactional & Archival Routes (`/categories`, `/cart`, `/checkout`, `/orders`, `/login`, `/register`):** Zero scroll-driven animations; sticky positioning is restricted to the desktop `/checkout` summary rail (`top-24`) for price transparency.

---

## 9. Content and copy plan

### Brand Voice & Claim Discipline
- **Tone:** Calm, assured, editorial, and helpful. Active verbs on buttons; concise, literal recovery instructions in errors; inviting guidance in empty states.
- **Unverified Proof Placeholders:** Existing prototype copy contains metrics and provenance claims that are unverified in the requirements baseline and must be confirmed or replaced before launch:
  - `[NEEDS INPUT]` Studio provenance count (`"Handcrafted Across 40+ European Studios"`)
  - `[NEEDS INPUT]` Concierge score (`"99.4% Match Score"`)
  - `[NEEDS INPUT]` Aggregate boutique rating (`"4.9/5 stars"`)
  - `[NEEDS INPUT]` Regional desk cities (`"Paris · London · Milan"`)
  - `[NEEDS INPUT]` Security claim (`"256-bit Encrypted Maison Vault"`) and paper weight (`"300gsm French cotton rag paper"`)

### Core Headlines & Primary CTAs

| Placement | Current / Recommended Copy | Alternative Option A | Alternative Option B |
|---|---|---|---|
| **Hero Headline** | *The Art of Giving, Curated for Legacy.* | *Thoughtful Keepsakes, Dressed for the Moment.* | *Curated Gifts, Delivered with Handwritten Care.* |
| **Hero Primary CTA** | `Explore Boutique Vault` | `Browse Curated Gifts` | `Shop the Collection` |
| **Hero Secondary CTA** | `Interactive Concierge` | `Find a Gift Match` | `Match by Occasion` |
| **Hero Composer CTA** | `Curate This Set · $150.00` | `Add Showcase Gift · $150.00` | `Place in Gift Box · $150.00` |
| **Concierge Heading** | `Compose by Recipient & Occasion` | `Match a Gift to the Moment` | — |
| **Cart Progression CTA** | `Proceed to Calligraphy & Delivery` | `Continue to Delivery & Card` | — |
| **Checkout Submit CTA** | `Confirm & Authorize $249.99` | `Place Consignment Order · $249.99` | — |

### Empty, Loading, Error & Confirmation Copy

| State / Context | User-Facing Copy |
|---|---|
| **Catalog Empty (No Filter Match)** | *No Matching Treasures* — "No gifts match both selected filters. Adjust your occasion or category, or view the full collection." Action: `Reset All Filters`. |
| **Catalog Loading** | "Loading curated gifts..." (paired with 4:5 skeleton cards). |
| **Catalog Fallback Notice** | "Live inventory is temporarily unavailable. Showing our curated boutique archive." |
| **Cart / Drawer Empty** | *Your Presentation Box is Empty* — "Select a keepsake from the collection to begin composing your gift box." Action: `Explore Boutique Vault`. |
| **Checkout Empty Guard** | "Add at least one gift to your presentation box before scheduling delivery." |
| **Checkout Validation Error** | "Check highlighted fields: enter a recipient name, arrival date, and full delivery address." |
| **Checkout Submission Failure** | "We could not reach the order desk to confirm online. Your draft remains ready—retry submission or review saved device records." |
| **Orders Empty** | *No Recorded Consignments* — "Completed gift orders, calligraphy details, and packaging updates appear here." Action: `Explore Boutique Vault`. |
| **Orders Loading** | "Retrieving your consignment records..." |
| **Auth Error (Login)** | "The username or password does not match our records. Check both fields and try again." |
| **Auth Error (Register)** | "That username is already registered. Choose another username or sign in to your existing account." |
| **Add-to-Box Toast** | `"<Item Name>" placed into your gift box.` |
| **Newsletter Confirmation Toast** | `You are subscribed to seasonal lookbooks and vault previews.` |

---

## 10. Accessibility and responsive plan

### WCAG 2.2 AA Compliance Rules
- **Document & Landmark Structure:** `<html lang="en">`, single `<main>`, `<header>`, `<nav aria-label="...">`, `<footer>`, and a visible `"Skip to main content"` link as the first focusable element on every route.
- **Heading Hierarchy:** Exactly one `<h1>` per page (`Hero` on `/`, `The Atelier Vault` on `/categories`, `Your Presentation Box` on `/cart`, `Finalize Your Consignment` on `/checkout`, `Your Consignment Records` on `/orders`, `Welcome Back` / `Create an Account` on auth routes) with sequential `<h2>`–`<h4>` nesting.
- **Keyboard & Focus Management:**
  - All controls use native `<button>`, `<a href>`, `<input>`, `<textarea>`, and `<select>` elements.
  - Visible `:focus-visible` ring (`2px solid #794ACF` with `2px` offset) meeting `>= 3:1` contrast on every surface.
  - `scroll-margin-top: 88px` on anchored sections (`#atelierMatcher`, `#catalogSection`) and focused controls so the sticky header never obscures focused elements (WCAG 2.4.11).
  - `CartDrawer` implements `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trapping while open, `Escape` dismissal, and focus restoration to the `Gift Box` trigger on close.
  - `Curated Ateliers` popover announces `aria-expanded` and closes cleanly on `Escape` without trapping focus.
- **Touch Targets (WCAG 2.5.8):** All icon buttons, quantity steppers (`−` / `+` / delete), ribbon swatches, and filter chips maintain at least `24x24px` clickable bounds with `>= 4px` spacing (`44x44px` minimum height/width on primary mobile CTAs and header/drawer actions).
- **Forms & Error Identification (WCAG 3.3.1, 3.3.2, 3.3.8):**
  - Explicit `<label for="...">` associations on every input (including search and newsletter inputs).
  - Required fields indicate requirements textually and programmatically (`required`, `aria-invalid="true"`, `aria-describedby` linking inline error messages).
  - Authentication inputs support `autocomplete` (`username`, `email`, `current-password`, `new-password`) and unrestricted paste.
- **Live Announcements:** Toast container uses `aria-live="polite"`; inline submission errors use `role="alert"`.

### Verified Contrast Pairs

| Foreground Token (`Hex`) | Background Token (`Hex`) | Measured Ratio | WCAG 2.2 AA Result | Usage |
|---|---|---|---|---|
| `text` (`#251838`) | `surface` (`#FFFFFF`) | `16.58:1` | Pass (AAA) | Card titles, primary ink on cards |
| `text` (`#251838`) | `background` (`#F8F6FB`) | `15.45:1` | Pass (AAA) | Page headlines on canvas |
| `surface-inverse` (`#1E142B`) | `background` (`#F8F6FB`) | `16.44:1` | Pass (AAA) | Dark hero/header headings |
| `text-secondary` (`#5C4F6E`) | `surface` (`#FFFFFF`) | `7.50:1` | Pass (AAA) | Card descriptions, form helper copy |
| `text-secondary` (`#5C4F6E`) | `background` (`#F8F6FB`) | `6.99:1` | Pass (AA) | Body copy on page background |
| `muted` (`#6E6180`) | `surface` (`#FFFFFF`) | `5.70:1` | Pass (AA) | Metadata labels, micro-captions |
| `muted` (`#6E6180`) | `background` (`#F8F6FB`) | `5.31:1` | Pass (AA) | Secondary captions on canvas |
| `accent` (`#6E39C4`) | `surface` (`#FFFFFF`) | `6.90:1` | Pass (AA) | Interactive links, prices, active badges |
| `accent` (`#6E39C4`) | `accent-subtle` (`#F0EBF7`) | `5.89:1` | Pass (AA) | Active occasion chips, section pills |
| `text-inverse` (`#FFFFFF`) | `accent` (`#6E39C4`) | `6.90:1` | Pass (AA) | Accent pill & button labels |
| `gold-on-dark` (`#E7C58E`) | `surface-inverse` (`#1E142B`) | `10.73:1` | Pass (AAA) | Dark-banner eyebrow & icon highlights |
| `gold-text` (`#8A6228`) | `surface` (`#FFFFFF`) | `5.44:1` | Pass (AA) | Gold-tinted labels on white cards |
| `success` (`#2E7D58`) | `surface` (`#FFFFFF`) | `5.01:1` | Pass (AA) | Complimentary & in-stock status text |
| `warning` (`#9A671F`) | `warning-surface` (`#FDF8F0`) | `4.58:1` | Pass (AA) | Degraded archive / fallback notices |
| `danger` (`#C24141`) | `surface` (`#FFFFFF`) | `5.09:1` | Pass (AA) | Validation & auth error alerts |
| `border-focus` (`#794ACF`) | `background` (`#F8F6FB`) | `5.30:1` | Pass (AA UI >= 3:1) | Keyboard focus outline |

### Responsive Breakpoints & Screen Reflow

| Breakpoint | Range | Global Layout | Screen-Specific Reflow |
|---|---|---|---|
| **Mobile Narrow** | `< 640px` | Single-column flow, `16px–24px` gutter, full-width `CartDrawer`, mobile nav menu | Hero stacks vertically; Concierge uses 2-col recipient/milestone toggles; Catalog 1-col; `/cart` & `/checkout` stack; `/orders` item grid 1-col |
| **Mobile Wide / Tablet Portrait** | `640px–767px` | `24px` gutter, `Sign In` button visible in header | Catalog switches to 2 columns; Checkout name & arrival date align 2-col; `/orders` item grid 2-col |
| **Tablet Landscape** | `768px–1023px` | Full desktop nav links (`Collection`, `Curated Ateliers`, `Concierge`, `Order Status`) visible | Catalog expands to 3 columns; Concierge milestone row uses 5 columns; `/cart` and `/checkout` remain stacked |
| **Desktop** | `1024px–1279px` | Live search bar visible in header; `48px` gutter | Split Hero `1.1fr / 0.9fr`; Concierge `1.2fr / 0.8fr`; `/cart` & `/checkout` side-by-side `1.6fr / 1fr` with sticky summary |
| **Wide Desktop** | `>= 1280px` | Max container capped (`1280px–1360px`) centered | Catalog expands to 4 columns with `28px` grid gaps |

---

## 11. Assumptions, conflicts, and open questions

### Conflicts Resolved Between Inputs
1. **Concierge Inputs (`docs/PRD.md` vs `docs/design.md` / prior design brief):** The earlier design brief described a 3-step selector using Recipient, Occasion, and *Price tier*, whereas `docs/PRD.md` specifies the implemented selector using **Recipient, Occasion, and Aesthetic Mood**. Per rule, `docs/PRD.md` wins on features; aesthetic mood is retained, and price-tier filtering is logged below as an open enhancement question.
2. **WCAG Contrast Adjustments (`docs/design.md` vs WCAG 2.2 AA):** Automated contrast verification against `#FFFFFF` and `#F8F6FB` showed `#8A7D9B` (`3.83:1`) and `#C89B58` (`2.53:1`) fail WCAG AA normal text (`4.5:1`). Per accessibility requirements, `muted` is darkened to `#6E6180` (`5.31:1–5.70:1`) and light-surface gold text uses `gold-text` `#8A6228` (`5.44:1`), while `#C89B58` (`gold-accent`) is reserved for decorative borders, icons paired with text, or surfaces carrying dark `#1E142B` ink (`6.96:1`).
3. **Typography Size Tokens (`DESIGN.md` vs current UI):** Header brand, announcement text, and micro-labels currently drop to `9.5px–11px` in the existing UI; Section 3 defines `label-sm` at `12px` as the minimum readable label floor for new and remediated UI.

### Planning Skill Availability Notes
- `dashboard-designer` was consulted and confirmed applicable only to KPI/analytics dashboards; PresentPerfect currently has no customer-facing analytics dashboard in `docs/PRD.md` (order administration uses the backend admin portal).
- The web interface guidelines workflow specifies fetching an external guideline document over the network; validation was performed locally using WCAG 2.2 AA accessibility rules, motion-restraint gates, and automated contrast checks because external network fetching is not assumed in offline review.

### Technical & UX Gaps Carried Forward from `docs/PRD.md` and `docs/design.md`
1. **Checkout Field Contract Mismatch:** Checkout currently submits `snake_case` fields while the orders endpoint reads `camelCase` keys; both sides must align before end-to-end persistence works reliably.
2. **Session Cookie & Auth Error Handling:** Client requests must include session credentials, `/login` and `/register` must surface real server errors instead of forcing signed-in state on failure, and `Sign Out` must invalidate the server session.
3. **Drawer Decrement Bug:** The slide-over drawer minus button currently removes the entire item instead of decrementing quantity by `1`.
4. **Order Endpoint Privacy:** Unauthenticated order retrieval currently exposes recent orders globally and must be scoped to authenticated patrons or signed guest lookup tokens.
5. **Hero Customization Persistence:** Ribbon hue and presentation finish selections in the Hero Box Composer are visual previews only and are not carried into cart items or orders.
6. **Placeholder Workflows:** The `Forgot?` password recovery link on `/login` and the `Newsletter` signup on `/` currently lack backend endpoints.

### Open Questions (`[NEEDS INPUT]`)
1. Should the Hero Box Composer's **Silk Ribbon Hue** and **Presentation Finish** apply per-item or once per consignment box, and should `Walnut Atelier` carry an upcharge?
2. Should the **Atelier Concierge** add a price-tier filter alongside Aesthetic Mood, and should match scoring be computed dynamically against live catalog inventory?
3. How should guest patrons look up `/orders` securely across devices (e.g., email + order reference code or signed confirmation link) once global unauthenticated listing is locked down?
4. Confirm exact verified numbers and claims for the `[NEEDS INPUT]` copy placeholders (partner studio count, rating aggregate, concierge cities, archival paper specs, and shipping thresholds/regions).
5. Which payment providers should replace the simulated checkout payment methods for production launch?
