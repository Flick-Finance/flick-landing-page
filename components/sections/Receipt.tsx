import Image from "next/image";
import receipt from "@/public/landing/receipt.webp";

export function Receipt() {
  return (
    <section className="relative bg-pink">
      <Image
        src={receipt}
        alt="A long paper receipt. She gets 24,500 naira, our fee is 100 naira, you pay 24,600 naira, which is 16.40 USDC."
        sizes="(max-width: 980px) 980px, 100vw"
        className="h-[clamp(620px,68vw,1120px)] w-full object-cover object-[22%_50%] max-wide:h-[640px]"
      />
      <div className="absolute top-[clamp(0px,8vw,130px)] right-[5vw] w-[40vw] p-5 max-wide:static max-wide:w-auto max-wide:pt-9 max-wide:pb-16">
        <h2 className="loud text-receipt leading-[.9] max-wide:text-[64px] max-wide:leading-[.92]">
          Every naira, before you flick.
        </h2>
        <p className="mt-7 max-w-[430px] text-[22px] font-[550] max-wide:mt-5 max-wide:max-w-none max-wide:text-[19px]">
          The rate, our fee and the total, on one receipt. If the rate changes
          before you approve, we ask you again.
        </p>
      </div>
    </section>
  );
}
