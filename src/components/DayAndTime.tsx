import { useEffect, useState } from "react";

export default function DayAndTime({
  twelveHourClock,
  showSeconds,
}: {
  twelveHourClock: boolean;
  showSeconds: boolean;
}) {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="flex items-center flex-col">
      <div className="text-8xl font-['Fraunces'] font-bold">
        {time.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: showSeconds ? "2-digit" : undefined,
          hour12: twelveHourClock,
        })}
      </div>
      <div className="text-2xl font-['Fraunces']">
        {time.toLocaleDateString("en-IN", { dateStyle: "full" })}
      </div>
    </div>
  );
}
