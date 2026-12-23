import { cn } from "@/lib/cn";
import { TELEGRAM_URL } from "@/lib/content";

/**
 * The page's one call to action. `lg` is the closing one, with the plane.
 * Until the bot has a link it is a plain "Coming soon" label, not a button.
 */
export function TelegramButton({
  size = "md",
  tone = "ink",
}: {
  size?: "md" | "lg";
  tone?: "ink" | "pink";
}) {
  const className = cn(
    "inline-flex items-center justify-center gap-3 rounded-full font-bold",
    tone === "ink" ? "bg-ink text-bone" : "bg-pink text-ink",
    size === "lg"
      ? "min-h-19 px-6 text-lg whitespace-nowrap max-[359px]:gap-2 max-[359px]:px-4 max-[359px]:text-base wide:min-h-14 wide:px-8"
      : "min-h-15 px-5 text-[19px] wide:min-h-12 wide:text-base",
  );

  const plane =
    size === "lg" ? (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-7 shrink-0"
      >
        <path d="M21 4L3 11l6 2.5M21 4l-3 16-9-6.5M21 4L9 13.5V20l3.3-3.6" />
      </svg>
    ) : null;

  if (!TELEGRAM_URL) {
    return (
      <p className={className}>
        {plane}
        Coming soon on Telegram
      </p>
    );
  }

  return (
    <a
      href={TELEGRAM_URL}
      className={cn(
        className,
        "transition-transform duration-200 hover:scale-104",
      )}
    >
      {plane}
      Open in Telegram
    </a>
  );
}
