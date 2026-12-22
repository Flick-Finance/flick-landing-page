"use client";

import { useRef, useState } from "react";
import { amounts, EXAMPLE_FEE, EXAMPLE_RATE, traders } from "@/lib/content";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const naira = (value: number) => `₦${value.toLocaleString("en-US")}`;

const PICK =
  "rounded-[.22em] bg-pink px-[.16em] pt-[.04em] pb-[.1em] text-left leading-none tracking-[inherit] transition-transform duration-180 hover:scale-102 hover:-rotate-[1.5deg]";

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

/** The product in one sentence. Press a pink word to change it. */
export function SayIt() {
  const [amountIndex, setAmountIndex] = useState(1);
  const [traderIndex, setTraderIndex] = useState(0);

  const amount = amounts[amountIndex];
  const trader = traders[traderIndex];

  return (
    <section id="how-it-works" className="focus-ink bg-bone px-[5vw] py-[clamp(72px,8vw,130px)] wide:py-[clamp(56px,5vw,84px)]">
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
        to{" "}
        <button
          type="button"
          onClick={() => setTraderIndex((traderIndex + 1) % traders.length)}
          aria-label={`Trader, ${trader}. Press to change.`}
          className={PICK}
        >
          <Swap value={trader} />
        </button>
        .
      </h2>

      <div
        aria-live="polite"
        className="mt-11 grid grid-cols-3 gap-7 border-t-3 border-ink pt-7 text-[22px] wide:text-xl leading-[1.3] font-semibold max-wide:grid-cols-1"
      >
        <p>They get {naira(amount)} in naira.</p>
        <p>Our fee is {naira(EXAMPLE_FEE)}.</p>
        <p>You spend {((amount + EXAMPLE_FEE) / EXAMPLE_RATE).toFixed(2)} USDC.</p>
      </div>
      <p className="mt-7 text-base text-muted">
        Press the pink words to change them. Example rate and fee.
      </p>
    </section>
  );
}
