import type { StaticImageData } from "next/image";
import bridge from "@/public/landing/bridge.webp";
import lend from "@/public/landing/lend.webp";
import pool from "@/public/landing/pool.webp";

/**
 * Lists and settings for the landing page. One-off headlines live in the
 * section that sets them, because their line breaks are part of the design.
 */

/**
 * TODO before launch: set this to the bot, e.g. "https://t.me/<bot>". While it
 * is null the buttons read "Coming soon on Telegram" and are not links.
 */
export const TELEGRAM_URL: string | null = null;

/* ── Say it ────────────────────────────────────────────────────────────── */

export const traders = ["Iya Basira", "Chidi Phones", "Mama Tolu", "Adaeze"];

/** Naira. */
export const amounts = [4_500, 24_500, 60_000];

/** Illustrative only; the page says so. They match the receipt photo. */
export const EXAMPLE_FEE = 100;
export const EXAMPLE_RATE = 1_500;

/* ── Where the money is ────────────────────────────────────────────────── */

export type Status = {
  word: string;
  body: string;
  tone: "bone" | "pink" | "positive" | "attention";
};

export const statuses: Status[] = [
  {
    word: "Waiting",
    body: "Nothing moves until you say yes with your face or fingerprint.",
    tone: "bone",
  },
  {
    word: "Flying",
    body: "It is on its way. Close the chat, we will message you.",
    tone: "pink",
  },
  {
    word: "Landed",
    body: "They have the naira. You have a receipt to forward.",
    tone: "positive",
  },
  {
    word: "Did not go",
    body: "We tell you where your money is before anything else.",
    tone: "attention",
  },
];

/* ── DeFi, after launch ────────────────────────────────────────────────── */

export type DefiProduct = {
  name: string;
  body: string;
  image: StaticImageData;
  tone: "indigo-deep" | "pink" | "indigo";
};

export const defiProducts: DefiProduct[] = [
  {
    name: "Bridge",
    body: "Your USDC is on another network? Bring it over. Arbitrum first, then Base.",
    image: bridge,
    tone: "indigo-deep",
  },
  {
    name: "Lend",
    body: "Put spare USDC to work. Rates move and you can lose money. You see the risk first.",
    image: lend,
    tone: "pink",
  },
  {
    name: "Pool",
    body: "Add to a trading pool and share its fees. What you put in can go down as well as up.",
    image: pool,
    tone: "indigo",
  },
];

/* ── Questions ─────────────────────────────────────────────────────────── */

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Do I have to sell my crypto first?",
    // TODO before launch: name the payout partner.
    a: "No. You approve one payment in USDC. Our payout partner pays them in naira.",
  },
  { q: "Which crypto can I spend?", a: "USDC to start with." },
  {
    q: "Does Flicks hold my crypto?",
    a: "No. It stays in your own wallet until you say yes to a payment.",
  },
  {
    q: "Does the business need Flicks?",
    a: "No. They get naira in their normal bank account.",
  },
  {
    q: "What does it cost?",
    // TODO before launch: add the launch fee.
    a: "You see the rate and our fee before every payment.",
  },
  { q: "Is it on WhatsApp?", a: "Not yet. We are starting with Telegram." },
];

/* ── Footer ────────────────────────────────────────────────────────────── */

/** TODO before launch: these pages do not exist yet. */
export const footerLinks = [
  { label: "Terms", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Contact", href: "#" },
];
