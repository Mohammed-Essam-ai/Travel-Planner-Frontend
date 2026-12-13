import { ToastProvider } from "./ToastContext";
import { AuthProvider } from "./AuthContext";
import { ReferenceDataProvider } from "./ReferenceDataContext";
import { FavoritesProvider } from "./FavoritesContext";
import { TripsProvider } from "./TripsContext";
import { RecommendationsProvider } from "./RecommendationsContext";

// Order matters – a provider can only use hooks of the providers above it:
//   Toast → (none) · Auth → (none) · ReferenceData/Favorites/Trips/Recommendations → Auth (Favorites also Toast)
export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <ReferenceDataProvider>
          <FavoritesProvider>
            <TripsProvider>
              <RecommendationsProvider>{children}</RecommendationsProvider>
            </TripsProvider>
          </FavoritesProvider>
        </ReferenceDataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
