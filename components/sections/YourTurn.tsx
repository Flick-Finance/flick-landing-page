"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import flipCoin from "@/public/landing/3d-flip.webp";
import { CoinBody } from "../ui/CoinBody";
import { frameTransform } from "../ui/Object3D";

const BURST = 16;

/**
 * "Your turn.", with a coin between the words. Press it and it flips while a
 * handful of $ and ₦ coins shoots out and falls away.
 */
export function YourTurn() {
  const root = useRef<HTMLHeadingElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  // A press is a request to see it move, so it plays with reduced motion too.
  const flick = () => {
    if (timeline.current?.isActive()) return;
    const q = gsap.utils.selector(root);
    const size = q("[data-spin]")[0].offsetWidth;

    timeline.current = gsap
      .timeline()
      .to(q("[data-fly]"), {
        yPercent: -55,
        scale: 1.15,
        duration: 0.5,
        ease: "power2.out",
        repeat: 1,
        yoyo: true,
      })
      .fromTo(
        q("[data-spin]"),
        { rotationX: 0 },
        { rotationX: 1080, duration: 1, ease: "none" },
        0,
      )
      .set(q("[data-spin]"), { rotationX: 0 }, 1)
      .fromTo(
        q("[data-spin]"),
        { rotationX: 20, rotationY: -14 },
        {
          rotationX: 0,
          rotationY: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.35)",
          immediateRender: false,
        },
        1,
      );

    q("[data-burst]").forEach((piece) => {
      const sheet = piece.querySelector("img");
      const turn = { frame: gsap.utils.random(0, 15) };
      const life = 2;
      gsap
        .timeline()
        .set(piece, { x: 0, y: 0, opacity: 1, scale: gsap.utils.random(0.5, 1.15) })
        .to(piece, {
          duration: life,
          physics2D: {
            velocity: gsap.utils.random(3.2, 5.2) * size,
            angle: gsap.utils.random(-140, -40),
            gravity: 7.5 * size,
          },
        })
        .to(
          turn,
          {
            frame: `+=${gsap.utils.random(30, 70)}`,
            duration: life,
            ease: "none",
            onUpdate: () => {
              if (sheet) {
                sheet.style.transform = frameTransform(Math.round(turn.frame) % 16);
              }
            },
          },
          0,
        )
        .set(piece, { opacity: 0 });
    });
  };

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: "top 62%", once: true },
          })
          .from("[data-word=your]", {
            xPercent: -60,
            opacity: 0,
            duration: 0.9,
            ease: "power4.out",
          })
          .from(
            "[data-word=turn]",
            { xPercent: 60, opacity: 0, duration: 0.9, ease: "power4.out" },
            0,
          )
          .from(
            "[data-pop]",
            { scale: 0, rotation: -120, duration: 0.8, ease: "back.out(1.6)" },
            0.15,
          )
          .call(flick, [], 1);
      });
      return () => {
        timeline.current?.kill();
      };
    },
    { scope: root },
  );

  return (
    <h2
      ref={root}
      className="loud flex items-center justify-center gap-[.14em] text-turn whitespace-nowrap max-wide:flex-col max-wide:gap-[.1em]"
    >
      <span data-word="your">Your</span>
      <span className="relative block size-(--coin) shrink-0 [--coin:1.75em]">
        {Array.from({ length: BURST }, (_, i) => (
          <span
            key={i}
            data-burst
            aria-hidden="true"
            className="pointer-events-none absolute top-[28%] left-[28%] block size-[44%] overflow-hidden opacity-0"
          >
            <Image
              src={flipCoin}
              alt=""
              unoptimized
              className="absolute top-0 left-0 size-[400%] max-w-none"
            />
          </span>
        ))}
        <button
          type="button"
          onClick={flick}
          aria-label="Flick the coin"
          className="absolute inset-0 rounded-full perspective-[calc(var(--coin)*4)]"
        >
          <span data-pop className="absolute inset-0 block transform-3d">
            <span data-fly className="absolute inset-0 block transform-3d">
              <span data-spin className="absolute inset-0 block transform-3d">
                <CoinBody />
              </span>
            </span>
          </span>
        </button>
      </span>
      <span data-word="turn">turn.</span>
    </h2>
  );
}
