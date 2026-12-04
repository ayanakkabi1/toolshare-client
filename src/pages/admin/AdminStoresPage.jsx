import { QueryState } from '../../composants/PageStates';
import { FormError, PageTitle } from '../../composants/ResourceUI';
import { idOf } from '../../services/presentation';
import { useAdminStores } from '../../hooks/admin/useAdminStores';

export function AdminStoresPage() {
  const { stores, message, error, removeStore } = useAdminStores();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace administrateur"
        title="Magasins"
        description="Gérez les magasins de la plateforme."
      />
      {(error || message) && (
        <div className="card p-6 mb-6">
          <FormError error={error} />
          {message && <p className="text-green-600 text-sm mb-4">{message}</p>}
        </div>
      )}
      <QueryState query={stores} empty="Aucun magasin enregistré.">
        {(rows) => (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rows.map((store) => (
              <article className="card p-6 hover-lift" key={idOf(store)}>
                <span className="inline-block text-primary text-xs font-bold tracking-widest uppercase mb-2">Magasin {store.code}</span>
                <h3 className="text-lg font-display font-bold text-primary-dark mb-2">{store.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{store.description || 'Aucune description'}</p>
                <div className="flex gap-2">
                  <button className="btn-secondary text-sm flex-1">Modifier</button>
                  <button className="btn-danger text-sm" onClick={() => removeStore.mutate(idOf(store))}>
                    Supprimer
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </QueryState>
    </section>
  );
}
