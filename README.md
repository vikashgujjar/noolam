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
| `lib/useCarousel.ts` | The drag carousel shared by Look, Silk, Reels and Bridal |
| `public/images`, `public/video` | Imagery and films |

## Imagery is placeholder

The photos were recovered from the screenshots above and upscaled. The film and the five reels are slow camera moves over those
stills with a synthesised tanpura track, not real footage. To use originals, save them under the same file names. If a reel's
length changes, update its `seconds` in `lib/data.ts`.
