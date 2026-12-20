# DK Flower Shop

A responsive florist storefront built with Next.js App Router, TypeScript, Tailwind CSS and Motion for React. The site is configured for static export and does not process payments or claim that a WhatsApp enquiry is an order.

## Run locally

Install Node.js 20 or newer. In PowerShell, use the `.cmd` shim below if the machine blocks PowerShell scripts (otherwise plain `npm` also works):

```sh
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000. For a production static build, run `npm.cmd run build`; Next.js writes the export to `out/`.

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the final canonical origin before publishing. The current default is `https://dkflowershop.in` and should be confirmed by the owner.

## Routes

- `/` — homepage
- `/shop` — catalogue, search, category filters and sorting
- `/shop/[slug]` — static product detail pages
- `/services`, `/about`, `/contact`, `/cart`
- `/sitemap.xml`, `/robots.txt`

Product data and indicative prices are in `src/data/products.ts`. Business details, including the map coordinates, are centralized in `src/config/business.ts`. Only product and service images referenced by the site are stored under `public/images/` and committed to GitHub. The separate local `images/` upload folder and the standalone design prototype are excluded from the repository.

Opening hours are deliberately not published as verified. Delivery areas are listed for enquiry, without a delivery guarantee. The cart is stored in the browser; WhatsApp is used to send an enquiry, and this site does not collect payments or confirm orders.
