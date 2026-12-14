# NOOLAM — Kanchipuram Silk Saree Website

<p>
<img src="screenshots/01-hero.png" width="49%">
<img src="screenshots/02-six-moods.png" width="49%">
<img src="screenshots/03-try-the-look.png" width="49%">
<img src="screenshots/04-pick-a-silk.png" width="49%">
<img src="screenshots/05-the-rack.png" width="49%">
<img src="screenshots/06-rack-saree-detail.png" width="49%">
<img src="screenshots/07-rack-blouse-detail.png" width="49%">
<img src="screenshots/08-muse-film.png" width="49%">
<img src="screenshots/09-muse-reels.png" width="49%">
<img src="screenshots/10-bridal.png" width="49%">
</p>

Prompts: [PROMPTS.md](PROMPTS.md) · Process: [HOW-WE-MADE.md](HOW-WE-MADE.md)


## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where things are

| | |
| --- | --- |
| `app/` | Layout, page and the shared house style (`globals.css`) |
| `components/` | One component and one CSS module per section |
| `lib/data.ts` | Every product, price, look, reel and bridal saree |
| `lib/catalog.ts` | Shop catalogue built from `data.ts`: categories, slugs, shipping charges, coupons |
| `components/Store.tsx` | Bag, wishlist, demo account, addresses and orders, saved in the browser |
| `lib/useCarousel.ts` | The drag carousel shared by Look, Silk, Reels and Bridal |
| `public/images`, `public/video` | Imagery and films |

## Pages

| Route | Page |
| --- | --- |
| `/` | Home (the showcase sections) |
| `/shop`, `/shop/[category]` | All pieces and the seven categories, with filters and sorting |
| `/product/[slug]` | Product details, sizes, pincode check, "Complete the look" |
| `/search`, `/wishlist`, `/cart`, `/checkout`, `/order/[id]` | Shopping flow |
| `/login`, `/register`, `/forgot-password` | Demo accounts |
| `/account`, `/account/orders`, `/account/addresses` | Profile, order history, address book |
| `/track-order` | Order lookup by number and email |
| `/about`, `/contact` | Our story, contact form and store details |
| `/faq`, `/shipping-returns`, `/size-guide`, `/care-guide` | Help |
| `/terms`, `/privacy-policy` | Legal (sample text) |

## This is a demo store

There is no server or database. Accounts, addresses, the bag and orders are kept in the visitor's browser (`localStorage`).
No payment is taken, no email is sent, and passwords are never stored. Before taking real orders you'd need a backend,
real authentication, a payment gateway (for example Razorpay), and policies checked by a lawyer.
Set `NEXT_PUBLIC_SITE_URL` to the live address so the sitemap and share links use it.

## Imagery is placeholder

The photos were recovered from the screenshots above and upscaled. The film and the five reels are slow camera moves over those
stills with a synthesised tanpura track, not real footage. To use originals, save them under the same file names. If a reel's
length changes, update its `seconds` in `lib/data.ts`.
