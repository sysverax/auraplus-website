import { networkInterfaces } from 'node:os';
import type { NextConfig } from 'next';

// `npm run dev` only: lets the "Network" address work too, for example on a phone.
// Without this, Next blocks its scripts there and the opening stays black.
const ownAddresses = Object.values(networkInterfaces()).flatMap((list) => list ?? []).filter((a) => a.family === 'IPv4').map((a) => a.address);

// Static export: `npm run build` writes a plain site to /out that any host can serve.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  allowedDevOrigins: ownAddresses,
  turbopack: { root: __dirname },
};

export default config;
