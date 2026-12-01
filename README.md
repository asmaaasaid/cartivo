# Cartivo

A feature-rich e-commerce front-end built with **React, TypeScript and Redux Toolkit**. Products and categories come from the [DummyJSON](https://dummyjson.com) API, and the app adds its own per-user cart, wishlist and orders on top of it.



## Features

- **Shop page** with search, multi-select category and brand filters (with live result counts), sorting, and pagination (12 products per page)
- **Categories** page and products-by-category page
- **Cart** that works for guests and for logged-in users (see [Design decisions](#design-decisions))
- **Wishlist** and **order history**, stored per user
- **Authentication** with form validation (React Hook Form + Zod), async email availability check, and protected routes
- Lazy-loaded routes, skeleton loaders and Lottie empty/error states

## Tech stack

| Area | Tools |
|---|---|
| UI | React 19, React Bootstrap, CSS Modules |
| Language | TypeScript |
| State | Redux Toolkit, redux-persist |
| Routing | React Router v7 |
| Forms | React Hook Form, Zod |
| HTTP | Axios |
| Build | Vite |

## Design decisions

**Products come from DummyJSON, user data does not.**
DummyJSON simulates writes (adding to a cart or creating a user returns a fake success but saves nothing), so the app only *reads* products from it and keeps everything user-related on its own.

**Cart.** The cart stores only product ids and quantities. Full product data (price, stock, image) is fetched by id when the cart is opened, so prices are never stale. Guests can add items; on login the guest cart is merged into the user's saved cart (the larger quantity wins), and on logout the cart is saved per user and cleared from the UI.

**Wishlist and orders.** Stored per user in `localStorage` behind small storage services (`services/wishlistStorage.ts`, `services/orderStorage.ts`). The Redux thunks are the only code that touches them, so the storage layer can be swapped for a real backend without changing the slices or components. An order keeps a snapshot of the items and prices at purchase time.

**Shop filtering is done on the client.** DummyJSON has no brand endpoint and cannot combine search, category, brand, sort and pagination in one request. With a catalog of 194 products, the app fetches everything once (cached in Redux) and derives the visible list with memoized selectors (`createSelector`):

```
products -> search -> brand/category filters -> sort -> paginate
```

Filter options work as facets: each option list is computed from the products that match the *other* filters, so category and brand narrow each other and show how many products each option has. Products without a brand are grouped under "Unbranded". For a large catalog this should move to server-side filtering and pagination.

## Getting started

```bash
git clone https://github.com/asmaaasaid/cartivo.git
cd cartivo
npm install
npm run dev
```

Create a `.env` file in the project root:

```
VITE_API_URL=https://dummyjson.com
```

**Authentication (temporary):** login and register currently talk to a local mock server expected at `http://localhost:5005` (see `src/services/axios-global.js`). It will be replaced by Firebase Auth.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
src/
  components/   UI pieces (common, eCommerce, shop, feedback, form, auth)
  hooks/        Custom hooks that connect components to the store
  layouts/      Main and profile layouts
  pages/        Route-level components
  routes/       Router configuration
  services/     API instance and storage helpers
  store/        Redux slices, thunks and selectors, one folder per feature
  types/        Shared TypeScript types
  util/         Helpers
  validations/  Zod schemas
```

Path aliases (`@store`, `@components`, `@hooks`, ...) are configured in `vite.config.ts` and `tsconfig.app.json`.

## Roadmap

- [ ] Product details page with reviews
- [ ] Recommended products
- [ ] Price range, rating and in-stock filters
- [ ] Sync shop filters with the URL
- [ ] Mobile filter drawer
- [ ] Firebase Auth and Firestore for users, cart, wishlist and orders

## Acknowledgements

Product data from [DummyJSON](https://dummyjson.com).