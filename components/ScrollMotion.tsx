"use client";

import { type ReactNode, useRef } from "react";
import { gsap, MOTION_OK, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { frameTransform, SHEET_SIDE } from "./ui/Object3D";

/**
 * Everything that moves on scroll, in one place. Sections stay Server
 * Components and opt in with an attribute:
 *
 * - `data-reveal` rises in; `data-reveal-group` does so child by child.
 * - `data-letters` brings a headline in letter by letter.
 * - `data-turn` turns a 3D object; `data-stamp` slams the cross onto a card.
 * - `data-band` slides the adire strip sideways.
 * - `data-drift` eases a photo back inside its frame as you scroll.
 * - `data-footer` slides out from under the page and builds the wordmark.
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

        all("[data-letters]").forEach((heading) => {
          const { chars } = SplitText.create(heading, { type: "words,chars" });
          gsap.from(chars, {
            yPercent: 70,
            rotation: 12,
            opacity: 0,
            duration: 0.7,
            ease: "back.out(1.7)",
            stagger: 0.025,
            scrollTrigger: { trigger: heading, start: "top 88%", once: true },
          });
        });

        all("[data-turn]").forEach((object) => {
          const sheet = object.querySelector("img");
          const view = { frame: 0 };
          gsap.to(view, {
            frame: SHEET_SIDE ** 2 - 1,
            ease: "none",
            onUpdate: () => {
              if (sheet) {
                sheet.style.transform = frameTransform(Math.round(view.frame));
              }
            },
            scrollTrigger: {
              trigger: object,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
          gsap.fromTo(
            object,
            { y: -5 },
            {
              y: 5,
              duration: 1.8,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              scrollTrigger: {
                trigger: object,
                toggleActions: "play pause resume pause",
              },
            },
          );
        });

        all("[data-stamp]").forEach((card, i) => {
          const cross = card.querySelector("[data-cross]");
          gsap
            .timeline({
              scrollTrigger: { trigger: card, start: "top 82%", once: true },
              // Side by side, the cards take turns.
              delay: matchMedia("(width >= 701px)").matches ? i * 0.22 : 0,
            })
            .from(card, {
              y: 90,
              opacity: 0,
              duration: 0.8,
              ease: "power3.out",
            })
            .from(
              cross,
              {
                scale: 3,
                rotation: -70,
                opacity: 0,
                duration: 0.35,
                ease: "power3.in",
              },
              0.55,
            )
            .fromTo(
              card,
              { rotation: 2.2 },
              {
                rotation: 0,
                duration: 0.9,
                ease: "elastic.out(1.1, 0.3)",
                immediateRender: false,
              },
              0.9,
            );
        });

        all("[data-band]").forEach((band) => {
          gsap.to(band, {
            backgroundPositionX: -320,
            ease: "none",
            scrollTrigger: { trigger: band, scrub: 0.8 },
          });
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

        all("[data-footer]").forEach((footer) => {
          // Slides out from under the section above it.
          gsap.from("[data-footer-body]", {
            yPercent: -45,
            ease: "none",
            scrollTrigger: {
              trigger: footer,
              start: "top bottom",
              end: "bottom bottom",
              scrub: true,
            },
          });

          gsap
            .timeline({
              scrollTrigger: { trigger: footer, start: "top 45%", once: true },
            })
            .from("[data-rise-letter]", {
              yPercent: 60,
              opacity: 0,
              duration: 0.9,
              ease: "back.out(1.5)",
              stagger: 0.06,
            })
            .from(
              "[data-drop-dot]",
              {
                yPercent: -420,
                opacity: 0,
                duration: 1,
                ease: "bounce.out",
                stagger: 0.18,
              },
              0.45,
            );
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
