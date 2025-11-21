const compactNumberFormatter = new Intl.NumberFormat("en", {
  maximumFractionDigits: 1,
  notation: "compact",
});

export function formatCount(value: number): string {
  return compactNumberFormatter.format(value);
}
