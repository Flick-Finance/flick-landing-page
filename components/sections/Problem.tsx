import Image from "next/image";
import { pains } from "@/lib/content";
import cross from "@/public/landing/3d-cross.webp";
import { Object3D } from "../ui/Object3D";

/** What Flicks does away with: three objects, each stamped out. */
export function Problem() {
  return (
    <section className="after-hero relative bg-pink px-[5vw] py-[clamp(72px,9vw,140px)] wide:py-[clamp(56px,5vw,84px)]">
      <div className="mb-[clamp(32px,3.4vw,56px)] grid items-end gap-x-[6vw] gap-y-6 wide:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <h2 data-letters className="loud text-sit">
          Now you flick it.
        </h2>
        <p data-reveal className="text-xl leading-[1.4] font-[550] wide:text-lg">
          You approve in USDC. They get naira in their normal bank account. You
          never have to cash out first.
        </p>
      </div>

      <ul className="grid gap-4 tablet:grid-cols-3">
        {pains.map(({ title, body, sheet }) => (
          <li
            key={title}
            data-stamp
            className="flex items-center gap-5 rounded-[28px] bg-ink p-5 text-bone tablet:flex-col tablet:items-stretch wide:p-7"
          >
            <div className="relative w-[38%] shrink-0 tablet:mx-auto tablet:w-full tablet:max-w-[270px]">
              <Object3D sheet={sheet} className="w-full" />
              <Image
                data-cross
                src={cross}
                alt=""
                sizes="140px"
                className="absolute right-[-4%] bottom-[-2%] w-[46%]"
              />
            </div>
            <div>
              <h3 className="text-[clamp(28px,7.4vw,40px)] leading-none font-[850] tracking-[-0.04em] tablet:text-[clamp(26px,2.7vw,42px)]">
                {title}
              </h3>
              <p className="mt-3 leading-[1.4] text-bone/80">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
