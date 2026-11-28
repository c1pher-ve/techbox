"use client";

import React, { useEffect, useState } from "react";
import { Clock } from "lucide-react";

function getTimeToNextSlot(): { hours: string; minutes: string; seconds: string; slotLabel: string } {
  const now = new Date();
  // Campus dispatch slots at 10:00, 14:00, 18:00, 21:00 local time
  const slotHours = [10, 14, 18, 21];
  let target = new Date(now);
  let slotLabel = "10:00 AM";

  const nextHour = slotHours.find((h) => h > now.getHours() || (h === now.getHours() && now.getMinutes() === 0 && now.getSeconds() === 0));

  if (nextHour !== undefined) {
    target.setHours(nextHour, 0, 0, 0);
    slotLabel = nextHour > 12 ? `${nextHour - 12}:00 PM` : nextHour === 12 ? "12:00 PM" : `${nextHour}:00 AM`;
  } else {
    target.setDate(target.getDate() + 1);
    target.setHours(slotHours[0], 0, 0, 0);
    slotLabel = "10:00 AM";
  }

  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const totalSec = Math.floor(diffMs / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  return {
    hours: String(h).padStart(2, "0"),
    minutes: String(m).padStart(2, "0"),
    seconds: String(s).padStart(2, "0"),
    slotLabel,
  };
}

export function NextDeliveryTimer() {
  const [time, setTime] = useState<{ hours: string; minutes: string; seconds: string; slotLabel: string } | null>(null);

  useEffect(() => {
    setTime(getTimeToNextSlot());
    const interval = setInterval(() => {
      setTime(getTimeToNextSlot());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-xl border border-orange-200 shadow-2xs shrink-0">
      <Clock className="w-4 h-4 text-[#ff6a00]" />
      <div className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1">
        <span className="text-slate-900 font-extrabold">
          {time ? `Next Dispatch (${time.slotLabel}):` : "Next Dispatch:"}
        </span>
        <span className="px-2 py-0.5 rounded bg-[#ff6a00] text-white font-black">
          {time ? `${time.hours}h` : "--h"}
        </span>
        <span>:</span>
        <span className="px-2 py-0.5 rounded bg-[#ff6a00] text-white font-black">
          {time ? `${time.minutes}m` : "--m"}
        </span>
        <span>:</span>
        <span className="px-2 py-0.5 rounded bg-[#ff6a00] text-white font-black">
          {time ? `${time.seconds}s` : "--s"}
        </span>
      </div>
    </div>
  );
}
