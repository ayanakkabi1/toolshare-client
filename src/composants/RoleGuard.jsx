import { Link, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { roleDestinations } from '../services/auth';

export function RequireRole({ role }) {
  const { user } = useAuth();
  return user?.role === role ? <Outlet /> : <Navigate to="/access-denied" replace />;
}

export function AccessDeniedPage() {
  const { role } = useAuth();
  return (
    <section className="page">
      <span className="eyebrow eyebrow--purple">Accès refusé</span>
      <h1>Vous n’avez pas accès à cet espace.</h1>
      <p>Votre rôle actuel ({role}) ne permet pas d’ouvrir cette page.</p>
      <Link className="button" to={roleDestinations[role] || '/login'}>
        Retourner à mon espace
      </Link>
    </section>
  );
}
