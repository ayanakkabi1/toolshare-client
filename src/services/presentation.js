export function idOf(value) {
  return value?._id || value?.id || value || '';
}

export function asArray(value) {
  return Array.isArray(value) ? value : [];
}

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat('fr-MA', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(date);
}

export function personName(value) {
  if (!value) return '—';
  if (typeof value === 'string') return value;
  return [value.firstName, value.lastName].filter(Boolean).join(' ') || value.email || '—';
}

export function initialsOf(user) {
  if (!user) return 'U';
  const initials = [user.firstName, user.lastName]
    .filter(Boolean)
    .map((name) => name[0])
    .join('');
  return (initials || user.email?.[0] || 'U').toUpperCase();
}

export function errorMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    'Une erreur est survenue. Réessayez.'
  );
}

export const statusLabels = {
  confirmed: 'Confirmée',
  in_progress: 'En cours',
  completed: 'Terminée',
  cancelled: 'Annulée',
  confirmed_fr: 'Confirmée',
};
