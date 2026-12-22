import Image from "next/image";
import nineCoins from "@/public/landing/nine-coins.webp";
import { TelegramButton } from "../ui/TelegramButton";

export function Closing() {
  return (
    <section className="focus-ink relative overflow-hidden bg-pink pt-[clamp(30px,3vw,50px)]">
      {/* Never narrower than 640px: a phone crops both ends evenly. */}
      <Image
        src={nineCoins}
        alt=""
        sizes="(max-width: 640px) 640px, 100vw"
        className="ml-[min(0px,calc((100vw-640px)/2))] w-[max(100%,640px)] max-w-none"
      />
      <div className="relative mt-[clamp(-300px,-15vw,-40px)] flex flex-wrap items-end justify-between gap-8 px-[5vw] pb-[clamp(48px,5vw,80px)]">
        <h2 className="loud text-turn whitespace-nowrap">Your turn.</h2>
        <TelegramButton size="lg" />
      </div>
    </section>
  );
}
