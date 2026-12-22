export function Problem() {
  return (
    <section className="bg-pink px-[5vw] py-[clamp(72px,9vw,140px)]">
      <h2>
        <span className="mb-[clamp(24px,3vw,44px)] block text-lead leading-[1.2] font-bold tracking-[-0.02em]">
          To spend your crypto, you used to
        </span>
        <span className="loud block text-struck leading-[1.04]">
          <s className="struck">sell on P2P,</s>
          <br />
          <s className="struck">wait for alert,</s>
          <br />
          <s className="struck">then go and pay.</s>
          <br />
          <span className="mt-[.14em] ml-[-.06em] inline-block rounded-[.16em] bg-ink px-[.16em] pt-[.02em] pb-[.12em] text-bone">
            Now you flick it.
          </span>
        </span>
      </h2>
      <p className="mt-[clamp(32px,4vw,60px)] max-w-[680px] text-[clamp(20px,1.8vw,26px)] leading-[1.4] font-[550]">
        You approve in USDC. They get naira in their normal bank account. You
        never have to cash out first.
      </p>
    </section>
  );
}
