import { Routes, Route } from "react-router-dom";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/AppLayout";
import AuthPage from "./pages/Auth/AuthPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import ExplorePage from "./pages/Explore/ExplorePage";
import PlaceDetailsPage from "./pages/PlaceDetails/PlaceDetailsPage";
import TripPlannerPage from "./pages/TripPlanner/TripPlannerPage";
import RecommendationsPage from "./pages/Recommendations/RecommendationsPage";
import PlanPreviewPage from "./pages/TripDetails/PlanPreviewPage";
import TripDetailsPage from "./pages/TripDetails/TripDetailsPage";
import MyTripsPage from "./pages/MyTrips/MyTripsPage";
import TourGuidesPage from "./pages/TourGuides/TourGuidesPage";
import AssistantPage from "./pages/Assistant/AssistantPage";
import SavedPlacesPage from "./pages/SavedPlaces/SavedPlacesPage";
import SettingsPage from "./pages/Profile/SettingsPage";
import NotFoundPage from "./pages/NotFound/NotFoundPage";

// Route tree = guard → layout → page.
//   GuestRoute      Login / Register (signed-in users are redirected on)
//   ProtectedRoute  everything else (signed-out users are redirected to /login)
export default function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
        </Route>
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/places/:id" element={<PlaceDetailsPage />} />
          <Route path="/plan" element={<TripPlannerPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/recommendations/:index" element={<PlanPreviewPage />} />
          <Route path="/trips" element={<MyTripsPage />} />
          <Route path="/trips/:id" element={<TripDetailsPage />} />
          <Route path="/guides" element={<TourGuidesPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/favorites" element={<SavedPlacesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
