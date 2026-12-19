import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
export function aggregateStreet(log) {
  const totals = new Map();
  for (const line of log.split(/\r?\n/)) {
    const m = /(?:^|\s)KSTREET_METRIC (\d{4}-\d{2}-\d{2}) ([01]) ([01])\s*$/.exec(line);
    if (!m || (m[2] === "0" && m[3] === "0")) continue;
    const d = totals.get(m[1]) || { visit: 0, detail: 0 };
    d.visit += +m[2]; d.detail += +m[3]; totals.set(m[1], d);
  }
  return Object.fromEntries([...totals].sort(([a], [b]) => a.localeCompare(b)));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(aggregateStreet(readFileSync(process.argv[2] || 0, "utf8")), null, 2));
