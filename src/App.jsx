import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/routing/ProtectedRoute";
import GuestRoute from "./components/routing/GuestRoute";
import AuthLayout from "./layouts/AuthLayout";
import MainLayout from "./layouts/MainLayout";
import FocusLayout from "./layouts/FocusLayout";
import PlanLayout from "./layouts/PlanLayout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import ExplorePage from "./pages/ExplorePage";
import DestinationDetailPage from "./pages/DestinationDetailPage";
import TripPlannerPage from "./pages/TripPlannerPage";
import RecommendationsPage from "./pages/RecommendationsPage";
import PlanPreviewPage from "./pages/PlanPreviewPage";
import MyTripsPage from "./pages/MyTripsPage";
import TripDetailsPage from "./pages/TripDetailsPage";
import SavedPlacesPage from "./pages/SavedPlacesPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

// Route tree = guard → layout → page.
//   GuestRoute      Login / Register (signed-in users are redirected home)
//   ProtectedRoute  everything else (signed-out users are redirected to /login)
export default function App() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        {/* Sidebar-less: Top destinations and "Your Trip" */}
        <Route element={<FocusLayout />}>
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/recommendations/:index" element={<PlanPreviewPage />} />
          <Route path="/trips/:id" element={<TripDetailsPage />} />
        </Route>
        {/* Scenic full-bleed: Plan a Trip */}
        <Route element={<PlanLayout />}>
          <Route path="/plan" element={<TripPlannerPage />} />
        </Route>
        {/* Standard app shell */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/explore/:id" element={<DestinationDetailPage />} />
          <Route path="/trips" element={<MyTripsPage />} />
          <Route path="/favorites" element={<SavedPlacesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
