// Fixed choices shown by the Plan a Trip form. `value` is what the API receives
// (casing follows the example request in the API docs).
export const TRIP_TYPES = [
  { value: "Business", label: "Business", icon: "briefcase" },
  { value: "Couple", label: "Couple", icon: "heart" },
  { value: "Solo", label: "Solo", icon: "user" },
  { value: "Family", label: "Family", icon: "users" },
];
export const TRANSPORTS = [
  { value: "car", label: "Car", icon: "car" },
  { value: "bus", label: "Bus", icon: "bus" },
  { value: "train", label: "Train", icon: "train" },
  { value: "plane", label: "Plane", icon: "send" },
];
export const BUDGETS = [
  { value: "low", label: "Low", hint: "$ - $$" },
  { value: "medium", label: "Medium", hint: "$$$" },
  { value: "high", label: "High", hint: "$$$$" },
];
export const DEFAULT_PLAN_FORM = { tripType: "Family", country: "Egypt", interests: [], transportation: "plane", budget: "medium", days: 3 };
