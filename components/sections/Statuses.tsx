import { cn } from "@/lib/cn";
import { statuses, type Status } from "@/lib/content";

const TONE: Record<Status["tone"], { row: string; word: string }> = {
  bone: { row: "hover:bg-bone", word: "text-bone" },
  pink: { row: "hover:bg-pink", word: "text-pink" },
  positive: { row: "hover:bg-positive", word: "text-positive" },
  attention: { row: "hover:bg-attention", word: "text-attention" },
};

/** Where the money is, in four words. */
export function Statuses() {
  return (
    <section className="bg-ink pt-[clamp(72px,9vw,140px)] wide:pt-[clamp(56px,5vw,84px)] text-bone">
      <h2 data-reveal className="px-[5vw] pb-9 text-[26px] font-bold tracking-[-0.02em]">
        You will never have to ask “has it entered?”
      </h2>
      <ul data-reveal-group>
        {statuses.map(({ word, body, tone }) => (
          <li
            key={word}
            className={cn(
              "group grid grid-cols-[minmax(0,7fr)_minmax(0,4fr)] items-center gap-10 border-t-2 border-ink-line px-[5vw] py-5 transition-colors duration-200 hover:text-ink max-wide:grid-cols-1 max-wide:gap-3 max-wide:px-5 max-wide:py-6",
              TONE[tone].row,
            )}
          >
            <span className={cn("loud text-status group-hover:text-ink", TONE[tone].word)}>
              {word}
            </span>
            <span className="text-xl wide:text-lg leading-[1.45]">{body}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
