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

export default function LandingPage() {
  return (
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
  );
}
