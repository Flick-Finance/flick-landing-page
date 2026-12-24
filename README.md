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
  NavBar.tsx         The bar and the phone menu
  ScrollMotion.tsx   Everything that moves on scroll
  sections/          One component per band of the page
  ui/                Logo and the Telegram button
lib/
  content.ts         Lists, example numbers and links
  gsap.ts            GSAP and its plugins, registered once
public/landing/      Photos
```

Only `NavBar`, `CoinFlick`, `SayIt`, `ScrollMotion` and `WaitlistForm` are Client
Components.

## Before launch

Search for `TODO before launch` in `lib/content.ts`:

- `TELEGRAM_URL` is `null`, so the buttons say "Coming soon on Telegram". Set it
  to the bot's link and they become "Open in Telegram" links.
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

## Motion

All motion is [GSAP](https://gsap.com), set up once in `lib/gsap.ts`.

- `CoinFlick` is the hero. The coin is one cut-out picture on both faces of a
  stack of flat layers in CSS 3D, so it has an edge mid-spin. It leans toward
  the pointer, and scrolling grows it until its pink fills the screen. The
  scroll length lives in `.hero-track` in `app/globals.css`.
- `SayIt` loops a payment: a coin leaves the stack as $ and lands as ₦.
- `YourTurn` is the closing coin. Pressing it throws $ and ₦ coins with GSAP's
  Physics2DPlugin.
- `CookieNote` is a notice for the site's only cookie (`flicks-note`, one year),
  which remembers the note was closed. Before adding analytics or ads, turn it
  into a real yes/no choice.
- `NavBar` hides on the way down, returns on the way up and marks the section
  on screen. On phones its menu opens as a circle.
- `Object3D` shows a turning 3D object: a sheet of 16 views (`3d-*.webp`,
  rendered in Blender) that `ScrollMotion` steps through as you scroll.
- `ScrollMotion` handles everything on scroll. Sections opt in with attributes
  such as `data-reveal`; the list is at the top of that file.
- `data-enter` hides the hero until GSAP starts. It shows itself after 4s if the
  script never loads.

Visitors who ask for reduced motion get the finished page, standing still. The
coin still flips if they press the headline.

## Waitlist

Until `TELEGRAM_URL` is set, visitors can leave an email. `app/actions.ts` checks
it and `lib/waitlist.ts` saves it in Upstash Redis, in a sorted set called
`waitlist` scored by join time.

To turn it on, add **Upstash for Redis** to the Vercel project from the
Marketplace, then redeploy. That sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
If you give the variables a custom prefix, rename them back to these.
Without them the page says "Coming soon on Telegram" and shows no form.

To read the list, open the database's CLI in Upstash and run
`ZRANGE waitlist 0 -1 WITHSCORES`. `ZCARD waitlist` counts it.
