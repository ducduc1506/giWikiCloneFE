import { useEffect, useState } from "react";

const regions = [
  { name: "Asia", offset: 8 },
  { name: "EU", offset: 1 },
  { name: "NA", offset: -5 },
];

function getResetDiff(offset: number) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const local = new Date(utc + 3600000 * offset);

  const resetTime = new Date(local);
  resetTime.setHours(4, 0, 0, 0); // Reset lúc 4h sáng
  if (local >= resetTime) resetTime.setDate(resetTime.getDate() + 1);

  return resetTime.getTime() - local.getTime();
}

function format(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${h}h ${m}m ${s}s`;
}

export default function DailyReset() {
  const [times, setTimes] = useState(
    regions.map((r) => getResetDiff(r.offset))
  );
  useEffect(() => {
    const interval = setInterval(() => {
      setTimes((prev) => prev.map((t) => (t > 1000 ? t - 1000 : 0)));
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
      {regions.map((region, i) => (
        <div key={region.name} className="text-white font-semibold">
          ({region.name}) <span className="text-white">{format(times[i])}</span>
        </div>
      ))}
    </>
  );
}
