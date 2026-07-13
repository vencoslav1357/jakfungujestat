// Deterministic number formatting so server and client render identically.
// (Intl/toLocaleString can differ in the thousands separator between Node and
// the browser, which causes React hydration mismatches.)

const NBSP = " ";

/** Groups an integer with non-breaking spaces, e.g. 1234567 -> "1 234 567". */
export function groupThousands(value: number): string {
  const rounded = Math.round(value);
  const neg = rounded < 0;
  const digits = Math.abs(rounded).toString();
  const groups: string[] = [];
  for (let i = digits.length; i > 0; i -= 3) {
    groups.unshift(digits.slice(Math.max(0, i - 3), i));
  }
  return (neg ? "-" : "") + groups.join(NBSP);
}

/** "1 234 Kč" */
export function formatCZK(value: number): string {
  return groupThousands(value) + NBSP + "Kč";
}

/** Compact CZK for axis labels: "1,2 mil." / "45 tis." / "320". */
export function formatCZKShort(value: number): string {
  if (value >= 1_000_000)
    return (value / 1_000_000).toFixed(1).replace(".", ",") + " mil.";
  if (value >= 1000) return Math.round(value / 1000) + " tis.";
  return String(Math.round(value));
}
