// Fallback lists used only when GET /options/ is unavailable
// (the backend docs flag that endpoint as currently broken).
export const optionDefaults = {
  tripTypes: ["Business", "Couple", "Solo", "Family"],
  interests: ["Nature", "History", "Beaches", "Shopping", "Adventure", "Culture"],
  transportations: ["Car", "Bus", "Train", "Plane"],
  budgets: ["Low", "Medium", "High"],
};
