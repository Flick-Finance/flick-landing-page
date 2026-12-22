export function Problem() {
  return (
    <section className="bg-pink px-[5vw] py-[clamp(72px,9vw,140px)] wide:py-[clamp(56px,5vw,84px)]">
      <h2 data-strikes>
        <span className="mb-6 block text-lead leading-[1.2] font-bold tracking-[-0.02em]">
          To spend your crypto, you used to
        </span>
        <span className="loud block text-struck leading-[1.04]">
          <s className="struck">sell on P2P,</s>
          <br />
          <s className="struck">wait for alert,</s>
          <br />
          <s className="struck">then go and pay.</s>
          <br />
          <span
            data-punch
            className="mt-[.14em] ml-[-.06em] inline-block rounded-[.16em] bg-ink px-[.16em] pt-[.02em] pb-[.12em] text-bone"
          >
            Now you flick it.
          </span>
        </span>
      </h2>
      <p data-reveal className="mt-8 max-w-[680px] text-xl leading-[1.4] font-[550]">
        You approve in USDC. They get naira in their normal bank account. You
        never have to cash out first.
      </p>
    </section>
  );
}
