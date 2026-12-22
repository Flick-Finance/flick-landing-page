/** Letters that roll over when the surrounding `group` is hovered or focused. */
export function RollText({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="flex overflow-hidden whitespace-pre">
        {[...children].map((letter, i) => (
          <span
            key={i}
            data-letter={letter}
            style={{ transitionDelay: `${i * 14}ms` }}
            className="relative transition-transform duration-300 ease-out after:absolute after:top-full after:left-0 after:content-[attr(data-letter)] group-hover:-translate-y-full group-focus-visible:-translate-y-full"
          >
            {letter}
          </span>
        ))}
      </span>
    </>
  );
}
