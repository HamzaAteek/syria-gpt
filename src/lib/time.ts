// lib/time.ts
export function timeAgo(timestamp: number, locale: string = "ar") {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const diff = timestamp - Date.now(); // سالب للماضي

  const divisions = [
    { amount: 1000, name: "second" as const },
    { amount: 60, name: "minute" as const },
    { amount: 60, name: "hour" as const },
    { amount: 24, name: "day" as const },
    { amount: 7, name: "week" as const },
    { amount: 4.34524, name: "month" as const },
    { amount: 12, name: "year" as const },
  ];

  let duration = diff;
  for (let i = 0; i <= divisions.length; i++) {
    const division = divisions[i];
    if (!division) {
      return rtf.format(Math.round(duration), "year");
    }
    if (Math.abs(duration) < division.amount) {
      return rtf.format(Math.round(duration), division.name);
    }
    duration /= division.amount;
  }
}
