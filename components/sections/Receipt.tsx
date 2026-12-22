import Image from "next/image";
import receipt from "@/public/landing/receipt.webp";

export function Receipt() {
  return (
    <section className="bg-pink wide:grid wide:grid-cols-2 wide:items-center">
      <div className="overflow-hidden h-[640px] w-full wide:h-[clamp(400px,38.2vw,680px)]">
        <Image
          data-drift
          src={receipt}
          alt="A long paper receipt. She gets 24,500 naira, our fee is 100 naira, you pay 24,600 naira, which is 16.40 USDC."
          sizes="(max-width: 980px) 980px, 50vw"
          className="size-full object-cover object-[22%_50%]"
        />
      </div>
      <div className="px-5 pt-9 pb-16 wide:px-[5vw] wide:py-10">
        <h2 data-letters className="loud text-receipt leading-[.9] max-wide:text-[64px] max-wide:leading-[.92]">
          Every naira, before you flick.
        </h2>
        <p data-reveal className="mt-5 font-[550] wide:max-w-[430px] wide:text-lg">
          The rate, our fee and the total, on one receipt. If the rate changes
          before you approve, we ask you again.
        </p>
      </div>
    </section>
  );
}
