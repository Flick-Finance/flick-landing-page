"use client";

import { useSyncExternalStore } from "react";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  hour: "2-digit",
  minute: "2-digit",
});

const now = () => clock.format(new Date());

function subscribe(update: () => void) {
  const timer = setInterval(update, 5000);
  return () => clearInterval(timer);
}

/** The time in Lagos. Empty on the server, which cannot know when it is read. */
export function LagosTime() {
  const time = useSyncExternalStore(subscribe, now, () => "");
  return <span className="tabular-nums">{time && `, ${time}`}</span>;
}
