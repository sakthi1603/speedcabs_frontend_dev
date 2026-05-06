# 🚕 SpeedCabs — React Website

A fully animated, multi-page React cab booking website.

## Pages
- **Home** — Hero with typewriter animation, quick fare calculator, services preview, FAQ
- **Services** — All 4 services, interactive pricing tables, fleet grid
- **About** — Story, values, team, fleet overview
- **Testimonials** — Auto-rotating featured review + all reviews grid
- **Contact** — Info + contact form
- **Book** — 4-step booking wizard with live fare calculator

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Tech Stack
- React 18
- React Router DOM v6
- CSS-in-JS (inline styles + `<style>` tags)
- Google Fonts: Bebas Neue, Syne, DM Sans

## Pricing Logic
- 4 seater: base rate (1×)
- 6–60 seater: multiplier applied (1.4× to 7×)
- Hourly packages: 1hr/20km ₹800 → 4hr/80km ₹2500
- 5+ hours: ₹14/km × seater multiplier
- GST: 5% on base fare
- Toll: ₹150 estimated for outstation (adjusted to actuals)
