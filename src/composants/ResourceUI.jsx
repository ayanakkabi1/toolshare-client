import { Link } from 'react-router-dom';
import { formatDate, idOf, initialsOf, personName, statusLabels } from '../services/presentation';

export function PageTitle({ eyebrow, title, description, action }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-7">
      <div>
        {eyebrow && <span className="inline-block text-primary text-xs font-bold tracking-widest uppercase mb-2">{eyebrow}</span>}
        <h1 className="text-3xl sm:text-[clamp(29px,4vw,40px)] font-display font-bold tracking-tight text-primary-dark mb-2">{title}</h1>
        {description && <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{description}</p>}
      </div>
      {action}
    </header>
  );
}

export function Metrics({ items }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-6" aria-label="Indicateurs">
      {items.map(({ label, value, note }) => (
        <article className="card p-4 hover-lift" key={label}>
          <span className="text-gray-600 text-xs font-semibold uppercase tracking-wide">{label}</span>
          <strong className="block text-3xl font-display font-bold text-primary-dark mt-2">{value}</strong>
          {note && <small className="text-gray-500 text-xs mt-1 block">{note}</small>}
        </article>
      ))}
    </section>
  );
}

export function Table({ columns, rows, empty = 'Aucun résultat.', rowKey = idOf }) {
  if (!rows.length) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center text-gray-500">
        <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p className="text-sm">{empty}</p>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-sage-light bg-white shadow-sm">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            {columns.map((column) => (
              <th key={column.label} className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row, index) => (
            <tr key={rowKey(row) || index} className="hover:bg-sage-light/30 transition-colors">
              {columns.map((column) => (
                <td key={column.label} className="px-5 py-4 text-sm text-gray-700">
                  {column.render ? column.render(row) : (row[column.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatusBadge({ status }) {
  const label = statusLabels[status] || status || 'Inconnu';
  const colorMap = {
    confirmed: 'badge-success',
    in_progress: 'badge-info',
    completed: 'badge-success',
    cancelled: 'badge-error',
    pending: 'badge-warning',
  };
  const badgeClass = colorMap[status] || 'badge-neutral';
  return <span className={badgeClass}>{label}</span>;
}

export function ReservationColumns({ detailPath = true } = {}) {
  return [
    {
      label: 'Matériel',
      render: (reservation) => {
        const equipment = reservation.equipmentId || reservation.equipment;
        const name = equipment?.name || equipment?.reference || 'Équipement';
        const id = idOf(reservation);
        return detailPath ? (
          <Link to={`/reservations/${id}`} className="font-semibold text-primary hover:text-primary-dark hover:underline underline-offset-2 transition-colors">
            {name}
          </Link>
        ) : name;
      },
    },
    { label: 'Début', render: (reservation) => formatDate(reservation.startAt) },
    { label: 'Fin prévue', render: (reservation) => formatDate(reservation.endAt) },
    { label: 'Statut', render: (reservation) => <StatusBadge status={reservation.status} /> },
  ];
}

export function ReservationPerson({ reservation }) {
  return personName(reservation.userId || reservation.user);
}

export function SectionHeader({ title, linkTo, linkLabel = 'Voir tout →' }) {
  return (
    <div className="flex items-center justify-between mt-8 mb-4">
      <h2 className="text-xl font-display font-bold text-primary-dark">{title}</h2>
      {linkTo && (
        <Link
          to={linkTo}
          className="text-primary font-semibold text-sm hover:text-primary-dark hover:underline underline-offset-2 transition-colors"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export function DetailItem({ label, children, strong = false }) {
  return (
    <div>
      <span className="text-gray-600 text-xs font-semibold uppercase">{label}</span>
      <p className={`text-primary-dark${strong ? ' font-semibold' : ''}`}>{children}</p>
    </div>
  );
}

function Avatar({ user }) {
  return (
    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-semibold shrink-0">
      {initialsOf(user)}
    </div>
  );
}

export function UserCard({ user, children }) {
  return (
    <article className="card p-6 hover-lift">
      <div className="flex items-center gap-3 mb-4">
        <Avatar user={user} />
        <div>
          <h3 className="font-semibold text-primary-dark">{personName(user)}</h3>
          <p className="text-gray-600 text-sm">{user.email}</p>
        </div>
      </div>
      {children}
    </article>
  );
}

export function FormError({ error }) {
  if (!error) return null;
  return (
    <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm animate-fade-in" role="alert">
      <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
      {error}
    </div>
  );
}
