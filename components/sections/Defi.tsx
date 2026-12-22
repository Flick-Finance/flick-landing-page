import Image from "next/image";
import { cn } from "@/lib/cn";
import { defiProducts, type DefiProduct } from "@/lib/content";

const TONE: Record<DefiProduct["tone"], { card: string; badge: string }> = {
  "indigo-deep": {
    card: "bg-indigo-deep text-bone",
    badge: "bg-bone text-indigo-deep",
  },
  pink: { card: "bg-pink text-ink", badge: "bg-ink text-bone" },
  indigo: { card: "bg-indigo text-bone", badge: "bg-bone text-indigo" },
};

/** What comes after launch. On a phone the three panels swipe sideways. */
export function Defi() {
  return (
    <section id="defi" className="focus-ink bg-bone">
      <div
        role="img"
        data-band
        aria-label="Dark blue adire pattern"
        className="h-[clamp(130px,16.7vw,260px)] wide:h-[clamp(80px,8vw,130px)] bg-[url(/landing/adire-band.webp)] bg-[length:auto_100%] bg-repeat-x"
      />

      <div className="grid grid-cols-[minmax(0,7fr)_minmax(0,4fr)] items-end gap-[clamp(28px,6vw,100px)] px-[5vw] pt-[clamp(64px,8vw,130px)] pb-[clamp(44px,5vw,80px)] wide:pt-[clamp(56px,5vw,84px)] wide:pb-10 max-wide:grid-cols-1">
        <h2 data-letters className="loud text-sit leading-[.88]">Don’t let it sit.</h2>
        <p data-reveal className="text-[21px] wide:text-lg">
          Paying people is only the start. After launch, the crypto you are not
          spending can move and work, in the same chat.
        </p>
      </div>

      {/* Focusable so the sideways scroll works from the keyboard. */}
      <div
        data-reveal-group
        tabIndex={0}
        role="group"
        aria-label="Coming soon: Bridge, Lend and Pool"
        className="grid grid-cols-3 wide:max-w-[1440px] wide:gap-5 wide:px-[5vw] -outline-offset-4! max-tablet:snap-x max-tablet:snap-mandatory max-tablet:grid-cols-[repeat(3,min(84vw,420px))] max-tablet:overflow-x-auto max-tablet:[scrollbar-width:none]"
      >
        {defiProducts.map(({ name, body, image, tone }) => (
          <article
            key={name}
            className={cn(
              "group relative flex min-h-[600px] wide:h-[clamp(470px,38.5vw,555px)] wide:min-h-0 wide:rounded-[20px] flex-col justify-between overflow-hidden p-6 max-wide:min-h-[700px] max-tablet:min-h-[620px] max-tablet:snap-start",
              TONE[tone].card,
            )}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(max-width: 700px) 84vw, (max-width: 1440px) 34vw, 440px"
              className="object-cover object-[50%_40%] transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105"
            />
            <h3 className="loud relative text-defi leading-[.9]">{name}</h3>
            <div className="relative">
              <p
                className={cn(
                  "mb-3.5 inline-block rounded-full px-3.5 py-1.5 text-base wide:text-sm font-bold",
                  TONE[tone].badge,
                )}
              >
                Coming soon
              </p>
              <p className="max-w-[400px] text-xl wide:text-base leading-[1.4] font-[550] text-balance">
                {body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
