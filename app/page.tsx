import { CookieNote } from "@/components/CookieNote";
import { NavBar, type NavAction } from "@/components/NavBar";
import { ScrollMotion } from "@/components/ScrollMotion";
import { Closing } from "@/components/sections/Closing";
import { Defi } from "@/components/sections/Defi";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Receipt } from "@/components/sections/Receipt";
import { Safety } from "@/components/sections/Safety";
import { SayIt } from "@/components/sections/SayIt";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Statuses } from "@/components/sections/Statuses";
import { TelegramChat } from "@/components/sections/TelegramChat";
import { TELEGRAM_URL } from "@/lib/content";
import { WAITLIST_OPEN } from "@/lib/waitlist";

/** The bar's button follows what a visitor can actually do today. */
const action: NavAction = TELEGRAM_URL
  ? { label: "Open in Telegram", href: TELEGRAM_URL }
  : WAITLIST_OPEN
    ? { label: "Notify me", href: "#join" }
    : { label: "Coming soon", href: null };

export default function LandingPage() {
  return (
    <>
      <NavBar action={action} />
      <ScrollMotion>
        <main>
          <Hero />
          <Problem />
          <SayIt />
          <TelegramChat />
          <Statuses />
          <Receipt />
          <Defi />
          <Safety />
          <Closing />
        </main>
        <SiteFooter />
      </ScrollMotion>
      <CookieNote />
    </>
  );
}
