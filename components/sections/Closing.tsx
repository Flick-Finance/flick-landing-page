import { WAITLIST_OPEN } from "@/lib/waitlist";
import { TelegramButton } from "../ui/TelegramButton";
import { WaitlistForm } from "../ui/WaitlistForm";
import { YourTurn } from "./YourTurn";

export function Closing() {
  return (
    <section
      id="join"
      className="focus-ink relative z-1 flex min-h-[min(100svh,860px)] flex-col items-center justify-center gap-[clamp(40px,7svh,72px)] overflow-hidden rounded-b-[clamp(32px,5vw,72px)] bg-pink px-[5vw] py-24 text-center"
    >
      <YourTurn />
      <div data-reveal className="flex w-full max-w-[420px] flex-col items-center gap-5">
        {WAITLIST_OPEN ? (
          <>
            <p className="text-lg leading-[1.35] font-[650]">
              Coming soon on Telegram. Leave your email and we will write when it
              opens.
            </p>
            <WaitlistForm size="lg" />
          </>
        ) : (
          <TelegramButton size="lg" />
        )}
      </div>
    </section>
  );
}
