import { ToastProvider } from "./ToastContext";
import { AuthProvider } from "./AuthContext";
import { UserProvider } from "./UserContext";
import { OptionsProvider } from "./OptionsContext";
import { FavoritesProvider } from "./FavoritesContext";
import { TripsProvider } from "./TripsContext";
import { RecommendationsProvider } from "./RecommendationsContext";

// Provider order matters: each provider may only use hooks of the providers above it.
//   Toast  → (no deps)
//   Auth   → session & tokens
//   User   → needs Auth
//   Options / Favorites / Recommendations → need Auth (Favorites also Toast)
//   Trips  → independent (localStorage)
export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <UserProvider>
          <OptionsProvider>
            <FavoritesProvider>
              <TripsProvider>
                <RecommendationsProvider>{children}</RecommendationsProvider>
              </TripsProvider>
            </FavoritesProvider>
          </OptionsProvider>
        </UserProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
