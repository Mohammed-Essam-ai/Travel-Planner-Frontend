import { Briefcase, Heart, User, Users, Car, Bus, Train, Send, Navigation, Sparkles } from "lucide-react";

const norm = (s = "") => s.toLowerCase();
export const tripTypeIcon = (n) => ({ business: Briefcase, couple: Heart, solo: User, family: Users }[norm(n)] || Sparkles);
export const transportIcon = (n) => ({ car: Car, bus: Bus, train: Train, plane: Send, flight: Send }[norm(n)] || Navigation);

const q = "?w=500&q=70&auto=format&fit=crop";
const photos = {
  nature: "https://images.unsplash.com/photo-1501854140801-50d01698950b" + q,
  history: "https://images.unsplash.com/photo-1552832230-c0197dd311b5" + q,
  beaches: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" + q,
  adventure: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" + q,
  shopping: "https://images.unsplash.com/photo-1483985988355-763728e1935b" + q,
  culture: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750" + q,
};
const fallbacks = {
  nature: "linear-gradient(180deg,#f0a54a,#6aa84f)", history: "linear-gradient(180deg,#3b4a8a,#c9a24b)", beaches: "linear-gradient(180deg,#8fd3f4,#e9dfb0)",
  adventure: "linear-gradient(180deg,#8fb8f5,#6f7f8f)", shopping: "linear-gradient(180deg,#ffb347,#ff7e5f)", culture: "linear-gradient(180deg,#d9b38c,#6f9c7a)",
};
export const interestPhoto = (n) => photos[norm(n)] || "";
export const interestGradient = (n) => fallbacks[norm(n)] || "linear-gradient(180deg,#c7d8f7,#8eaee8)";
