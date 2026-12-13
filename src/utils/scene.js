// Picks which flat illustration to show when a place has no (working) image_url.
const RULES = [
  [/beach|sea|coast|sharm|dahab|hurghada|marsa|red sea|diving|island|corniche/i, "beach"],
  [/luxor|aswan|nile|felucca|karnak|valley|temple|abu simbel/i, "sunset"],
  [/oasis|siwa|desert|sahara|dune|fayoum/i, "oasis"],
  [/alexandria|lighthouse|qaitbay|library/i, "alex"],
  [/cairo|mosque|islamic|citadel|khan|saladin|old city|church|monastery/i, "cairo"],
  [/giza|pyramid|sphinx|saqqara|memphis/i, "desert"],
];
const ALL = ["desert", "beach", "sunset", "oasis", "cairo", "alex"];
export function pickScene(text = "") {
  const hit = RULES.find(([re]) => re.test(text));
  if (hit) return hit[1];
  const h = [...String(text)].reduce((a, c) => a + c.charCodeAt(0), 0);
  return ALL[h % ALL.length];
}
