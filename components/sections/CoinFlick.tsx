"use client";

import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import coin from "@/public/landing/coin.webp";
import cloth from "@/public/landing/hero-cloth.webp";

const MEDIA =
  "absolute inset-x-0 top-0 h-full w-full max-wide:h-[640px] max-phone:h-[598px]";

/** Slices stacked between the two faces, so the coin has an edge mid-spin. */
const EDGE = Array.from({ length: 11 }, (_, i) => (i - 5) / 100);

/**
 * The first screen: a coin drops on adire cloth, and the headline is the
 * button that flicks it again. The coin is a stack of flat layers in CSS 3D;
 * GSAP moves it, its shadow and the cloth on one timeline. `children` is the
 * card that slides in once the coin has landed.
 */
export function CoinFlick({ children }: { children?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.set("[data-enter]", { visibility: "visible" });

        const drop = gsap.timeline();
        drop
          .from("[data-line=flick]", {
            yPercent: 70,
            opacity: 0,
            duration: 0.8,
            ease: "power4.out",
          })
          .fromTo(
            "[data-fly]",
            { yPercent: -330, scale: 1.35 },
            { yPercent: 0, scale: 1, duration: 0.75, ease: "power2.in" },
            0.15,
          )
          .fromTo(
            "[data-spin]",
            { rotationX: -900, rotationY: 25 },
            { rotationX: 0, rotationY: 0, duration: 0.75, ease: "power1.in" },
            0.15,
          )
          .fromTo(
            "[data-shadow]",
            { xPercent: -90, yPercent: 60, scale: 1.7, opacity: 0 },
            {
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              opacity: 1,
              duration: 0.75,
              ease: "power2.in",
            },
            0.15,
          )
          .add(land(), 0.9)
          .from(
            "[data-line=lands]",
            { yPercent: 70, opacity: 0, duration: 0.8, ease: "power4.out" },
            0.9,
          )
          .from(
            "[data-card]",
            { yPercent: 100, duration: 0.8, ease: "power4.out" },
            1.05,
          );
        timeline.current = drop;
      });

      return () => {
        timeline.current?.kill();
      };
    },
    { scope: root },
  );

  // A press is a request to see it move, so it plays with reduced motion too.
  const flick = () => {
    if (timeline.current?.isActive()) return;
    // The desktop hero is shallower, so the coin peaks lower to stay in view.
    const peak = matchMedia("(width >= 981px)").matches ? -78 : -120;
    timeline.current = gsap
      .timeline()
      .to("[data-fly]", {
        yPercent: peak,
        scale: 1.3,
        duration: 0.6,
        ease: "power2.out",
      })
      .to("[data-fly]", {
        yPercent: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.in",
      })
      .to(
        "[data-shadow]",
        {
          xPercent: -45,
          yPercent: 45,
          scale: 1.5,
          opacity: 0.35,
          duration: 0.6,
          ease: "power2.out",
          repeat: 1,
          yoyo: true,
        },
        0,
      )
      .fromTo(
        "[data-spin]",
        { rotationX: 0 },
        { rotationX: 1440, duration: 1.2, ease: "none" },
        0,
      )
      .set("[data-spin]", { rotationX: 0 }, 1.2)
      .add(land(), 1.2)
      .fromTo(
        "[data-line=lands]",
        { yPercent: 0 },
        {
          yPercent: 5,
          duration: 0.1,
          ease: "power1.out",
          repeat: 1,
          yoyo: true,
        },
        1.2,
      );
  };

  return (
    <div ref={root}>
      <div className={`${MEDIA} overflow-hidden`}>
        <Image
          data-cloth
          src={cloth}
          alt="A pink Flicks coin resting in dark blue adire cloth"
          preload
          sizes="(max-width: 980px) 1024px, 100vw"
          className="size-full object-cover object-[68%_50%]"
        />

        {/* `--coin` sizes everything, thickness included. */}
        <div
          aria-hidden="true"
          onClick={flick}
          className="absolute top-[54%] left-[65%] size-(--coin) -translate-1/2 cursor-pointer perspective-[calc(var(--coin)*4)] [--coin:clamp(205px,21.5vw,400px)] wide:top-[56%] wide:left-[66%]"
        >
          <div
            data-shadow
            data-enter
            className="absolute top-[2%] right-[2%] -bottom-[14%] -left-[20%] rounded-full bg-[radial-gradient(closest-side,rgba(2,5,16,.95)_74%,transparent)]"
          />
          <div data-fly data-enter className="absolute inset-0 transform-3d">
            <div data-spin className="absolute inset-0 transform-3d">
              {EDGE.map((depth) => (
                <span
                  key={depth}
                  className="absolute inset-[.4%] rounded-full bg-[linear-gradient(#7d2c50,#c9487f_60%,#ff9cc4)]"
                  style={{ transform: `translateZ(calc(var(--coin) * ${depth * 0.5}))` }}
                />
              ))}
              <Image
                src={coin}
                alt=""
                preload
                className="absolute inset-0 size-full [transform:translateZ(calc(var(--coin)*.028))] backface-hidden"
              />
              <Image
                src={coin}
                alt=""
                className="absolute inset-0 size-full [transform:rotateX(180deg)_translateZ(calc(var(--coin)*.028))] backface-hidden"
              />
            </div>
          </div>
        </div>
      </div>

      <h1>
        <button
          type="button"
          onClick={flick}
          aria-label="Flick it. Press to flick the coin again."
          className="loud absolute top-[clamp(104px,8.4vw,150px)] left-[4.4vw] text-hero wide:top-[clamp(92px,7vw,130px)]"
        >
          <span data-line="flick" data-enter className="block">
            Flick it.
          </span>
        </button>
        <span className="loud absolute bottom-[3vw] left-[4.4vw] text-hero text-pink max-wide:bottom-[232px] max-phone:bottom-[284px]">
          <span data-line="lands" data-enter className="block">
            It lands.
          </span>
        </span>
      </h1>

      {children}
    </div>
  );
}

/** The hit: the coin rocks and settles, and the cloth gives a little. */
function land() {
  return gsap
    .timeline()
    .fromTo(
      "[data-spin]",
      { rotationX: 16, rotationY: -12 },
      {
        rotationX: 0,
        rotationY: 0,
        duration: 1.3,
        ease: "elastic.out(1, 0.35)",
        immediateRender: false,
      },
      0,
    )
    .fromTo(
      "[data-cloth]",
      { scale: 1.018 },
      { scale: 1, duration: 0.9, ease: "power3.out", immediateRender: false },
      0,
    );
}
