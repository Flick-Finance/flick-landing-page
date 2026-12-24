"use client";

import { useActionState, useEffect, useId, useRef, useSyncExternalStore } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { CoinBody } from "./CoinBody";

const START: WaitlistState = { status: "idle" };

/** Shared by every form on the page, so joining in one closes the others. */
let joinedHere = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

function markJoined() {
  joinedHere = true;
  listeners.forEach((listener) => listener());
}

/** One email field in the shape of the button it stands in for. */
export function WaitlistForm({ size = "md" }: { size?: "md" | "lg" }) {
  const [state, action, pending] = useActionState(joinWaitlist, START);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const joinedThis = state.status === "joined";
  const joinedOther = useSyncExternalStore(
    subscribe,
    () => joinedHere,
    () => false,
  );
  const joined = joinedThis || joinedOther;

  useEffect(() => {
    if (joinedThis) markJoined();
  }, [joinedThis]);

  // The coin drops in, spins and lands. Only where the person pressed.
  useGSAP(
    () => {
      if (!joinedThis || !matchMedia(MOTION_OK).matches) return;
      gsap
        .timeline()
        .from("[data-joined]", { scaleX: 0.86, duration: 0.7, ease: "elastic.out(1, 0.5)" })
        .from("[data-joined-coin]", { y: -130, duration: 0.8, ease: "bounce.out" }, 0)
        .from("[data-joined-spin]", { rotationX: -1080, duration: 0.95, ease: "power2.out" }, 0)
        .from("[data-joined-text]", { x: -14, opacity: 0, duration: 0.45, ease: "power3.out" }, 0.3);
    },
    { scope: root, dependencies: [joinedThis] },
  );

  const failed = state.status === "error";
  const large = size === "lg";
  const height = large ? "min-h-17 wide:min-h-14" : "min-h-15 wide:min-h-12";

  return (
    <div ref={root} className={cn("w-full", large && "max-w-[400px]")}>
      {!joined && (
        <form
          action={action}
          noValidate
          className={cn(
            "flex items-stretch rounded-full bg-bone p-1.5 wide:p-1",
            height,
          )}
        >
          <label htmlFor={id} className="sr-only">
            Email address
          </label>
          <input
            key={state.email}
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            defaultValue={state.email}
            placeholder="Your email"
            aria-invalid={failed}
            aria-describedby={failed ? `${id}-message` : undefined}
            className="w-0 flex-1 rounded-full bg-transparent pr-2 pl-5 text-lg font-[550] text-ink placeholder:text-muted wide:pl-4 wide:text-base"
          />
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
          <button
            type="submit"
            disabled={pending}
            className="shrink-0 rounded-full bg-ink px-5 text-lg font-bold text-bone transition-opacity disabled:opacity-60 wide:px-4 wide:text-base"
          >
            {pending ? "Saving" : "Notify me"}
          </button>
        </form>
      )}

      {/* Always here, so screen readers hear the result arrive. */}
      <div role={joinedOther && !joinedThis ? undefined : "status"}>
        {failed && !joined && (
          <p id={`${id}-message`} className="mt-2 text-base font-bold">
            {state.message}
          </p>
        )}
        {joined && (
          <p
            data-joined
            className={cn(
              "flex items-center justify-center gap-3 rounded-full bg-bone px-5 text-lg font-bold text-ink wide:text-base",
              height,
            )}
          >
            <span
              data-joined-coin
              aria-hidden="true"
              className="relative block size-(--coin) shrink-0 perspective-[160px] [--coin:2.25rem]"
            >
              <span data-joined-spin className="absolute inset-0 block transform-3d">
                <CoinBody />
              </span>
            </span>
            <span data-joined-text>You’re on the list.</span>
          </p>
        )}
      </div>
    </div>
  );
}
