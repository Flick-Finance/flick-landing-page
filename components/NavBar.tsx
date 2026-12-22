"use client";

import { type MouseEvent, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { navLinks } from "@/lib/content";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { Logo } from "./ui/Logo";
import { RollText } from "./ui/RollText";

export type NavAction = { label: string; href: string | null };

/**
 * The bar at the top. It steps aside while you scroll down and comes back when
 * you scroll up. A highlight slides to the section on screen. Below 981px the
 * links move to a menu that opens as a circle from its button.
 */
export function NavBar({ action }: { action: NavAction }) {
  const bar = useRef<HTMLElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 60,
      end: "max",
      onToggle: ({ isActive }) => setSolid(isActive),
    });

    navLinks.forEach(({ href }) => {
      ScrollTrigger.create({
        trigger: href,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: ({ isActive }) =>
          setActive((now) => (isActive ? href : now === href ? null : now)),
      });
    });

    gsap.matchMedia().add(MOTION_OK, () => {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: ({ direction, scroll }) => {
          const away = direction === 1 && scroll() > 300;
          if (away && bar.current?.contains(document.activeElement)) return;
          gsap.to(bar.current, {
            yPercent: away ? -130 : 0,
            duration: 0.5,
            ease: "power3.out",
            overwrite: true,
          });
        },
      });
    });
  });

  /** Slides the highlight to a link, or fades it when there is none. */
  const point = (href: string | null) => {
    const link =
      href && bar.current?.querySelector<HTMLElement>(`[data-link="${href}"]`);
    const seen = Number(gsap.getProperty(highlight.current, "opacity")) > 0;
    if (!link) {
      gsap.to(highlight.current, { opacity: 0, duration: 0.25 });
      return;
    }
    const place = { x: link.offsetLeft, width: link.offsetWidth };
    // Appears in place the first time, instead of flying in from the left.
    if (!seen) gsap.set(highlight.current, place);
    gsap.to(highlight.current, {
      ...place,
      opacity: 1,
      duration: matchMedia(MOTION_OK).matches ? 0.45 : 0,
      ease: "power3.out",
      overwrite: true,
    });
  };

  useGSAP(() => point(active), { dependencies: [active] });

  const goTo = (event: MouseEvent, href: string) => {
    const target = document.querySelector<HTMLElement>(href);
    if (!target || !matchMedia(MOTION_OK).matches) return;
    event.preventDefault();
    history.pushState(null, "", href);
    // Move the keyboard along too, so Tab carries on from the new section.
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    gsap.to(window, {
      scrollTo: { y: target, autoKill: true },
      duration: 1.1,
      ease: "power3.inOut",
    });
  };

  const openMenu = () => {
    menu.current?.showModal();
    if (!matchMedia(MOTION_OK).matches) return;
    gsap
      .timeline()
      .fromTo(
        menu.current,
        { clipPath: "circle(0% at calc(100% - 48px) 48px)" },
        {
          clipPath: "circle(150% at calc(100% - 48px) 48px)",
          duration: 0.7,
          ease: "power3.inOut",
        },
      )
      .fromTo(
        "[data-menu-item]",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.06 },
        0.3,
      );
  };

  const closeMenu = () => {
    if (!matchMedia(MOTION_OK).matches) {
      menu.current?.close();
      return;
    }
    gsap.to(menu.current, {
      clipPath: "circle(0% at calc(100% - 48px) 48px)",
      duration: 0.45,
      ease: "power3.inOut",
      overwrite: true,
      onComplete: () => menu.current?.close(),
    });
  };

  const actionClass =
    "inline-flex min-h-11 items-center rounded-full bg-pink px-5 text-base font-bold whitespace-nowrap text-ink max-[360px]:hidden";

  return (
    <>
      <header
        ref={bar}
        onFocus={() => gsap.to(bar.current, { yPercent: 0, duration: 0.3 })}
        className="fixed inset-x-0 top-0 z-10 px-3 pt-3 text-bone wide:px-[2.4vw]"
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-full py-2 pr-2 pl-5 transition-[background-color,box-shadow] duration-300 wide:pl-[2.6vw]",
            solid && "bg-ink shadow-[0_10px_40px_rgba(7,14,20,.35)]",
          )}
        >
          <a href="#top" aria-label="Flicks home" onClick={(e) => goTo(e, "#top")}>
            <Logo className="w-[118px]" />
          </a>

          <nav
            aria-label="Main"
            onMouseLeave={() => point(active)}
            className="relative flex max-wide:hidden"
          >
            <span
              ref={highlight}
              aria-hidden="true"
              className="absolute inset-y-0 left-0 rounded-full bg-bone/18 opacity-0"
            />
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                data-link={href}
                aria-current={active === href ? "location" : undefined}
                onClick={(e) => goTo(e, href)}
                onMouseEnter={() => point(href)}
                onFocus={() => point(href)}
                className="group relative flex min-h-11 items-center rounded-full px-5 text-base leading-[1.4] font-bold"
              >
                <RollText>{label}</RollText>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {action.href ? (
              <a
                href={action.href}
                onClick={(e) => action.href?.startsWith("#") && goTo(e, action.href)}
                className={cn(actionClass, "group leading-[1.4]")}
              >
                <RollText>{action.label}</RollText>
              </a>
            ) : (
              <p className={cn(actionClass, "max-phone:hidden")}>{action.label}</p>
            )}
            <button
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-label="Open menu"
              className="grid size-11 place-content-center gap-[7px] rounded-full bg-bone wide:hidden"
            >
              <span className="h-[3px] w-5 rounded-full bg-ink" />
              <span className="h-[3px] w-5 rounded-full bg-ink" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        className="focus-ink fixed inset-0 m-0 size-full max-h-none max-w-none overflow-y-auto bg-pink p-5 text-ink backdrop:bg-transparent"
      >
        <div className="flex min-h-full flex-col">
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="grid size-11 place-content-center self-end rounded-full bg-ink"
          >
            <span className="col-start-1 row-start-1 h-[3px] w-5 rotate-45 rounded-full bg-bone" />
            <span className="col-start-1 row-start-1 h-[3px] w-5 -rotate-45 rounded-full bg-bone" />
          </button>
          <nav aria-label="Menu" className="my-auto flex flex-col">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                data-menu-item
                onClick={(e) => {
                  menu.current?.close();
                  goTo(e, href);
                }}
                className="loud border-b-3 border-ink py-5 text-[clamp(44px,13vw,84px)]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
