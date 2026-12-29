# Aura+ website (auraplus.lk)

Next.js App Router, TypeScript, static export. See README.md for the layout.

## Decisions
- Name: Aura+. Colours: black, white, sky blue #0ACAFA.
- Star skill names stay: Branding, Advertising, Video, Design. No captions under the opening animation.
- The logo and fold geometry in `lib/opening.js` and `lib/shapes.ts` are traced from the real logo. Do not change the points.
- three is pinned to 0.128.0. The opening patches its shaders, so do not upgrade it without retesting the whole opening.
- The event QR (`brand/auraplus-qr.svg`) opens https://auraplus.lk/connect. That route must never move. Keep it light, with no 3D.
- Clients: all businesses, small shops to supermarkets and construction.
- Do not invent clients, results or testimonials. Ask.
- `RENZO AD.mp4` is the master film. Never commit or upload it.

## Later
- Replace the Gmail address when hello@auraplus.lk exists (`lib/site.ts` and `public/aura-plus.vcf`).
- Add new projects to `components/Work.tsx`.
