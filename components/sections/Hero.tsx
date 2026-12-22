import { Logo } from "../ui/Logo";
import { TelegramButton } from "../ui/TelegramButton";
import { CoinFlick } from "./CoinFlick";

export function Hero() {
  return (
    <section className="relative h-[max(640px,62.5vw)] max-h-[1100px] overflow-hidden bg-ink text-bone max-wide:h-[820px]">
      <CoinFlick />

      <header className="absolute inset-x-0 top-0 z-2 flex px-[5vw] py-7">
        <a href="#top" aria-label="Flicks home">
          <Logo className="w-[150px]" />
        </a>
      </header>

      <div className="focus-ink absolute right-0 bottom-0 flex w-[23.5vw] min-w-[300px] flex-col gap-5 bg-pink p-7 text-ink max-wide:left-0 max-wide:w-auto">
        <div>
          <p className="text-[34px] leading-[1.02] font-[850] tracking-[-0.035em]">
            Spend crypto like naira.
          </p>
          <p className="mt-3 text-lg leading-[1.35] font-[550]">
            No P2P. No cashing out first. Just a Telegram chat.
          </p>
        </div>
        <TelegramButton />
      </div>
    </section>
  );
}
