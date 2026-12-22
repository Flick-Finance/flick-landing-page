import { cn } from "@/lib/cn";
import { statuses, type Status } from "@/lib/content";
import { Object3D } from "../ui/Object3D";

const TONE: Record<Status["tone"], string> = {
  bone: "text-bone",
  pink: "text-pink",
  positive: "text-positive",
  attention: "text-attention",
};

/** Where the money is, in four words. */
export function Statuses() {
  return (
    <section id="tracking" className="bg-ink pt-[clamp(72px,9vw,140px)] wide:pt-[clamp(56px,5vw,84px)] text-bone">
      <h2 data-reveal className="px-[5vw] pb-9 text-[26px] font-bold tracking-[-0.02em]">
        You will never have to ask “has it entered?”
      </h2>
      <ul data-reveal-group>
        {statuses.map(({ word, body, tone, sheet }) => (
          <li
            key={word}
            className="group grid grid-cols-[minmax(0,6fr)_auto_minmax(0,4fr)] items-center gap-x-10 border-t-2 border-ink-line px-[5vw] py-5 transition-colors duration-200 hover:bg-bone hover:text-ink max-wide:grid-cols-[minmax(0,1fr)_auto] max-wide:gap-3 max-wide:px-5 max-wide:py-6"
          >
            <span className={cn("loud text-status max-wide:col-span-2 group-hover:text-ink", TONE[tone])}>
              {word}
            </span>
            {/* Taller than its row on desktop, so it breaks out of the lines. */}
            <Object3D
              sheet={sheet}
              className="w-[118px] max-wide:order-last wide:-my-9 wide:w-[clamp(150px,12.5vw,200px)]"
            />
            <span className="text-xl wide:text-lg leading-[1.45]">{body}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
