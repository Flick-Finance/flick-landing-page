import { cn } from "@/lib/cn";
import { TELEGRAM_URL } from "@/lib/content";

/** The page's one call to action. `lg` is the closing one, with the plane. */
export function TelegramButton({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <a
      href={TELEGRAM_URL}
      className={cn(
        "inline-flex items-center justify-center gap-3 rounded-full bg-ink font-bold text-bone transition-transform duration-200 hover:scale-104",
        size === "lg" ? "min-h-19 px-10 text-[23px] wide:min-h-14 wide:px-8 wide:text-lg"
          : "min-h-15 px-7 text-[19px] wide:min-h-12 wide:text-base",
      )}
    >
      {size === "lg" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-7"
        >
          <path d="M21 4L3 11l6 2.5M21 4l-3 16-9-6.5M21 4L9 13.5V20l3.3-3.6" />
        </svg>
      ) : null}
      Open in Telegram
    </a>
  );
}
