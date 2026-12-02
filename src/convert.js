// Exact by international definition (1959): 1 lb = 0.45359237 kg.
export const KG_PER_LB = 0.45359237;

/**
 * Parse user input into a finite number, or null if it isn't one.
 * Accepts commas as thousands separators ("1,234.5") and surrounding spaces.
 */
export function parseInput(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string") return null;
  const cleaned = value.trim().replace(/,/g, "");
  if (cleaned === "" || !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(cleaned)) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function lbToKg(lb) {
  return lb * KG_PER_LB;
}

export function kgToLb(kg) {
  return kg / KG_PER_LB;
}

/** Round to `digits` decimals and drop trailing zeros ("2.20" -> "2.2"). */
export function format(n, digits = 3) {
  if (!Number.isFinite(n)) return "";
  const rounded = Number(n.toFixed(digits));
  return (Object.is(rounded, -0) ? 0 : rounded).toString();
}

/** Convert a raw input string in the given direction; returns "" for invalid input. */
export function convert(input, from = "lb", digits = 3) {
  const n = parseInput(input);
  if (n === null) return "";
  return format(from === "lb" ? lbToKg(n) : kgToLb(n), digits);
}
