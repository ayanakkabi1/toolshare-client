export function LoadingState({ label = 'Chargement…' }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center" role="status">
      <svg className="animate-spin h-12 w-12 text-primary mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p className="text-gray-600 text-sm">{label}</p>
    </div>
  );
}

export function ErrorState({ error }) {
  const message = error?.response?.data?.message || error?.response?.data?.error;
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center animate-fade-in" role="alert">
      <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-red-600" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      </div>
      <p className="text-red-600 text-sm max-w-md">
        {message ||
          (error?.response?.status === 403
            ? 'Vous ne disposez pas des droits nécessaires.'
            : 'Les données ne peuvent pas être chargées. Réessayez plus tard.')}
      </p>
    </div>
  );
}

export function EmptyState({ children = 'Aucun résultat pour le moment.' }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </div>
      <p className="text-gray-500 text-sm">{children}</p>
    </div>
  );
}

export function QueryState({ query, children, empty = 'Aucun résultat pour le moment.' }) {
  if (query.isPending) return <LoadingState />;
  if (query.isError) return <ErrorState error={query.error} />;
  if (!Array.isArray(query.data) || query.data.length === 0)
    return <EmptyState>{empty}</EmptyState>;
  return children(query.data);
}
