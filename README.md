# A Birthday Surprise

A private romantic birthday experience from Gezahegn to Mihiret.

## Personalize

Edit **`src/config/personal.ts`** — names, messages, love letter, cards, memories, secret surprise, birthday date, and optional music.

- Put photos in `public/photos/` and set `image: "/photos/your-file.jpg"`.
- Put a romantic instrumental at `public/music.mp3` and set `musicSrc: "/music.mp3"`. Leave empty to use the built-in original ambient score. Music never autoplays.

## Run

```bash
npm install
npm run dev
```

## Deploy (Vercel)

```bash
npm run build
```

Connect the folder to Vercel, or run `npx vercel`.
