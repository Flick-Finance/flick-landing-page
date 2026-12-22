"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { amounts, EXAMPLE_FEE, EXAMPLE_RATE, traders } from "@/lib/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import flatCoin from "@/public/landing/3d-flat.webp";
import flipCoin from "@/public/landing/3d-flip.webp";
import { frameTransform, Object3D } from "../ui/Object3D";

const naira = (value: number) => `₦${value.toLocaleString("en-US")}`;

const PICK =
  "rounded-[.22em] bg-pink px-[.16em] pt-[.04em] pb-[.1em] leading-none whitespace-nowrap tracking-[inherit] transition-transform duration-180 hover:scale-102 hover:-rotate-[1.5deg]";

/** Coins on the stack for each amount: more money, taller stack. */
const STACK = [2, 4, 7];

/** Two and a half turns, so the coin leaves as dollars and lands as naira. */
const FLIP_FRAMES = 40;

/** Rolls the new word in when it changes, but not on first paint. */
function Swap({ value }: { value: string }) {
  const word = useRef<HTMLSpanElement>(null);
  const shown = useRef(value);

  useGSAP(
    () => {
      if (shown.current === value) return;
      shown.current = value;
      if (!matchMedia(MOTION_OK).matches) return;
      gsap.fromTo(
        word.current,
        { yPercent: 45, rotationX: -70, opacity: 0 },
        {
          yPercent: 0,
          rotationX: 0,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.8)",
          transformPerspective: 600,
        },
      );
    },
    { dependencies: [value] },
  );

  return (
    <span ref={word} className="inline-block">
      {value}
    </span>
  );
}

/**
 * The product in one sentence and one picture. Press a pink word to change it:
 * the stack grows with the amount, and the thing on the right is what that
 * person sells.
 */
