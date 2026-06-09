# ShopNow — React Product Catalog

A production-grade e-commerce product listing application built with **React 19**, **Vite 8**, and **Tailwind CSS**. Covers the full spectrum of frontend engineering: API integration, reusable component architecture, state management, filtering, routing, accessibility, and error handling — all structured for long-term maintainability.

---

## Features

### Product Listing
- Live **debounced search** (300 ms) via DummyJSON `/products/search`
- **Category filter** — server-side, switches the fetch endpoint
- **Brand filter** — multi-select, derived from the loaded dataset
- **Price range filter** — min/max, applied in memory
- **URL-driven state** — every filter and page number lives in `useSearchParams`; back button, forward button, and shared links all restore the exact view
- **Skeleton loaders** — 12 shimmer cards on every category change
- **Image loading states** — per-card `animate-pulse` overlay until the thumbnail resolves, then fades in
- **Discount badges** — red percentage-off label on discounted products
- **Stock badges** — "Sold Out" and "Only N left" indicators
- **Mobile responsive** — 2-column grid on mobile, 4 columns on desktop; filter panel becomes a slide-in drawer

### Product Detail
- **Image carousel** — prev/next arrows, dot indicators, clickable thumbnail strip — zero carousel libraries
- **Breadcrumb navigation** — Home → Category → Product
- **Star rating breakdown** — per-star bar chart computed from the reviews array
- **Quantity selector** — +/− controls capped at available stock
- **Add to Cart feedback** — button transitions to "Added!" for 2 seconds
- **Related products** — fetches up to 4 products from the same category

### Engineering
- **Atomic Design** — `atoms → molecules → organisms → layout → pages`
- **Barrel exports** — every folder has an `index.js`; no deep file paths in imports
- **Axios with interceptors** — single instance, normalised error messages
- **`useAbortController`** — cancels in-flight requests on re-fetch and unmount
- **No `finally` loading race** — `setLoading(false)` is only called on success or real errors; canceled requests leave loading state untouched
- **`useDebounce`** — generic debounce hook used by the search input
- **`ErrorBoundary`** — class component wrapping all routes; shows a recovery screen with "Try again"
- **Accessibility** — `aria-label`, `aria-live`, `aria-current="page"`, `role="region"`, `<fieldset>/<legend>` on all filter groups, `aria-hidden` on decorative SVGs

---

## Setup

### Prerequisites
- Node.js 18+
- npm

### Run locally

```bash
git clone <repo-url>
cd shopnow
npm install
npm run dev
```

App runs at **http://localhost:5173**

```bash
npm run build     # production build → dist/
npm run preview   # preview the production build
npm run lint      # ESLint
```

No `.env` file needed — DummyJSON is a public API with no auth.

---

## Project Structure

```
src/
├── api/
│   ├── axios.js           # Axios instance, timeout, interceptors
│   ├── routes.js          # All endpoint URL constants
│   └── products.js        # getProducts · searchProducts · getCategories · getProduct
│
├── utils/
│   └── filters.js         # applyFilters · paginate · PAGE_SIZE
│
├── hooks/
│   ├── useAbortController.js   # Cancel-on-refetch + unmount cleanup
│   ├── useDebounce.js          # Generic debounce hook
│   ├── useProducts.js          # Core listing hook (fetch → filter → paginate)
│   ├── useCategories.js        # Fetches category list once on mount
│   └── useProductDetail.js     # Fetches single product by id
│
├── components/
│   ├── atoms/             # Button · Spinner · StarRating · SkeletonCard
│   ├── molecules/         # ProductCard · Pagination · CategoryFilter · BrandFilter · PriceFilter
│   ├── organisms/         # FilterPanel · ProductGrid
│   └── layout/            # Header · ErrorBoundary
│
├── pages/
│   ├── ListingPage/       # Wires hooks → organisms → URL params
│   └── DetailPage/        # Carousel · reviews · related products
│
└── App.jsx                # BrowserRouter · ErrorBoundary · Routes
```

---

## Architecture

### Data Fetching Strategy

DummyJSON supports server-side filtering only for **category**. Brand and price filter params are silently ignored by the API.

**Decision: fetch the full category dataset once, filter and paginate in memory.**

```
URL params (q · category · minPrice · maxPrice · brands · page)
        │
        ▼
  useProducts
   ├── q present?  → GET /products/search?q=…&limit=0
   └── q absent?   → GET /products/category/{slug}?limit=0
        │
        ▼
  allProducts[]                        (one network call per q/category change)
        │
        ├── applyFilters(minPrice, maxPrice, brands)   useMemo — no network
        │         ↓
        │   filtered[]
        │         └── paginate(page)                   useMemo — no network
        │                   ↓
        │             products[] + totalPages
        │
        └── uniqueBrands                               useMemo — derived from allProducts
```

