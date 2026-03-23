# E-Commerce Store

A modern, fully functional e-commerce single-page application built with **React 19** and **TypeScript**. Browse products, filter by category, view details, manage a shopping cart, and complete a purchase — all with a clean, responsive UI.

> Live data powered by [FakeStoreAPI](https://fakestoreapi.com/)

---

## Features

- Product catalog with category filtering
- Individual product detail view with stock-aware quantity selector
- Shopping cart with real-time quantity management
- Checkout summary with subtotals and order confirmation
- Responsive design — mobile, tablet, and desktop
- Glass-effect sticky navbar with dynamic category navigation
- CSS design tokens for consistent theming

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2.4 | UI framework with hooks |
| TypeScript | 5.8.3 | Static typing (strict mode) |
| Vite | 8.0.1 | Build tool and dev server |
| React Router | 7.13.1 | Client-side routing (SPA) |
| React Bootstrap | 2.10.10 | UI component library |
| Bootstrap | 5.3.8 | Responsive grid and utilities |
| Font Awesome | 7.2.0 | Icon system |
| Context API | — | Global state management |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/DayannaLoaiza/e-commerce.git
cd e-commerce

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | TypeScript check + production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

---

## Architecture

### Project Structure

```
src/
├── types/              # Shared TypeScript interfaces
│   └── index.ts        #   Product, CartItem, CartContextType
├── services/           # API abstraction layer
│   └── api.ts          #   FakeStoreAPI typed functions
├── hooks/              # Reusable custom hooks
│   └── useFetch.ts     #   Generic fetch with AbortController
├── context/            # Global state
│   └── CartContext.tsx  #   Cart provider + useCart hook
├── components/         # Reusable UI components
│   ├── NavBar/         #   Navigation + dynamic categories
│   ├── Footer/         #   Site footer
│   ├── CartWidget/     #   Cart icon with item count badge
│   ├── AddItemButton/  #   Add-to-cart action button
│   └── ItemQuantitySelector/  # Quantity +/- controls
├── features/           # Domain-specific components
│   ├── products/       #   Item, ItemList, ItemDetail
│   └── cart/           #   Brief (cart item list)
├── pages/              # Route-level containers
│   ├── Home/           #   Product catalog + hero
│   ├── ProductDetail/  #   Single product view
│   └── Checkout/       #   Cart summary + purchase
├── styles/
│   └── custom.css      # Design tokens + component styles
├── App.tsx             # Router + providers
└── main.tsx            # Entry point
```

### Design Patterns

**Container / Presentational**

Containers (`pages/`) handle data fetching and URL params. Presentational components (`features/`, `components/`) receive everything via props and focus purely on rendering. This separation makes components testable and reusable.

```
ItemListContainer (fetches data) → ItemList (renders grid) → Item (renders card)
```

**Custom Hook for Data Fetching**

A generic `useFetch<T>` hook eliminates duplicated fetch logic across all containers. It manages loading, error, and data states with automatic request cancellation via `AbortController`.

```ts
const { data, loading, error } = useFetch<Product[]>(
  (signal) => fetchProducts(signal),
  [dependency]
)
```

**Context API for Cart State**

A `CartProvider` wraps the app and exposes cart operations through a `useCart()` hook. The context value is memoized to prevent unnecessary re-renders.

### Routes

| Path | Page | Description |
|---|---|---|
| `/` | Home | Full product catalog |
| `/category/:id` | Home | Filtered by category |
| `/item/:id` | Product Detail | Single product with add-to-cart |
| `/cart` | Checkout | Cart review + purchase |

### Data Flow

```
API (FakeStoreAPI)
  ↓ fetch via services/api.ts
  ↓ managed by hooks/useFetch.ts
Container (pages/)
  ↓ passes data as props
Presentational (features/, components/)
  ↓ renders UI
  ↓ cart actions via useCart()
CartContext (global state)
```

---

## Key Technical Decisions

**TypeScript Strict Mode** — Zero `any` types. All props, API responses, and context values are fully typed through shared interfaces.

**AbortController in useFetch** — Pending HTTP requests are automatically cancelled when a component unmounts or dependencies change, preventing memory leaks and race conditions.

**useMemo / useCallback in Context** — Cart context value and its functions are memoized. Computed values like `getTotal()` and `getItemCount()` only recalculate when the cart changes.

**CSS Design Tokens** — All colors, fonts, and brand values are defined as CSS custom properties in `:root`. Changing the entire color scheme requires editing a single block.

**Immutable State Updates** — Cart operations use `map()`, `filter()`, and spread syntax. State is never mutated directly.

---

## Design System

The UI uses a centralized CSS token system:

```css
:root {
  --color-accent: #c27c4e;      /* Brand / CTA */
  --color-bg: #f5f0eb;          /* Page background */
  --color-surface: #ffffff;      /* Card backgrounds */
  --color-text: #2d2d2d;        /* Primary text */
  --color-text-muted: #9b8e82;  /* Secondary text */
  --font-serif: Georgia, serif;  /* Headings */
  --font-sans: 'Segoe UI', sans-serif; /* Body */
}
```

---

## API

Data is fetched from [FakeStoreAPI](https://fakestoreapi.com/):

| Endpoint | Usage |
|---|---|
| `GET /products` | Full product catalog |
| `GET /products/:id` | Single product detail |
| `GET /products/categories` | Category list for navbar |
| `GET /products/category/:name` | Products filtered by category |

---

## Built With

- [React](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Vite](https://vite.dev/) — Build tooling
- [React Bootstrap](https://react-bootstrap.github.io/) — Component library
- [React Router](https://reactrouter.com/) — Routing
- [Font Awesome](https://fontawesome.com/) — Icons
- [FakeStoreAPI](https://fakestoreapi.com/) — Product data
