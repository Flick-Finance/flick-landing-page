# Flicks landing page

Marketing site for Flicks: spend crypto like naira, from a Telegram chat. You
approve in USDC, the other person gets naira in their normal bank account.

Built with Next.js 16 (App Router, Turbopack) and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | What it does                 |
| --------------- | ---------------------------- |
| `npm run dev`   | Dev server with Fast Refresh |
| `npm run build` | Production build             |
| `npm run start` | Serve the production build   |
| `npm run lint`  | ESLint                       |

## Where things live

```
app/
  globals.css        Brand tokens as a Tailwind @theme, plus base CSS
  fonts.ts           Geologica, self-hosted through next/font
  layout.tsx         Root layout: font, metadata, viewport
  page.tsx           Composes the sections in order
components/
  sections/          One component per band of the page
  ui/                Logo and the Telegram button
lib/
  content.ts         Lists, example numbers and links
public/landing/      Photos and the coin animation's frames
```

Only `CoinFlick` and `SayIt` are Client Components.

## Before launch

Search for `TODO before launch` in `lib/content.ts`:

- `TELEGRAM_URL` is a bare `https://t.me/`. Point it at the bot.
- The Terms, Privacy and Contact links go nowhere.
- Two answers need facts: the payout partner's name and the launch fee.

## Design source

The page implements the "Desktop" and "Phone" artboards of the
[Flicks landing page canvas](https://claude.ai/artifact/Jt3vFuhQ38iYP2nz1eGe51).

- Pink is never a text colour on light grounds, and text on pink is ink.
- Green and orange always come with a word (Landed, Did not go).
- From 981px up, type and photos run at about half the size on the canvas.
- The layout goes to one column at 980px. The Bridge, Lend and Pool panels
  swipe sideways from 700px down.

## The coin

`CoinFlick` draws 26 frames from three sprite sheets (3.4 MB) onto a canvas over
a still photo. The photo shows until the sheets load. Visitors who ask for
reduced motion or reduced data never download them.
