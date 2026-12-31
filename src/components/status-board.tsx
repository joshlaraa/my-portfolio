import { useEffect, useState } from "react";

import { SplitFlap } from "@/components/split-flap";
import { WEEKDAY_STATUS, WEEKEND_STATUS } from "@/data/portfolio";

const phoenixClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Phoenix",
  weekday: "short",
  hour: "numeric",
  minute: "2-digit",
  hourCycle: "h23",
});

function readClock() {
  const parts = Object.fromEntries(
    phoenixClock.formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  const hour = Number(parts.hour);
  const weekend = parts.weekday === "Sat" || parts.weekday === "Sun";
  const schedule = weekend ? WEEKEND_STATUS : WEEKDAY_STATUS;
  return {
    time: `${hour % 12 || 12}:${parts.minute} ${hour < 12 ? "AM" : "PM"}`,
    status: schedule.find((slot) => hour < slot.until)!.text,
  };
}

export function StatusBoard() {
  const [clock, setClock] = useState(readClock);

  useEffect(() => {
    const id = window.setInterval(() => setClock(readClock()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mt-8 w-full">
      <SplitFlap text={clock.status} />
      <div className="mt-3 flex items-center justify-between text-sm text-muted-foreground">
        <p className="flex items-center gap-2">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-[#34c759] opacity-60 motion-safe:animate-ping" />
            <span className="relative size-2 rounded-full bg-[#34c759]" />
          </span>
          Phoenix, AZ
        </p>
        <p className="tabular-nums">{clock.time}</p>
      </div>
    </div>
  );
}
