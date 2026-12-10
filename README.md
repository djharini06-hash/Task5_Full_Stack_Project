# Task 5: Full-Stack Deployment & Project Architecture (ShopSphere Capstone)

## Project Overview
**ShopSphere** is a production-ready E-commerce Product Catalog Single Page Application (SPA) built using modular Vanilla JavaScript (ES6 Modules), client-side routing, optimized assets, and `localStorage` state persistence.

## Key Features Implemented
1. **Modular Frontend Architecture (`js/`):**
   - `js/data.js`: Product catalog dataset & optimized inline SVG icons.
   - `js/store.js`: Observer-pattern state management synced with `window.localStorage`.
   - `js/views.js`: Pure template rendering modules for each route.
   - `js/app.js`: Client-side router and delegated event controller.
2. **Client-Side Routing:**
   - Seamless navigation across `#/` (Home), `#/products` (Searchable Catalog), `#/product/:id` (Dynamic Product Details), `#/cart` (Shopping Cart), and `#/about` (Architecture Overview).
3. **Asset Optimization:**
   - Minified production CSS (`style.min.css`) and lightweight inline vector graphics (SVGs) for fast load times.
4. **Deployment Ready (Vercel / Netlify / Render):**
   - Includes `vercel.json` and `netlify.toml` for zero-configuration deployment.

## How to Deploy Live (Get Your Public URL in 1 Minute)
### Option A: Netlify Drop (Fastest - No GitHub Needed)
1. Extract this ZIP file to a folder on your computer.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the extracted folder onto the page.
4. Copy the generated live public URL (`https://your-site-name.netlify.app`) and submit it in your internship portal!

### Option B: Vercel / Render
1. Push this folder to a GitHub repository.
2. Import the repository into [vercel.com](https://vercel.com) or [render.com](https://render.com) as a Static Site and click **Deploy**.
