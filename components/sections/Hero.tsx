import { WAITLIST_OPEN } from "@/lib/waitlist";
import { TelegramButton } from "../ui/TelegramButton";
import { WaitlistForm } from "../ui/WaitlistForm";
import { CoinFlick } from "./CoinFlick";

export function Hero() {
  return (
    <CoinFlick>
      <p className="mb-4 text-[clamp(20px,5.4vw,24px)] leading-[1.15] font-[800] tracking-[-0.03em]">
        Spend crypto like naira.
        <span className="block text-bone/75">
          {WAITLIST_OPEN ? "Coming soon on Telegram." : "Right from Telegram."}
        </span>
      </p>
      {WAITLIST_OPEN ? <WaitlistForm /> : <TelegramButton tone="pink" />}
    </CoinFlick>
  );
}
