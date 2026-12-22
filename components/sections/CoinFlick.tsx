"use client";

import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import coin from "@/public/landing/coin.webp";
import cloth from "@/public/landing/hero-cloth.webp";

/** Slices stacked between the two faces, so the coin has an edge mid-spin. */
const EDGE = Array.from({ length: 11 }, (_, i) => (i - 5) / 200);

/**
 * The first screen. A coin drops on adire cloth and shakes the headline; press
 * it, or "Flick it.", to flick it again. Scrolling sends it at the camera until
 * its pink fills the screen, which is where the pink section after it begins.
 *
 * Each kind of motion has its own wrapper so they never fight over one
 * transform: `rise` and `roll` follow the scroll, `tilt` the pointer, `fly` and
 * `spin` the flick.
 */
export function CoinFlick({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        gsap.set("[data-enter]", { visibility: "visible" });

        timeline.current = gsap
          .timeline()
          .from("[data-drape]", { scale: 1.3, duration: 1.6, ease: "power3.out" })
          .from(
            "[data-letter-of=flick]",
            {
              yPercent: 110,
              rotation: 14,
              opacity: 0,
              duration: 0.7,
              ease: "back.out(1.6)",
              stagger: 0.035,
            },
            0.1,
          )
          .fromTo(
            "[data-fly]",
            { yPercent: -260, scale: 1.5 },
            { yPercent: 0, scale: 1, duration: 0.8, ease: "power2.in" },
            0.35,
          )
          .fromTo(
            "[data-spin]",
            { rotationX: -900, rotationY: 25 },
            { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power1.in" },
            0.35,
          )
          .fromTo(
            "[data-shadow]",
            { xPercent: -70, yPercent: 60, scale: 1.7, opacity: 0 },
            {
              xPercent: 0,
              yPercent: 0,
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: "power2.in",
            },
            0.35,
          )
          .add(land(), 1.15)
          .from(
            "[data-letter-of=lands]",
            {
              yPercent: 110,
              rotation: -14,
              opacity: 0,
              duration: 0.7,
              ease: "back.out(1.6)",
              stagger: 0.035,
            },
            1.15,
          )
          .from(
            "[data-aside]",
            { y: 50, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.12 },
            1.4,
          );

        gsap.to("[data-badge]", {
          rotation: 360,
          duration: 16,
          ease: "none",
          repeat: -1,
        });

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.6,
            },
          })
          .to("[data-part=flick]", { xPercent: -130, duration: 0.55, ease: "power2.in" }, 0)
          .to("[data-part=lands]", { xPercent: 130, duration: 0.55, ease: "power2.in" }, 0)
          .to("[data-part=aside]", { opacity: 0, y: -40, duration: 0.25 }, 0)
          .to("[data-shade]", { opacity: 0, duration: 0.25 }, 0)
          .to("[data-rise]", { scale: 2.6, duration: 0.7, ease: "power2.in" }, 0)
          .to("[data-roll]", { rotationX: 360, duration: 0.55, ease: "power1.inOut" }, 0)
          .fromTo(
            "[data-flood]",
            { "--reach": 0.62 },
            { "--reach": 3.4, duration: 0.34, ease: "power2.in" },
            0.34,
          )
          // The coin blushes to flat pink first, so the pink opens from it.
          .to("[data-flood]", { opacity: 1, duration: 0.1 }, 0.34)
          .to({}, { duration: 0.32 });
      });

      media.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const ease = { duration: 0.9, ease: "power3.out" };
        const moves = [
          { to: gsap.quickTo("[data-tilt]", "rotationY", ease), by: [34, 0] },
          { to: gsap.quickTo("[data-tilt]", "rotationX", ease), by: [0, -34] },
          { to: gsap.quickTo("[data-drape]", "x", ease), by: [-34, 0] },
          { to: gsap.quickTo("[data-drape]", "y", ease), by: [0, -24] },
          { to: gsap.quickTo("[data-glow]", "xPercent", ease), by: [100, 0] },
          { to: gsap.quickTo("[data-glow]", "yPercent", ease), by: [0, 100] },
        ];
        const follow = ({ clientX, clientY }: PointerEvent) => {
          const x = clientX / innerWidth - 0.5;
          const y = clientY / innerHeight - 0.5;
          moves.forEach(({ to, by }) => to(x * by[0] + y * by[1]));
        };
        const area = root.current;
        area?.addEventListener("pointermove", follow);
        return () => area?.removeEventListener("pointermove", follow);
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
    const q = gsap.utils.selector(root);
    timeline.current = gsap
      .timeline()
      .to(q("[data-fly]"), {
        yPercent: -62,
        scale: 1.3,
        duration: 0.6,
        ease: "power2.out",
      })
      .to(q("[data-fly]"), {
        yPercent: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.in",
      })
      .to(
        q("[data-shadow]"),
        {
          xPercent: -40,
          yPercent: 40,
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
        q("[data-spin]"),
        { rotationX: 0 },
        { rotationX: 1440, duration: 1.2, ease: "none" },
        0,
      )
      .set(q("[data-spin]"), { rotationX: 0 }, 1.2)
      .add(land(), 1.2)
      .to(
        q("[data-letter-of]"),
        {
          keyframes: { yPercent: [0, -16, 0], easeEach: "sine.inOut" },
          duration: 0.45,
          stagger: { each: 0.018, from: "center" },
        },
        1.2,
      );
  };

  return (
    <section
      ref={root}
      aria-label="Flicks"
      className="hero-track relative bg-ink text-bone"
    >
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden [--coin-y:43%] [--coin:min(58vw,33svh)] [--type:min(23.5vw,14svh)] wide:[--coin-y:52%] wide:[--coin:min(31vw,54svh)] wide:[--type:min(12.4vw,25svh)]">
        <div data-drape className="absolute -inset-[4%]">
          <Image
            data-cloth
            src={cloth}
            alt="A pink Flicks coin resting in dark blue adire cloth"
            preload
            sizes="110vw"
            className="size-full object-cover"
          />
        </div>
        {/* Light under the pointer, and dark edges to keep the words clear. */}
        <div
          data-glow
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,160,205,.55),transparent_38%)] mix-blend-soft-light"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,transparent_30%,rgba(4,8,22,.72)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/85 to-transparent" />

        <h1 className="loud text-(length:--type)">
          <span className="sr-only">Flick it. It lands.</span>
          <span
            data-part="flick"
            className="absolute top-[max(88px,11svh)] left-[4.4vw] wide:top-[13svh]"
          >
            <button
              type="button"
              onClick={flick}
              aria-label="Flick it. Press to flick the coin again."
            >
              <Letters line="flick">Flick it.</Letters>
            </button>
          </span>
          <span
            data-part="lands"
            aria-hidden="true"
            className="absolute right-[4.4vw] bottom-[max(196px,25svh)] text-pink wide:bottom-[7svh]"
          >
            <Letters line="lands">It lands.</Letters>
          </span>
        </h1>

        {/* `--coin` sizes everything, thickness included. */}
        <div
          aria-hidden="true"
          onClick={flick}
          className="absolute top-(--coin-y) left-1/2 size-(--coin) -translate-1/2 cursor-pointer perspective-[calc(var(--coin)*4)]"
        >
          <div data-shade className="absolute inset-0">
            <div
              data-shadow
              data-enter
              className="absolute top-[2%] right-[2%] -bottom-[14%] -left-[20%] rounded-full bg-[radial-gradient(closest-side,rgba(2,5,16,.95)_74%,transparent)]"
            />
          </div>
          <div data-rise className="absolute inset-0 transform-3d">
            <div data-roll className="absolute inset-0 transform-3d">
              <div data-tilt className="absolute inset-0 transform-3d">
                <div data-fly data-enter className="absolute inset-0 transform-3d">
                  <div data-spin className="absolute inset-0 transform-3d">
                    {EDGE.map((depth) => (
                      <span
                        key={depth}
                        className="absolute inset-[.4%] rounded-full bg-[linear-gradient(#7d2c50,#c9487f_60%,#ff9cc4)]"
                        style={{
                          transform: `translateZ(calc(var(--coin) * ${depth}))`,
                        }}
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
          </div>
        </div>

        <div
          data-part="aside"
          className="absolute inset-x-[4.4vw] bottom-7 flex items-end justify-between wide:bottom-[8svh]"
        >
          <div data-aside data-enter className="w-full wide:w-[330px]">
            {children}
          </div>
        </div>

        <div
          data-part="aside"
          aria-hidden="true"
          className="absolute top-[17svh] right-[5vw] max-wide:hidden"
        >
          <div data-aside data-enter onClick={flick} className="cursor-pointer">
            <svg
              data-badge
              viewBox="0 0 120 120"
              className="size-[clamp(104px,8.6vw,136px)] fill-bone"
            >
              <defs>
                <path id="badge-ring" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
              </defs>
              <text className="text-[13.4px] font-extrabold tracking-[.055em]">
                <textPath href="#badge-ring" textLength="280">
                  Press the coin • Press the coin •
                </textPath>
              </text>
              <circle cx="60" cy="60" r="11" className="fill-pink" />
            </svg>
          </div>
        </div>

        <div
          data-flood
          className="pointer-events-none absolute inset-0 bg-pink opacity-0 [--reach:0] [clip-path:circle(calc(var(--coin)*var(--reach))_at_50%_var(--coin-y))]"
        />
      </div>
    </section>
  );
}

/** One line of the headline, a span per letter so each can move. */
function Letters({ line, children }: { line: string; children: string }) {
  return (
    <span data-enter aria-hidden="true" className="block whitespace-pre">
      {[...children].map((letter, i) => (
        <span key={i} data-letter-of={line} className="inline-block whitespace-pre">
          {letter}
        </span>
      ))}
    </span>
  );
}

/** The hit: the coin rocks and settles, and the cloth gives a little. */
function land() {
  return gsap
    .timeline()
    .fromTo(
      "[data-spin]",
      { rotationX: 18, rotationY: -14 },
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
      { scale: 1.03 },
      { scale: 1, duration: 0.9, ease: "power3.out", immediateRender: false },
      0,
    );
}
