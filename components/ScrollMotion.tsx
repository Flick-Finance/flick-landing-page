"use client";

import { type ReactNode, useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Everything that moves on scroll, in one place. Sections stay Server
 * Components and opt in with an attribute:
 *
 * - `data-reveal` rises in; `data-reveal-group` does so child by child.
 * - `data-strikes` draws its strikes, then pops its `data-punch`.
 * - `data-drift` eases a photo back inside its frame as you scroll.
 * - `data-coins` swings the closing coins into place.
 *
 * Content is faded with opacity, never hidden, so the keyboard still reaches
 * it before it has been scrolled into view.
 */
export function ScrollMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const all = gsap.utils.toArray<HTMLElement>;

      gsap.matchMedia().add(MOTION_OK, () => {
        const rise = (targets: gsap.TweenTarget, trigger: Element) =>
          gsap.from(targets, {
            y: 56,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "transform,opacity",
            scrollTrigger: { trigger, start: "top 88%", once: true },
          });

        all("[data-reveal]").forEach((element) => rise(element, element));
        all("[data-reveal-group]").forEach((group) =>
          rise(group.children, group),
        );

        all("[data-strikes]").forEach((heading) => {
          gsap
            .timeline({
              scrollTrigger: { trigger: heading, start: "top 65%", once: true },
            })
            .fromTo(
              heading.querySelectorAll("s"),
              { "--strike": 0 },
              {
                "--strike": 1,
                duration: 0.5,
                ease: "power2.inOut",
                stagger: 0.28,
              },
            )
            .from(
              heading.querySelectorAll("[data-punch]"),
              {
                scale: 0.7,
                opacity: 0,
                duration: 0.7,
                ease: "back.out(2)",
                transformOrigin: "left center",
              },
              "-=0.1",
            );
        });

        all("[data-drift]").forEach((photo) => {
          gsap.fromTo(
            photo,
            { scale: 1.14 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: photo.parentElement,
                start: "top bottom",
                end: "center center",
                scrub: 1,
              },
            },
          );
        });

        all("[data-coins]").forEach((coins) => {
          gsap.from(coins, {
            y: 120,
            rotation: -10,
            transformOrigin: "right bottom",
            ease: "none",
            scrollTrigger: {
              trigger: coins.parentElement,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1,
            },
          });
        });

        // Opening a question pushes the page down, so measure again.
        const refresh = () => ScrollTrigger.refresh();
        const page = root.current;
        page?.addEventListener("toggle", refresh, true);
        return () => page?.removeEventListener("toggle", refresh, true);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} id="top" className="overflow-x-clip">
      {children}
    </div>
  );
}
