import Image from "next/image";
import phone from "@/public/landing/telegram-phone.webp";

export function TelegramChat() {
  return (
    <section className="relative bg-pink-cloth">
      <Image
        src={phone}
        alt="A phone lying on pink adire cloth. The Flicks chat on Telegram shows that 24,500 naira landed with Iya Basira Foods."
        sizes="(max-width: 980px) 980px, 100vw"
        className="h-[clamp(560px,69.4vw,1100px)] w-full object-cover object-[82%_50%] max-wide:h-[500px]"
      />
      <div className="absolute bottom-0 left-0 w-[41vw] bg-bone p-[clamp(28px,3.4vw,54px)] max-wide:static max-wide:w-full">
        <h2 className="loud text-chat leading-[.92]">
          If you can chat, you can pay.
        </h2>
        <p className="mt-[22px] max-w-[440px] text-[21px]">
          Type it like you would tell a friend. Nothing to download. Our own app
          is coming soon.
        </p>
      </div>
    </section>
  );
}
