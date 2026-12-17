import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { RequireAuth } from './composants/RequireAuth';
import { AccessDeniedPage, RequireRole } from './composants/RoleGuard';
import AppLayout from './layouts/AppLayout';
import { useAuth } from './contexts/AuthContext';
import { roleDestinations } from './services/auth';
import LoginPage from './pages/LoginPage';
import InstallationPage from './pages/InstallationPage';
import { ClientDashboard } from './pages/client/ClientDashboard';
import { StoresPage, StoreDetailPage } from './pages/client/StoresPage';
import { CatalogPage } from './pages/client/CatalogPage';
import { ToolDetailPage } from './pages/client/ToolDetailPage';
import { MyReservationsPage, ReservationDetailPage } from './pages/client/MyReservationsPage';
import { ManagerDashboard } from './pages/manager/ManagerDashboard';
import { ManagerEquipmentPage } from './pages/manager/ManagerEquipmentPage';
import { ManagerReservationsPage } from './pages/manager/ManagerReservationsPage';
import { ManagerUsersPage } from './pages/manager/ManagerUsersPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminStoresPage } from './pages/admin/AdminStoresPage';
import { AdminAccountsPage } from './pages/admin/AdminAccountsPage';
import { AdminReservationsPage } from './pages/admin/AdminReservationsPage';

function NotFoundPage() {
  return (
    <section className="page">
      <span className="eyebrow eyebrow--purple">Erreur 404</span>
      <h1>Cette page n’existe pas.</h1>
      <p>Vérifiez l’adresse ou retournez à votre espace.</p>
      <Link className="button" to="/">
        Accueil
      </Link>
    </section>
  );
}

function RootRedirect() {
  const { user } = useAuth();
  return <Navigate to={user ? roleDestinations[user.role] || '/dashboard' : '/login'} replace />;
}

function RoutedApp() {
  return (
    <Routes>
      <Route path="/installation" element={<InstallationPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="/access-denied" element={<AccessDeniedPage />} />
          <Route element={<RequireRole role="user" />}>
            <Route path="/dashboard" element={<ClientDashboard />} />
            <Route path="/stores" element={<StoresPage />} />
            <Route path="/stores/:storeId" element={<StoreDetailPage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:equipmentId" element={<ToolDetailPage />} />
            <Route path="/reservations" element={<MyReservationsPage />} />
            <Route path="/reservations/:reservationId" element={<ReservationDetailPage />} />
          </Route>
          <Route element={<RequireRole role="manager" />}>
            <Route path="/manager" element={<ManagerDashboard />} />
            <Route path="/manager/equipment" element={<ManagerEquipmentPage />} />
            <Route path="/manager/reservations" element={<ManagerReservationsPage />} />
            <Route path="/manager/users" element={<ManagerUsersPage />} />
          </Route>
          <Route element={<RequireRole role="admin" />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/stores" element={<AdminStoresPage />} />
            <Route path="/admin/accounts" element={<AdminAccountsPage />} />
            <Route path="/admin/reservations" element={<AdminReservationsPage />} />
          </Route>
          <Route path="/owner/*" element={<Navigate to="/manager" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RoutedApp />
    </BrowserRouter>
  );
}
