export const fmt = new Intl.NumberFormat(undefined, { maximumFractionDigits: 4 });
export const fmtPct = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });

export function nextListName(lists: Record<string, string[]>): string {
  const count = Object.keys(lists).length;
  const letter = String.fromCharCode(65 + count);
  return `List ${letter}`;
}