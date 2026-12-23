"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import cookie from "@/public/landing/3d-cookie.webp";

const NAME = "flicks-note";
const YEAR = 60 * 60 * 24 * 365;

/** The sheet runs left to right: whole, then three bites. */
const BITES = 3;

/**
 * A note about the site's only cookie, the one that remembers this note was
 * closed. It is a notice, not a consent form, because nothing here tracks
 * anyone. Before adding analytics or ads, turn it into a real choice and load
 * them only after a yes.
 */
export function CookieNote() {
  const note = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  // Waits until the hero is behind you, so it never covers the first screen.
  useGSAP(() => {
    if (document.cookie.includes(`${NAME}=`)) return;
    ScrollTrigger.create({
      start: () => innerHeight * 1.2,
      end: "max",
      once: true,
      onEnter: () => setOpen(true),
    });
  });

  useGSAP(
    () => {
      if (!open || !matchMedia(MOTION_OK).matches) return;
      gsap.from(note.current, {
        yPercent: 130,
        duration: 0.9,
        ease: "back.out(1.3)",
      });
    },
    { dependencies: [open] },
  );

  const eat = () => {
    document.cookie = `${NAME}=1; Max-Age=${YEAR}; Path=/; SameSite=Lax`;
    if (!matchMedia(MOTION_OK).matches) {
      setOpen(false);
      return;
    }
    gsap
      .timeline({ onComplete: () => setOpen(false) })
      .to("[data-cookie-sheet]", {
        xPercent: (-100 / (BITES + 1)) * BITES,
        duration: 0.66,
        ease: `steps(${BITES})`,
      })
      .to(
        "[data-cookie]",
        { rotation: 9, scale: 0.92, duration: 0.11, repeat: 5, yoyo: true },
        0,
      )
      .to("[data-cookie]", { scale: 0, duration: 0.2, ease: "power2.in" })
      .to(note.current, { yPercent: 140, duration: 0.4, ease: "power3.in" });
  };

  if (!open) return null;

  return (
    <aside
      ref={note}
      aria-label="Cookie note"
      className="focus-ink fixed inset-x-3 bottom-3 z-9 flex items-center gap-3 rounded-[26px] bg-bone py-2.5 pr-3.5 pl-2.5 text-ink shadow-[0_14px_50px_rgba(7,14,20,.45)] tablet:right-auto tablet:left-[2.4vw] tablet:bottom-6 tablet:w-[390px]"
    >
      <span
        data-cookie
        aria-hidden="true"
        className="relative block size-12 tablet:size-16 shrink-0 overflow-hidden"
      >
        <Image
          data-cookie-sheet
          src={cookie}
          alt=""
          unoptimized
          className="h-full w-[400%] max-w-none"
        />
      </span>
      <p className="flex-1 text-[15px] text-balance leading-[1.35]">
        <b className="block text-lg leading-tight tracking-[-0.02em]">One small cookie</b>
        Remembers you closed this.
      </p>
      <button
        type="button"
        onClick={eat}
        className="min-h-11 shrink-0 rounded-full bg-ink px-4 text-base tablet:px-5 whitespace-nowrap font-bold text-bone"
      >
        Eat it
      </button>
    </aside>
  );
}
