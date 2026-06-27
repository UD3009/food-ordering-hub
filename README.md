# Forno — Mini Pizza Ordering Hub

WnCC Full Stack Web Dev LS — Week 2 assignment. A responsive, component-driven
pizza ordering app built with **React + Vite + Tailwind CSS**.

## Features

- **Menu grid** — reusable `FoodCard` components rendered via `MenuGrid`, each
  card showing image, name, price, veg/non-veg tag, and an animated *Add to cart* button.
- **Cart sidebar** — sliding drawer listing items with per-item quantity
  (`Margherita x2`), live total price, and a persistent badge counter in the header.
- **Search + category filter** — filter pizzas by name/description and by
  Classic / Veggie / Meat.
- **localStorage persistence** — your cart survives a page refresh.
- **Checkout modal** — animated order-confirmation state that clears the cart.
- **Framer Motion** micro-animations throughout (card entrance, add pulse,
  drawer spring, badge bounce).
- Responsive down to mobile, keyboard focus rings, and `prefers-reduced-motion` respected.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed localhost URL.

## Build

```bash
npm run build
npm run preview
```

## Structure

```text
food-ordering-hub/
├── public/images/        # favicon
├── src/
│   ├── assets/           # branding tokens
│   ├── components/
│   │   ├── FoodCard.jsx
│   │   ├── MenuGrid.jsx
│   │   ├── CartSidebar.jsx
│   │   └── CheckoutModal.jsx
│   ├── data.js           # pizza catalogue (no hardcoding in components)
│   ├── App.jsx           # global cart state, search, filter, persistence
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

Pizza imagery is loaded from Unsplash CDN URLs defined in `src/data.js`.
