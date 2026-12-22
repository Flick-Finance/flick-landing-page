"use client";

import { useState } from "react";
import { amounts, EXAMPLE_FEE, EXAMPLE_RATE, traders } from "@/lib/content";

const naira = (value: number) => `₦${value.toLocaleString("en-US")}`;

const PICK =
  "rounded-[.22em] bg-pink px-[.16em] pt-[.04em] pb-[.1em] text-left leading-none tracking-[inherit] transition-transform duration-180 hover:scale-102 hover:-rotate-[1.5deg]";

/** The product in one sentence. Press a pink word to change it. */
export function SayIt() {
  const [amountIndex, setAmountIndex] = useState(1);
  const [traderIndex, setTraderIndex] = useState(0);

  const amount = amounts[amountIndex];
  const trader = traders[traderIndex];

  return (
    <section className="focus-ink bg-bone px-[5vw] py-[clamp(72px,8vw,130px)] wide:py-[clamp(56px,5vw,84px)]">
      <h2 className="loud text-say leading-[1.1]">
        Send{" "}
        <button
          type="button"
          onClick={() => setAmountIndex((amountIndex + 1) % amounts.length)}
          aria-label={`Amount, ${naira(amount)}. Press to change.`}
          className={PICK}
        >
          {naira(amount)}
        </button>{" "}
        to{" "}
        <button
          type="button"
          onClick={() => setTraderIndex((traderIndex + 1) % traders.length)}
          aria-label={`Trader, ${trader}. Press to change.`}
          className={PICK}
        >
          {trader}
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
