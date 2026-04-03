## Emerald Pulse Full Frontend Build Plan

### Phase 1: Design System & Global Components
1. Update `index.css` with full color palette, fonts, animations
2. Update `tailwind.config.ts` with custom colors, fonts, keyframes
3. Create global components: Navbar, Footer, WhatsApp FAB, AnnouncementBar

### Phase 2: Homepage (/)
4. Hero section with stats cards
5. "What We Do" strip, marquee, services grid
6. How it works, Shop preview, Why Choose Us, Testimonials, CTA banner

### Phase 3: Services Pages
7. Services listing page (/services) with filter, comparison, B2B callout
8. Service detail template (/services/[slug]) with variants, pricing, zones
9. Service data file for all 8 services

### Phase 4: Booking Page (/book)
10. Multi-step booking form with dynamic fields

### Phase 5: Shop Pages
11. Shop listing (/shop) with filters and product grid
12. Product detail (/shop/[product])
13. Cart (/cart) and Checkout (/checkout)

### Phase 6: Info Pages
14. About page (/about)
15. Contact page (/contact)
16. Order tracking page (/track)

### Phase 7: Routing & Polish
17. Set up all routes in App.tsx
18. Ensure navigation works across all pages