Filter and page changes never trigger a network request after the initial load.

---

### Hook Responsibilities

| Hook | Does |
|---|---|
| `useAbortController` | One ref per hook instance. `getSignal()` aborts the previous request before returning a new signal. Cleans up on unmount. |
| `useProducts` | Fetches dataset, exposes `products`, `totalPages`, `total`, `uniqueBrands`, `loading`, `error`. |
| `useCategories` | Fetches category list once. |
| `useProductDetail` | Fetches one product by id; re-fetches when id changes. |
| `useDebounce` | Returns a debounced copy of any value. Used by Header for the search input. |

---

### Design Patterns

**Atomic Design** — components split into four tiers: atoms (no logic, pure UI), molecules (1–3 atoms, single responsibility), organisms (composed feature sections), pages (wire hooks to organisms).

**Repository Pattern** — all HTTP calls behind `src/api/`. Nothing outside `api/` constructs URLs or touches Axios directly.

**URL as Single Source of Truth** — all filter and pagination state lives in `useSearchParams`. The browser back button restores exact filter state for free; no local state duplication.

**AbortController Pattern** — `useAbortController` cancels in-flight requests at the network level, not just via a boolean flag. Prevents stale responses from updating state after a new request has started.

---

## Assumptions

- Cart, wishlist, and account are UI chrome only — no persistence or backend in scope.
- Search is global (across all products), not scoped to the active category.
- Brand/price filtering is client-side because DummyJSON provides no server-side API for these params.
- Related products on the detail page are the same-category products minus the current one, capped at 4.

---

## Improvements Given More Time

### Performance
- **Virtualised grid** — `react-window` `FixedSizeGrid` to mount only visible cards; essential at scale.
- **TanStack Query** — replace manual fetch/loading/error state in all hooks with `useQuery`. Gives automatic caching (`staleTime` per endpoint), deduplication of concurrent requests, background refetching, and built-in `AbortController` support — revisiting a category is instant with zero extra code.
- **Code splitting** — `React.lazy` + `Suspense` on `DetailPage` to keep the initial bundle lean.
- **Image preloading** — prefetch next-page thumbnails in the background while the user reads the current page.

### Catalogue & Discovery
- **Sort control** — price low→high / high→low, rating, discount, newest.
- **Ratings filter** — filter by minimum star rating (e.g. 4★ and above).
- **Advanced search** — search within a selected category, auto-suggest dropdown with top 5 results as the user types.
- **Recently viewed** — `localStorage` ring buffer (last 10 products) shown as a horizontal scroll strip on the listing page.
- **Comparison view** — select up to 3 products and see a side-by-side attribute table.

### Cart & Checkout
- **Cart drawer** — slide-in panel listing added items, quantities, and a running subtotal managed via `useContext` + `useReducer`.
- **Persistent cart** — hydrate cart state from `localStorage` on load; sync changes back on every update.
- **Checkout flow** — multi-step form: shipping address → payment → order review → confirmation. Form state managed with `react-hook-form` + `zod` schema validation.
- **Payment integration** — Stripe Elements or Razorpay checkout for card, UPI, and net banking. Payment intent created on a mock BFF (Backend for Frontend) so the secret key never hits the client.
- **Order summary page** — post-payment confirmation screen with order id, estimated delivery date, and a "Continue shopping" CTA.
- **Coupon / promo codes** — input field at checkout that applies a discount by calling a validation endpoint.

### User Account
- **Auth flow** — sign up / sign in with email + password using JWT. Token stored in `httpOnly` cookie via a BFF; never in `localStorage`.
- **Persistent wishlist** — heart toggle on cards, wishlist page, synced to the user's account when signed in and to `localStorage` when anonymous.
- **Order history** — paginated list of past orders with status (processing, shipped, delivered) and a re-order button.
- **Address book** — saved delivery addresses selectable at checkout.

### Engineering
- **TypeScript** — interfaces for `Product`, `Review`, `Category`, cart state, and all hook return types. Eliminates a whole class of runtime bugs.
- **Unit tests** — `applyFilters` and `paginate` are pure functions, trivially testable. `useProducts` tested with MSW mocks for the network layer.
- **E2E tests** — Playwright golden path: search → filter → navigate to detail → add to cart → back → filters preserved → checkout.
- **`replace` history mode** — use `{ replace: true }` on filter param changes so the user doesn't need 10 back-presses to leave a filter session.
- **Global toast system** — replace all button-state feedback with a `ToastContext` that renders a stack of timed notifications in the top-right corner.
- **Internationalisation** — `react-i18next` for UI strings; price formatted with `Intl.NumberFormat` using the user's locale.
