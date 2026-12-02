export const formatEGP = (n) => `EGP ${Number(n || 0).toLocaleString("en-US")}`;
export const gradients = [
  "linear-gradient(180deg,#7fcbff,#1e8fc4)", "linear-gradient(180deg,#8fb8f5,#fbe3a0 60%,#d9a441)",
  "linear-gradient(180deg,#ffc08a,#e2a35a 70%,#c9873f)", "linear-gradient(180deg,#9ccaff,#2f6ba3)",
  "linear-gradient(180deg,#ffc08a,#d9945a 55%,#3c8ab0)", "linear-gradient(180deg,#8fe0f5,#2fc2c0 60%,#ecd9a0)",
];
export const gradientFor = (seed = "") => gradients[[...String(seed)].reduce((a, c) => a + c.charCodeAt(0), 0) % gradients.length];

const periods = [["morning", "Morning"], ["afternoon", "Afternoon"], ["evening", "Evening"]];
// API day {day, location, morning, afternoon, evening} -> UI day {day, title, activities[]}
export const planToItinerary = (plan) =>
  (plan.itinerary || []).map((d, i) => ({
    day: d.day ?? i + 1,
    title: d.location || `Day ${d.day ?? i + 1}`,
    activities: periods.filter(([k]) => d[k]).map(([k, label], j) => ({ id: `a${d.day ?? i}-${j}-${Date.now()}`, period: label, text: d[k] })),
  }));

export const planToTrip = (plan) => ({
  country: plan.country, tripType: plan.trip_type, budget: plan.budget_level, transportation: plan.transportation,
  cost: plan.estimated_total_cost_egp, days: plan.duration_days ?? plan.itinerary?.length ?? 0,
  title: plan.itinerary?.[0]?.location || plan.country,
  itinerary: planToItinerary(plan),
  places: (plan.selected_places || []).map((p) => ({ id: p.place_id, name: p.name, image: p.image_url })),
});
