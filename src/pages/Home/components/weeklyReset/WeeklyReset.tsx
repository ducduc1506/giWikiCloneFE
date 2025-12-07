import { useEffect, useState } from "react";

const regions = [
  { name: "Asia", offset: 8 },
  { name: "EU", offset: 1 },
  { name: "NA", offset: -5 },
];

function getWeeklyResetDiff(offset: number) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const local = new Date(utc + 3600000 * offset);

  // Tính ngày reset gần nhất (Thứ Hai 4:00 sáng)
  const resetTime = new Date(local);
  resetTime.setHours(4, 0, 0, 0);

  const currentDay = resetTime.getDay(); // Chủ nhật = 0, Thứ hai = 1,...
  const daysToNextMonday = (8 - currentDay) % 7 || 7;

  resetTime.setDate(resetTime.getDate() + daysToNextMonday);

  if (local >= resetTime) {
    resetTime.setDate(resetTime.getDate() + 7); // Qua tuần sau
  }

  return resetTime.getTime() - local.getTime();
}

function format(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const d = Math.floor(totalSec / (3600 * 24));
  const h = String(Math.floor((totalSec % (3600 * 24)) / 3600)).padStart(
    2,
    "0"
  );
  const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${d}d ${h}h ${m}m ${s}s`;
}

export default function WeeklyReset() {
  const [times, setTimes] = useState(
    regions.map((r) => getWeeklyResetDiff(r.offset))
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
          ({region.name}) <span>{format(times[i])}</span>
        </div>
      ))}
    </>
  );
}
