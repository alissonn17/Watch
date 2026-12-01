"use client";

import { useEffect, useState } from "react";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export default function WatchComponent() {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    const updateDate = () => setDate(new Date());
    updateDate();
    const intervalId = window.setInterval(updateDate, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center">
      <h3 className="text-lg font-semibold">
        <time dateTime={date?.toISOString()} suppressHydrationWarning>
          {date ? dateFormatter.format(date) : "Carregando data..."}
        </time>
      </h3>
    </div>
  );
}