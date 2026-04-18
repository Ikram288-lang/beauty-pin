# Lumière Next.js + Three.js Catalog Implementation TODO

## Approved Plan Steps

### 1. Setup & Config (Complete: Next.js scaffolded, deps installing)
- [x] Scaffold Next.js app
- [x] Install Three.js, Zustand deps

### 2. Config Files
- [ ] Create tailwind.config.ts with Lumière theme colors
- [ ] Update src/app/globals.css with prototype styles/vars/font
- [ ] Update src/app/layout.tsx metadata/title

### 3. Types & Data
- [ ] Create src/types/products.ts (types + data array)

### 4. UI Components (Tailwind matching prototype design)
- [ ] src/components/ui/ProductCard.tsx (3D Canvas, OrbitControls drag-spin, geometry per product, badge/wishlist/add)
- [ ] src/components/ui/ProductModal.tsx (large 3D viewer, color swatches material change, details/rating/add-cart)
- [ ] src/components/CatalogSidebar.tsx (category filter, price range, color swatches, availability)
- [ ] src/components/CatalogToolbar.tsx (cat pills, sort select)
- [ ] src/components/ProductGrid.tsx (responsive 3-col/2-col grid)
- [ ] Create components/ui dir

### 5. Main Page
- [ ] Update src/app/page.tsx (Catalog layout: topbar/sidebar/main/grid/pagination, filter state)

### 6. Test & Polish
- [ ] npm run dev, test dev server
- [ ] Implement full filter/sort/pagination logic
- [ ] Add modal state (useState)
- [ ] Cart: Zustand store integration

### 7. Later Phases
- Supabase DB
- Product image textures
- Stripe checkout

Progress tracked here. Next: Config files.
