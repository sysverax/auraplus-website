# Aura+ website

Next.js (App Router), React and TypeScript. The opening uses three.js.

## Run it on your computer
```
npm install
npm run dev
```
Then open http://localhost:3000. The QR page is http://localhost:3000/connect

## Put it online
`npm run build` writes the finished site to `out/`. Upload the contents of `out/` to any web host, or connect the repository to a host that supports Next.js.

## Where things are
- `lib/site.ts` phone, email, address, social links, services and film details. Change text here first.
- `public/aura-plus.vcf` the "Save contact" card. Update it with `lib/site.ts`.
- `app/page.tsx` home page, built from `components/`
- `app/connect/` page for the event QR
- `lib/opening.js` star, logo and film animation
- `lib/shapes.ts` flat star, folds and logo
- `app/globals.css` styles. Colours are at the top.
- `brand/` logo and QR files

`RENZO AD.mp4` is the 590 MB master film. Git ignores it. Do not upload it.
