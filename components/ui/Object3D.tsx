import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";

/** Frames per side of a sheet: 16 views, turning from left to right. */
export const SHEET_SIDE = 4;
const REST_FRAME = 5;

/** Where the sheet sits so that one frame fills the window. */
export function frameTransform(frame: number) {
  const step = -100 / SHEET_SIDE;
  return `translate(${(frame % SHEET_SIDE) * step}%, ${Math.floor(frame / SHEET_SIDE) * step}%)`;
}

/**
 * A 3D object from a rendered sheet. `ScrollMotion` turns it as the page
 * scrolls; without motion it rests on one view. Decorative, so it has no alt.
 */
export function Object3D({
  sheet,
  className,
}: {
  sheet: StaticImageData;
  className?: string;
}) {
  return (
    <span
      data-turn
      aria-hidden="true"
      className={cn("relative block aspect-square overflow-hidden", className)}
    >
      {/* Already sized and compressed; resizing would blur the frame edges. */}
      <Image
        src={sheet}
        alt=""
        unoptimized
        className="absolute top-0 left-0 size-[400%] max-w-none"
        style={{ transform: frameTransform(REST_FRAME) }}
      />
    </span>
  );
}
