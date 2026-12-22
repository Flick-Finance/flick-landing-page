import Image from "next/image";
import { WAITLIST_OPEN } from "@/lib/waitlist";
import nineCoins from "@/public/landing/nine-coins.webp";
import { TelegramButton } from "../ui/TelegramButton";
import { WaitlistForm } from "../ui/WaitlistForm";

export function Closing() {
  return (
    <section id="join" className="focus-ink relative overflow-hidden bg-pink pt-[clamp(30px,3vw,50px)]">
      {/* Below 981px, never narrower than 640px: a phone crops both ends evenly.
          Above, half width and flush right, where the last coin is cut off. */}
      <Image
        data-coins
        src={nineCoins}
        alt=""
        sizes="(max-width: 640px) 640px, (max-width: 980px) 100vw, 50vw"
        className="ml-[min(0px,calc((100vw-640px)/2))] w-[max(100%,640px)] max-w-none wide:ml-auto wide:w-1/2"
      />
      <div className="relative mt-[clamp(-300px,-15vw,-40px)] wide:mt-[-9vw] flex flex-wrap items-end justify-between gap-8 px-[5vw] pb-[clamp(48px,5vw,80px)]">
        <h2 data-letters className="loud text-turn whitespace-nowrap">Your turn.</h2>
        {WAITLIST_OPEN ? (
          <div className="w-full max-w-[400px]">
            <p className="mb-4 text-lg leading-[1.35] font-[550] wide:text-base">
              Coming soon on Telegram. Leave your email and we will write when it
              opens.
            </p>
            <WaitlistForm size="lg" />
          </div>
        ) : (
          <TelegramButton size="lg" />
        )}
      </div>
    </section>
  );
}
