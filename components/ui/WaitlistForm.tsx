"use client";

import { useActionState, useId } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions";
import { cn } from "@/lib/cn";

const START: WaitlistState = { status: "idle" };

/** One email field in the shape of the button it stands in for. */
export function WaitlistForm({ size = "md" }: { size?: "md" | "lg" }) {
  const [state, action, pending] = useActionState(joinWaitlist, START);
  const id = useId();
  const failed = state.status === "error";
  const large = size === "lg";
  const height = large ? "min-h-17 wide:min-h-14" : "min-h-15 wide:min-h-12";

  return (
    <div className={cn("w-full", large && "max-w-[400px]")}>
      {state.status !== "joined" && (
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
      <div role="status">
        {failed && (
          <p id={`${id}-message`} className="mt-2 text-base font-bold">
            {state.message}
          </p>
        )}
        {state.status === "joined" && (
          <p
            className={cn(
              "flex items-center justify-center rounded-full bg-bone px-5 text-lg font-bold text-ink wide:text-base",
              height,
            )}
          >
            You’re on the list.
          </p>
        )}
      </div>
    </div>
  );
}
