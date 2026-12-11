# Project memory

## Product intent & audience

- **OurSpices**: frontend-only online spice ordering storefront (Vite + React + React Router + Context API + Tailwind). No backend; all data mocked via `src/services/api.js` with delayed Promises, structured so real Axios calls can replace them later.
- Audience: consumers buying spices online; flow covers browse → product → cart → checkout → order tracking (Pending/Shipped/Delivered), plus role-based admin catalog management.
- Mock catalog: 15 spices (turmeric, cardamom, cumin, black pepper, cinnamon, cloves, red chilli, coriander, garam masala, etc.) with Pexels image URLs (not Unsplash), price, category, description, stock.

## Brand personality & voice

- Warm, premium, farm-fresh personality: natural and authentic, not generic e-commerce.
- Marketing voice is earthy and trustworthy (e.g. hero: "Pure Spices, Straight From the Farm").

## Visual design & UX direction

- Palette: saffron orange `#F57C00`, turmeric yellow `#FBC02D`, deep red `#B71C1C`, cream background `#FFF8E1`, dark brown text.
- Style: modern, clean, premium; rounded cards, soft shadows, smooth hover effects.
- Fully responsive (mobile/tablet/desktop) with mobile hamburger menu in Navbar.
- UX patterns in place: toast notifications, loading spinners, empty states ("Your cart is empty"), free-shipping progress bar in cart, status badges on orders.
- Image resilience pattern (all `<img>` sites): every product image has an `onError` fallback that swaps in a default spice-market placeholder (no broken-image icons); descriptive product-specific alt text on every image (e.g. "Green Cardamom — Whole Spices from Idukki, India"). Applied across product grid, product details, cart, checkout summary, order history, admin table. Guard against retry loops if the placeholder itself fails.

## Decisions, constraints & rationale

- Folder structure: `components/`, `pages/`, `context/`, `services/`, `utils/`; all API/data access centralized in `src/services/api.js` (single swap point for future backend).
- Contexts: `AuthContext` (login/register/logout, user role), `CartContext` (add/remove/update qty, total, count) — cart persisted to localStorage.
- Route protection: Checkout & My Orders require login; Admin requires admin role.
- Product Details: weight options (100g/250g/500g) recalibrate price; quantity selector before Add to Cart.
- Products page: search, category pills (Whole Spices, Ground Spices, Masalas, Seeds), price sorting.
- Admin: product table with Add/Edit/Delete via modal form; admin-entered products may have hand-typed/unverified image URLs — hence the runtime image fallback.
- Checkout form validates shipping address (includes email field).
- Demo accounts: admin `admin@ourspices.com` / `admin123`; customer `demo@ourspices.com` / `demo123`.
- Production build verified passing.
- Image URL audit done: all catalog photo URLs verified loading (200); no URL replacements were needed.

## Open questions & assumptions

- Auth, orders, and product CRUD are simulated client-side only; no persistence beyond localStorage — order history may not survive across users.
- Actual backend endpoints/shape are undefined; `api.js` function signatures (`loginUser`, `registerUser`, `getProducts`, `getProductById`, `addProduct`, `updateProduct`, `deleteProduct`, `createOrder`, `getMyOrders`) are the integration contract.
- Shipping costs/payment methods not yet defined (free-shipping threshold implied by cart progress bar).
- Placeholder image is a remote URL; if it becomes unreachable the fallback hides the image (guarded against retry loops) — could later be inlined as a local asset.