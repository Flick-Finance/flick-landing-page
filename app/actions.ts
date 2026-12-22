"use server";

import { addToWaitlist } from "@/lib/waitlist";

export type WaitlistState = {
  status: "idle" | "joined" | "error";
  message?: string;
  /** Handed back on an error, because React clears the form. */
  email?: string;
};

/** Loose on purpose: it catches typos, it does not prove the inbox exists. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function joinWaitlist(
  _previous: WaitlistState,
  form: FormData,
): Promise<WaitlistState> {
  const email = String(form.get("email") ?? "").trim();

  // People never see this field, so only a bot fills it in. Let it think it won.
  if (form.get("website")) return { status: "joined" };

  if (email.length > 254 || !EMAIL.test(email)) {
    return {
      status: "error",
      message: "Check your email address.",
      email: email.slice(0, 254),
    };
  }

  try {
    await addToWaitlist(email.toLowerCase());
  } catch (error) {
    // The reason only: the address itself stays out of the logs.
    console.error("[waitlist]", error);
    return {
      status: "error",
      message: "That did not save. Please try again.",
      email,
    };
  }

  return { status: "joined" };
}
