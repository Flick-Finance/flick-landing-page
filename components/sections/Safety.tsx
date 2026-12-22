import { faqs } from "@/lib/content";

/** The face-or-fingerprint promise, then six questions as native accordions. */
export function Safety() {
  return (
    <section className="focus-ink bg-bone">
      <div className="grid grid-cols-[minmax(0,7fr)_minmax(0,4fr)] items-end gap-[clamp(32px,6vw,100px)] px-[5vw] py-[clamp(64px,8vw,130px)] wide:py-[clamp(56px,5vw,84px)] max-wide:grid-cols-1">
        <h2 data-letters className="loud text-face leading-[.88]">No face, no flick.</h2>
        <p data-reveal className="text-[21px] wide:text-lg">
          Every payment needs your face or fingerprint. We never ask for a PIN,
          password or card number in the chat. If someone does, it is not us.
        </p>
      </div>

      <div
        id="questions"
        data-reveal-group
        className="grid grid-cols-2 items-start gap-x-[6vw] px-[5vw] pb-16 max-wide:grid-cols-1"
      >
        {faqs.map(({ q, a }) => (
          <details key={q} className="group border-t-3 border-ink">
            <summary className="flex list-none items-center justify-between gap-5 py-[26px] text-xl wide:py-5 font-[750] tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              {q}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="size-[30px] wide:size-6 shrink-0 group-open:rotate-180"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <p className="max-w-[640px] pr-10 pb-7">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
