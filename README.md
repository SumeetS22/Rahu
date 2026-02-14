# RAHU - Business Growth Ecosystem

A premium business growth ecosystem website for RAHU, built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **TypeScript** - Type safety

## Theme

- **Primary:** Deep Navy (#0A1F44)
- **Accent:** Royal Gold (#C9A227)
- **Background:** Clean white

## Pages

1. **Home** - Hero, services, pricing, shop CTA
2. **About** - Mission, values, why RAHU
3. **Packages** - Growth plans with pricing
4. **Events** - Upcoming networking events
5. **Blog & Podcast** - Articles and podcast episodes
6. **Shop** - E-commerce with impact
7. **Contact** - Application form

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

**If the website doesn't load** (blank page, 404, or port conflicts):
1. Stop any running servers (Ctrl+C in terminals running `npm run dev` or `npm start`)
2. Kill port 3000: `lsof -ti:3000 | xargs kill -9`
3. Run: `npm run fresh` — does a clean build and starts the production server
4. If you see "EMFILE: too many open files", run: `ulimit -n 10240` then try again

## Build

```bash
npm run build
npm start
```
