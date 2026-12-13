export const formatEGP = (n) => `EGP ${Number(n).toLocaleString("en-US")}`;

// "historic_sites" -> "Historic Sites"
export const prettify = (code = "") =>
  String(code).replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim().replace(/\b\p{L}/gu, (c) => c.toUpperCase());

export const initials = (name = "") => name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() || "").join("") || "T";
export const pluralize = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export const truncate = (text = "", max = 140) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
