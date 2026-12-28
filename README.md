# Pro Buyers Hub

A coupon and review website rebuilt in Next.js, TypeScript, and Tailwind CSS. The layout follows a purple-and-gold review hub: homepage deals, store coupon pages, categories, and blogs.

Coupon codes, prices, and reviews in this repo are sample data. They are not live merchant offers.

## Pages

- `/` homepage with spotlight deals, categories, reviews, FAQ, and newsletter
- `/stores` and `/store` store directory (`/store` redirects to `/stores`)
- `/store/[slug]` coupon listings with code and deal filters
- `/categories` and `/category/[slug]`
- `/blogs`, `/blogs/[slug]`, `/blog/[slug]`, `/blog-categories`
- `/search?q=`
- `/contact-us` and policy pages

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by the dev server.

## Customize

Edit `lib/data.ts` to change stores, offers, categories, and blog posts. Shared layout lives in `components/`, and visual tokens live in `app/globals.css`.
