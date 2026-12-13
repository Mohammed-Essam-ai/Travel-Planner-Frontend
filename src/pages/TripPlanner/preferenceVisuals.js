// Colour + icon for an interest tile, chosen from the interest name (API codes like "historic_sites").
const RULES = [
  [/nature|park|wildlife|waterfall|forest|garden/i, { icon: "leaf", cls: "from-[#3f9d67] to-[#2d7d52]" }],
  [/histor|museum|religio|monument|ancient|heritage|temple/i, { icon: "landmark", cls: "from-[#d9a96a] to-[#b9792f]" }],
  [/beach|sea|water|island|dive/i, { icon: "waves", cls: "from-[#58c7e6] to-[#2aa6cc]" }],
  [/shop|market|bazaar|mall/i, { icon: "bag", cls: "from-[#e8739a] to-[#c0446f]" }],
  [/advent|hike|mountain|desert|safari/i, { icon: "mountain", cls: "from-[#8a7bd8] to-[#5e4fb8]" }],
];
export const interestVisual = (name = "") => (RULES.find(([re]) => re.test(name)) || [null, { icon: "sparkles", cls: "from-[#6f7fd6] to-[#3b33c9]" }])[1];
