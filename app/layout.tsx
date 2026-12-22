import type { Metadata, Viewport } from "next";
import { geologica } from "./fonts";
import "./globals.css";

const title = "Flicks: spend crypto like naira";
const description =
  "Pay anyone in Nigeria from your crypto, in a Telegram chat. You approve in USDC, they get naira in their normal bank account.";

export const metadata: Metadata = {
  title: { default: title, template: "%s · Flicks" },
  description,
  applicationName: "Flicks",
  openGraph: { type: "website", siteName: "Flicks", title, description },
};

export const viewport: Viewport = {
  themeColor: "#070E14",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geologica.variable}>
      <body>{children}</body>
    </html>
  );
}
