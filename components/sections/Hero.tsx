import { WAITLIST_OPEN } from "@/lib/waitlist";
import { Logo } from "../ui/Logo";
import { TelegramButton } from "../ui/TelegramButton";
import { WaitlistForm } from "../ui/WaitlistForm";
import { CoinFlick } from "./CoinFlick";

export function Hero() {
  return (
    <section className="relative h-[clamp(500px,40vw,720px)] overflow-hidden bg-ink text-bone max-wide:h-[820px]">
      <CoinFlick>
        <div
          data-card
          data-enter
          className="focus-ink absolute right-0 bottom-0 flex w-[300px] flex-col gap-5 bg-pink p-7 text-ink max-wide:left-0 max-wide:w-auto wide:gap-4 wide:p-6"
        >
          <div>
            <p className="text-[34px] wide:text-[26px] leading-[1.02] font-[850] tracking-[-0.035em]">
              Spend crypto like naira.
            </p>
            <p className="mt-3 text-lg wide:mt-2 wide:text-base leading-[1.35] font-[550]">
              {WAITLIST_OPEN
                ? "No P2P. No cashing out first. Coming soon on Telegram."
                : "No P2P. No cashing out first. Just a Telegram chat."}
            </p>
          </div>
          {WAITLIST_OPEN ? <WaitlistForm /> : <TelegramButton />}
        </div>
      </CoinFlick>

      <header className="absolute inset-x-0 top-0 z-2 flex px-[5vw] py-7">
        <a href="#top" aria-label="Flicks home">
          <Logo className="w-[150px] wide:w-[120px]" />
        </a>
      </header>
    </section>
  );
}
