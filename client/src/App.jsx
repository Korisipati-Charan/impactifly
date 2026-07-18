import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import CampaignsPage from "./pages/CampaignsPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import DonationsPage from "./pages/DonationsPage.jsx";
import DonorsPage from "./pages/DonorsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import ReportsPage from "./pages/ReportsPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="campaigns" element={<CampaignsPage />} />
          <Route path="donations" element={<DonationsPage />} />
          <Route path="donors" element={<DonorsPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="admin" element={<ProtectedRoute roles={["ADMIN"]} />}>
            <Route index element={<AdminPage />} />
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
