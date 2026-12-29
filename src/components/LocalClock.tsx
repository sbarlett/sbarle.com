"use client";

import { useSyncExternalStore } from "react";
import { InlineScript } from "@/components/InlineScript";
import { site } from "@/content/site";

const CLOCK_ID = "local-clock";
const CLOCK_REFRESH_MS = 5_000;
const CLOCK_PLACEHOLDER = "00:00";

const clockFormat = new Intl.DateTimeFormat("es-AR", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: site.timeZone,
});

const firstPaintClockScript = `document.getElementById("${CLOCK_ID}").textContent=new Intl.DateTimeFormat("es-AR",{hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"${site.timeZone}"}).format(new Date())`;

function subscribeToClock(onTick: () => void) {
  const timer = setInterval(onTick, CLOCK_REFRESH_MS);
  return () => clearInterval(timer);
}

const readClock = () => clockFormat.format(new Date());
const readServerClock = () => CLOCK_PLACEHOLDER;

export function LocalClock({ cityLabel }: { cityLabel: string }) {
  const time = useSyncExternalStore(subscribeToClock, readClock, readServerClock);

  return (
    <p className="needs-script">
      <span id={CLOCK_ID} suppressHydrationWarning className="tabular-nums">
        {time}
      </span>{" "}
      {cityLabel}
      <InlineScript code={firstPaintClockScript} />
    </p>
  );
}
