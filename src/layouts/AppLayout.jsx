import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import ToolshareLogo from '../composants/ToolshareLogo';
import { initialsOf, personName } from '../services/presentation';

const navigation = {
  user: [
    { to: '/dashboard', label: 'Vue d’ensemble', end: true },
    { to: '/stores', label: 'Magasins' },
    { to: '/catalog', label: 'Catalogue' },
    { to: '/reservations', label: 'Mes réservations' },
  ],
  manager: [
    { to: '/manager', label: 'Vue d’ensemble', end: true },
    { to: '/manager/equipment', label: 'Matériel' },
    { to: '/manager/reservations', label: 'Réservations' },
    { to: '/manager/users', label: 'Clients' },
  ],
  admin: [
    { to: '/admin', label: 'Vue d’ensemble', end: true },
    { to: '/admin/stores', label: 'Magasins' },
    { to: '/admin/accounts', label: 'Comptes' },
    { to: '/admin/reservations', label: 'Réservations' },
  ],
};

function AppLayout() {
  const { user, role, logout, accessDenied, clearAccessDenied } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-light to-sage">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-sage-light shadow-sm">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="flex items-center gap-8 min-h-[82px]">
            <ToolshareLogo />
            <nav className="flex-1 flex items-center gap-2 overflow-x-auto" aria-label="Navigation principale">
              {(navigation[role] || []).map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                      isActive
                        ? 'bg-sage-light text-primary shadow-sm'
                        : 'text-gray-600 hover:bg-sage-light/50 hover:text-primary'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-gray-600">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-semibold">
                  {initialsOf(user)}
                </div>
                <span className="max-w-[150px] truncate">{personName(user)}</span>
              </div>
              <button
                className="btn-secondary text-xs"
                type="button"
                onClick={logout}
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-[1240px] mx-auto px-6 py-10 pb-18">
        {accessDenied && (
          <div className="flex items-center justify-between gap-4 mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm animate-fade-in" role="alert">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              Cette action est interdite pour votre compte.
            </div>
            <button
              type="button"
              onClick={clearAccessDenied}
              className="text-red-700 hover:text-red-900 font-semibold"
            >
              Fermer
            </button>
          </div>
        )}
        <div className="animate-slide-up">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
