# DressMe

A modern, editorial full-stack fashion storefront featuring a redesigned **React + Vite + Tailwind CSS 4** client experience and a **Node.js + Express 5 + MongoDB** backend foundation.

Built with a warm luxury palette (ivory, linen, espresso, and terracotta), editorial serif/sans typography (`Cormorant Garamond` & `Plus Jakarta Sans`), custom vector brand marks, and interactive shopping flows.

---

## Features

### Storefront UI & Experience
- **Full-Bleed Editorial Hero**: Campaign photography with a rotating SVG stamp badge, editorial typography, quick CTAs, and a floating *Campaign Pick* card.
- **Shop by Department Bento Grid**: Curated category cards for *Women*, *Men*, *Kids*, and a layered *Accessories & Footwear* collage.
- **Interactive Product Catalog (12 Curated Pieces)**:
  - Category filter tabs (`All`, `Women`, `Men`, `Kids`, `Accessories`) synced with navigation
  - Sort options (`Featured`, `Price: Low to High`, `Price: High to Low`, `Top Rated`)
  - Desktop hover **Quick-Add Size Bar** (`XS`–`XL` / shoe & kids sizes) and mobile quick-add trigger
  - Interactive **Color Swatches** and **Wishlist** heart toggles
- **Quick-View Modal**: Large product preview, ratings, fabric details, color & size selectors, wishlist toggle, and one-click add to bag.
- **Slide-Over Shopping Bag Drawer**:
  - Persisted to `localStorage` across page reloads
  - Quantity `+/-`, item removal, live subtotal, and dynamic **Free Express Shipping progress bar** (`$100` threshold)
  - Preview checkout confirmation state
- **Live Search Overlay**: Instant filtering across product name, category, subcategory, and fabric with trending search chips and keyboard `Esc` support.
- **Editorial Lookbook (*Shop the Look*)**: Styled outfit pairings with interactive hotspot pins linking directly to product quick views.
- **Dark Editorial Campaign Banner & Brand Story**: Seasonal *Linen & Tailoring Edit* showcase, marquee ticker, service pillars strip, and giant wordmark footer with newsletter signup feedback.

### Multi-Page Architecture
- **`/`** — Home storefront, departments, catalog, campaign edit, lookbook, and atelier teaser
- **`/About`** — Brand philosophy, studio stats, photo collage, and four core pillars
- **`/Contact`** — Flagship studio details and contact form with confirmation state
- **`/SignIn`** & **`/SignUp`** — Split-screen editorial auth pages with password show/hide toggles

---

## Tech Stack

### Frontend (`dressme/`)
- **React 19**
- **Vite 7**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **React Router DOM 7**
- **Lucide React**
- **Google Fonts** (`Cormorant Garamond`, `Plus Jakarta Sans`)

### Backend (`backend/`)
- **Node.js** (ES Modules) + **Express 5**
- **MongoDB** + **Mongoose 9**
- **JSON Web Tokens (`jsonwebtoken`)**
- **bcrypt** for password hashing
- **dotenv** for environment configuration

---

## Project Structure

```text
DressMe/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection helper
│   ├── middleware/
│   │   └── auth.js             # JWT protect middleware & token generator
│   ├── models/
│   │   └── User.js             # Mongoose user schema
│   ├── routes/
│   │   └── auth.js             # Register & login route definitions
│   ├── package.json
│   └── server.js               # Express entry point
├── dressme/
│   ├── public/
│   │   └── _redirects          # SPA fallback for Netlify
│   ├── src/
│   │   ├── Accounts/
│   │   │   ├── SignIn.jsx
│   │   │   └── SignUp.jsx
│   │   ├── assets/             # Campaign hero & studio product images
│   │   ├── components/
│   │   │   ├── BrandMark.jsx   # SVG logo, rotating stamp & sparkle icon
│   │   │   ├── CartDrawer.jsx  # Slide-over shopping bag drawer
│   │   │   ├── ProductCard.jsx # Card with swatches & quick-add size bar
│   │   │   ├── QuickViewModal.jsx
│   │   │   ├── SearchOverlay.jsx
│   │   │   └── Toast.jsx
│   │   ├── context/
│   │   │   └── StoreContext.jsx # Cart, wishlist, filter & modal state
│   │   ├── data/
│   │   │   └── products.js     # Catalog metadata (12 products)
│   │   ├── Footer/
│   │   │   └── Footer.jsx
│   │   ├── Header/
│   │   │   └── Head.jsx
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Products.jsx
│   │   ├── About.jsx
│   │   ├── App.jsx
│   │   ├── Contact.jsx
│   │   ├── index.css           # Tailwind theme, tokens & animations
│   │   └── main.jsx
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── netlify.toml                # Netlify build & SPA redirect config
├── package.json                # Root workspace scripts
└── README.md
```

---

## Getting Started

### Prerequisites
- **Node.js** 18+ (Node 20 recommended)
- **npm**
- **MongoDB** Atlas URI or local MongoDB instance (for running the backend)

### 1. Clone the repository
```bash
git clone https://github.com/munasinghepesandi/DressMe.git
cd DressMe
```

### 2. Run the Frontend
```bash
cd dressme
npm install
npm run dev
```
You can also run it from the repository root:
```bash
npm run dev
```

Available frontend scripts:
```bash
npm --prefix dressme run dev      # Start Vite dev server
npm --prefix dressme run build    # Build production bundle to dressme/dist
npm --prefix dressme run preview  # Preview production build locally
npm --prefix dressme run lint     # Run ESLint checks
```

### 3. Run the Backend
```bash
cd backend
npm install
```
Create a `backend/.env` file with your own credentials (**do not commit `.env` to Git**):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_random_secret
```
Then start the server:
```bash
npm run dev
```

---

## Deployment

- **Netlify**: Pre-configured via [netlify.toml](netlify.toml) and `dressme/public/_redirects` to build from `dressme/`, publish `dressme/dist`, and handle SPA routing fallbacks.

---

## Current Status & Roadmap

The **frontend storefront UI and client-side e-commerce interactions** (cart, wishlist, search, filtering, sorting, quick view) are complete and build cleanly with zero ESLint errors.

Planned next steps:
- [ ] Complete backend auth endpoints (`POST /api/auth/register` user creation + JWT response, `express.json()`, CORS, and Mongoose 9 hook fixes)
- [ ] Connect `SignIn` and `SignUp` forms to the live Express API
- [ ] Add backend product, cart, and order APIs with real checkout integration
- [ ] Clean up repository hygiene (root `.gitignore`, untrack `backend/.env` and `backend/node_modules/`, rotate credentials)
- [ ] Update root `gh-pages` deploy path and Vite `base` if deploying to GitHub Pages

---

## License

Developed by **P&M Technologies**. All rights reserved.