export function SayIt() {
  const [amountIndex, setAmountIndex] = useState(1);
  const [traderIndex, setTraderIndex] = useState(0);
  const scene = useRef<HTMLDivElement>(null);

  const amount = amounts[amountIndex];
  const trader = traders[traderIndex];
  const usdc = ((amount + EXAMPLE_FEE) / EXAMPLE_RATE).toFixed(2);
  const coins = STACK[amountIndex];

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const view = { frame: 0 };
        const sheet = scene.current?.querySelector<HTMLElement>("[data-flyer] img");

        gsap
          .timeline({
            repeat: -1,
            repeatDelay: 1.4,
            scrollTrigger: {
              trigger: scene.current,
              start: "top 80%",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          })
          .from("[data-coin]", {
            y: -90,
            opacity: 0,
            duration: 0.4,
            ease: "bounce.out",
            stagger: 0.07,
          })
          .set("[data-flyer]", { opacity: 1 }, ">0.15")
          .set("[data-coin]:last-of-type", { opacity: 0 }, "<")
          .fromTo(
            "[data-flyer]",
            { scale: 0.8 },
            {
              motionPath: {
                path: "#pay-arc",
                align: "#pay-arc",
                alignOrigin: [0.5, 0.5],
              },
              scale: 1.1,
              duration: 1.25,
              ease: "power1.inOut",
            },
            "<",
          )
          .fromTo(
            view,
            { frame: 0 },
            {
              frame: FLIP_FRAMES,
              duration: 1.25,
              // Slows into the last turn, so the ₦ is showing before it lands.
              ease: "sine.out",
              onUpdate: () => {
                if (sheet) {
                  sheet.style.transform = frameTransform(
                    Math.round(view.frame) % 16,
                  );
                }
              },
            },
            "<",
          )
          .to("[data-flyer]", { scale: 0, duration: 0.25, ease: "power2.in" }, ">0.45")
          .fromTo(
            "[data-receiver]",
            { scaleX: 1.12, scaleY: 0.86 },
            {
              scaleX: 1,
              scaleY: 1,
              duration: 0.9,
              ease: "elastic.out(1.1, 0.35)",
              transformOrigin: "50% 100%",
              immediateRender: false,
            },
            ">-0.05",
          )
          .fromTo(
            "[data-got]",
            { scale: 1.25 },
            { scale: 1, duration: 0.6, ease: "back.out(3)", immediateRender: false },
            "<",
          );
      });
    },
    { scope: scene, dependencies: [coins, traderIndex], revertOnUpdate: true },
  );

  return (
    <section
      id="how-it-works"
      className="focus-ink overflow-hidden bg-bone px-[5vw] py-[clamp(72px,8vw,130px)] text-center wide:py-[clamp(64px,6vw,100px)]"
    >
      <h2 data-reveal className="loud text-say leading-[1.1]">
        Send{" "}
        <button
          type="button"
          onClick={() => setAmountIndex((amountIndex + 1) % amounts.length)}
          aria-label={`Amount, ${naira(amount)}. Press to change.`}
          className={PICK}
        >
          <Swap value={naira(amount)} />
        </button>{" "}
        <br className="wide:hidden" />
        to{" "}
        <button
          type="button"
          onClick={() => setTraderIndex((traderIndex + 1) % traders.length)}
          aria-label={`Trader, ${trader.name}. Press to change.`}
          className={PICK}
        >
          <Swap value={trader.name} />
        </button>
        .
      </h2>

      <p aria-live="polite" className="sr-only">
        You spend {usdc} USDC, with our {naira(EXAMPLE_FEE)} fee inside.{" "}
        {trader.name} gets {naira(amount)}.
      </p>

      <div
        ref={scene}
        aria-hidden="true"
        className="relative mx-auto mt-12 aspect-[1000/760] max-w-[1080px] wide:mt-10 wide:aspect-[1000/390]"
      >
        <svg
          viewBox="0 0 1000 390"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <path
            id="pay-arc"
            d="M175 150C330 -40 640 -40 835 165"
            fill="none"
            stroke="currentColor"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="1 14"
            vectorEffect="non-scaling-stroke"
            className="text-ink/35"
          />
        </svg>

        <div className="absolute bottom-0 left-[1%] flex w-[36%] flex-col items-center gap-5 wide:w-[30%]">
          {/* A stack: each coin sits a little higher than the one before. */}
          <div className="relative aspect-[1/.62] w-[76%] wide:w-[62%]">
            {Array.from({ length: coins }, (_, i) => (
              <Image
                key={i}
                data-coin
                src={flatCoin}
                alt=""
                sizes="180px"
                className="absolute bottom-0 left-0 w-full"
                style={{ marginBottom: `${i * 15}%` }}
              />
            ))}
          </div>
          <Tag>{`${usdc} USDC`}</Tag>
        </div>

        <div className="absolute right-0 bottom-0 flex w-[46%] flex-col items-center gap-3 wide:w-[32%]">
          <div data-receiver className="grid w-full">
            {traders.map(({ name, sheet }, i) => (
              <div
                key={name}
                className={cn(
                  "col-start-1 row-start-1 transition-[opacity,scale] duration-300",
                  i !== traderIndex && "scale-60 opacity-0",
                )}
              >
                <Object3D sheet={sheet} />
              </div>
            ))}
          </div>
          <div data-got>
            <Tag tone="positive">{naira(amount)}</Tag>
          </div>
        </div>

        <div
          data-flyer
          className="absolute top-0 left-0 aspect-square w-[21%] overflow-hidden opacity-0 wide:w-[13%]"
        >
          <Image
            src={flipCoin}
            alt=""
            unoptimized
            className="absolute top-0 left-0 size-[400%] max-w-none"
          />
        </div>
      </div>

      <p className="mt-9 text-base text-muted">
        Example rate. {naira(EXAMPLE_FEE)} fee included.
      </p>
    </section>
  );
}

function Tag({ children, tone }: { children: string; tone?: "positive" }) {
  return (
    <span
      className={cn(
        "block rounded-full px-5 py-2 text-[clamp(16px,4.4vw,22px)] leading-tight font-[800] tracking-[-0.02em] whitespace-nowrap",
        tone === "positive" ? "bg-positive text-ink" : "bg-ink text-bone",
      )}
    >
      {children}
    </span>
  );
}
