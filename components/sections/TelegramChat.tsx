import Image from "next/image";
import phone from "@/public/landing/telegram-phone.webp";

export function TelegramChat() {
  return (
    <section className="bg-bone wide:grid wide:grid-cols-2 wide:items-center">
      <div className="overflow-hidden h-[500px] w-full wide:order-last wide:h-[clamp(400px,34.7vw,620px)]">
        <Image
          data-drift
          src={phone}
          alt="A phone lying on pink adire cloth. The Flicks chat on Telegram shows that 24,500 naira landed with Iya Basira Foods."
          sizes="(max-width: 980px) 980px, 50vw"
          className="size-full object-cover object-[82%_50%]"
        />
      </div>
      <div className="p-7 wide:px-[5vw]">
        <h2 data-letters className="loud text-chat leading-[.92]">
          If you can chat, you can pay.
        </h2>
        <p data-reveal className="mt-[22px] max-w-[440px] text-[21px] wide:text-lg">
          Type it like you would tell a friend. Nothing to download. Our own app
          is coming soon.
        </p>
      </div>
    </section>
  );
}
