export const MS_PER_DAY = 86400000;

export function toDateKey(d) {
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export function daysSince(startDateStr) {
  const start = new Date(startDateStr + "T00:00:00");
  const today = new Date();
  const startMid = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.floor((todayMid - startMid) / MS_PER_DAY) + 1;
}

export const MILESTONES = [
  { days: 1, label: "Day 1" },
  { days: 3, label: "3 Days" },
  { days: 7, label: "1 Week" },
  { days: 14, label: "2 Weeks" },
  { days: 30, label: "1 Month" },
  { days: 60, label: "60 Days" },
  { days: 90, label: "90 Days" },
  { days: 100, label: "100 Days" },
  { days: 180, label: "6 Months" },
  { days: 365, label: "1 Year" },
];
