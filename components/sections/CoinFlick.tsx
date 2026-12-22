"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import heroCoin from "@/public/landing/hero-coin.webp";

/** Three sheets of 3 × 3 frames; the last frame lands on the still photo. */
const SHEETS = [1, 2, 3].map((n) => `/landing/flick-frames-${n}.webp`);
const FRAME = { width: 1440, height: 900 };
const FRAME_COUNT = 26;
const FPS = 22;

const MEDIA =
  "absolute inset-x-0 top-0 h-full w-full object-cover object-[68%_50%] max-wide:h-[640px] max-phone:h-[598px]";

function prefersStill() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * The first screen: a coin drops on adire cloth, and the headline is the
 * button that flicks it again. The photo is always underneath, so nothing is
 * missing while the frames (3.4 MB) load, or if they never do. Visitors who
 * ask for reduced motion or reduced data don't download them.
 */
export function CoinFlick() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sheetsRef = useRef<HTMLImageElement[] | null>(null);
  const frameRef = useRef(0);

  const play = useCallback(() => {
    const sheets = sheetsRef.current;
    const context = canvasRef.current?.getContext("2d");
    if (!sheets || !context || prefersStill()) return;

    cancelAnimationFrame(frameRef.current);
    const { width, height } = FRAME;
    const start = performance.now();
    let drawn = -1;

    const step = (now: number) => {
      const frame = Math.max(0, Math.floor(((now - start) / 1000) * FPS));
      if (frame >= FRAME_COUNT) {
        context.clearRect(0, 0, width, height);
        return;
      }
      if (frame !== drawn) {
        drawn = frame;
        const cell = frame % 9;
        context.drawImage(
          sheets[Math.floor(frame / 9)],
          (cell % 3) * width,
          Math.floor(cell / 3) * height,
          width,
          height,
          0,
          0,
          width,
          height,
        );
      }
      frameRef.current = requestAnimationFrame(step);
    };
    frameRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (prefersStill() || connection?.saveData) return;

    let cancelled = false;
    const sheets = SHEETS.map((src) => {
      const image = new window.Image();
      image.src = src;
      return image;
    });
    Promise.all(sheets.map((image) => image.decode()))
      .then(() => {
        if (cancelled) return;
        sheetsRef.current = sheets;
        play();
      })
      .catch(() => {
        // The still photo stays.
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameRef.current);
    };
  }, [play]);

  return (
    <>
      <Image
        src={heroCoin}
        alt="A pink Flicks coin resting in dark blue adire cloth"
        preload
        sizes="(max-width: 980px) 1312px, 100vw"
        className={MEDIA}
      />
      <canvas
        ref={canvasRef}
        width={FRAME.width}
        height={FRAME.height}
        aria-hidden="true"
        className={MEDIA}
      />
      <h1>
        <button
          type="button"
          onClick={play}
          aria-label="Flick it. Press to flick the coin again."
          className="loud absolute top-[clamp(104px,8.4vw,150px)] wide:top-[clamp(92px,7vw,130px)] left-[4.4vw] text-hero"
        >
          Flick it.
        </button>
        <span className="loud absolute bottom-[3vw] left-[4.4vw] text-hero text-pink max-wide:bottom-[232px] max-phone:bottom-[284px]">
          It lands.
        </span>
      </h1>
    </>
  );
}
