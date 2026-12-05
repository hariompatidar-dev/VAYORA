import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "../components/layout/AdminLayout.jsx";
import MainLayout from "../components/layout/MainLayout.jsx";
import AdminWorkspacePage from "../features/admin/pages/AdminWorkspacePage.jsx";
import LoginPage from "../features/auth/pages/LoginPage.jsx";
import RegisterPage from "../features/auth/pages/RegisterPage.jsx";
import DestinationsPage from "../features/destinations/pages/DestinationsPage.jsx";
import DestinationDetailsPage from "../features/destinations/pages/DestinationDetailsPage.jsx";
import HomePage from "../features/home/pages/HomePage.jsx";
import PackagesPage from "../features/packages/pages/PackagesPage.jsx";
import PackageDetailsPage from "../features/packages/pages/PackageDetailsPage.jsx";
import BookingPlaceholderPage from "../features/packages/pages/BookingPlaceholderPage.jsx";
import HotelsPage from "../features/hotels/pages/HotelsPage.jsx";
import FlightsPage from "../features/flights/pages/FlightsPage.jsx";
import ItineraryPage from "../features/itinerary/pages/ItineraryPage.jsx";
import GalleryPage from "../features/gallery/pages/GalleryPage.jsx";
import ReviewsPage from "../features/reviews/pages/ReviewsPage.jsx";
import ContactPage from "../features/contact/pages/ContactPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route
          path="/destinations/:destinationId"
          element={<DestinationDetailsPage />}
        />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/packages/:packageId" element={<PackageDetailsPage />} />
        <Route
          path="/booking/:packageId"
          element={<BookingPlaceholderPage />}
        />
        <Route path="/hotels" element={<HotelsPage />} />
        <Route path="/flights" element={<FlightsPage />} />
        <Route path="/itinerary" element={<ItineraryPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/register" element={<RegisterPage />} />
      <Route
        element={
          <ProtectedRoute requiredRole="admin" redirectTo="/auth/login" />
        }
      >
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminWorkspacePage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
