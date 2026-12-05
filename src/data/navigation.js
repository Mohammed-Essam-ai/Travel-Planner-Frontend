import { Home, Compass, Send, Briefcase, CalendarDays, Heart, Settings } from "lucide-react";

// Single source of truth for every navigation list (sidebar, user menu, footer).
const home = { to: "/", label: "Home", icon: Home, end: true };
const explore = { to: "/explore", label: "Explore", icon: Compass };
const plan = { to: "/plan", label: "Plan a Trip", icon: Send, floatingIcon: Compass };
const trips = { to: "/trips", label: "My Trips", icon: Briefcase, floatingIcon: CalendarDays };
const favorites = { to: "/favorites", label: "Favorites", icon: Heart, floatingIcon: Heart, floatingFill: true };
const settings = { to: "/profile", label: "Settings", icon: Settings };

export const PANEL_NAV = [home, explore, plan, trips, favorites, settings]; // full-height sidebar
export const FLOATING_NAV = [plan, trips, favorites, settings];              // floating sidebar on /plan
export const USER_MENU_NAV = [home, trips, favorites, settings];
export const FOOTER_NAV = [explore, plan, trips, favorites];
