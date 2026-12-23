import Image from "next/image";
import coin from "@/public/landing/coin.webp";

/** Slices stacked between the two faces, so the coin has an edge mid-spin. */
const EDGE = Array.from({ length: 11 }, (_, i) => (i - 5) / 200);

/**
 * The Flicks coin in CSS 3D: one cut-out picture on both faces of a stack of
 * flat layers. Fills its parent, which sets `--coin` to the coin's width and
 * keeps `transform-3d`.
 */
export function CoinBody({ preload = false }: { preload?: boolean }) {
  return (
    <>
      {EDGE.map((depth) => (
        <span
          key={depth}
          className="absolute inset-[.4%] rounded-full bg-[linear-gradient(#7d2c50,#c9487f_60%,#ff9cc4)]"
          style={{ transform: `translateZ(calc(var(--coin) * ${depth}))` }}
        />
      ))}
      <Image
        src={coin}
        alt=""
        preload={preload}
        className="absolute inset-0 size-full [transform:translateZ(calc(var(--coin)*.028))] backface-hidden"
      />
      <Image
        src={coin}
        alt=""
        className="absolute inset-0 size-full [transform:rotateX(180deg)_translateZ(calc(var(--coin)*.028))] backface-hidden"
      />
    </>
  );
}
