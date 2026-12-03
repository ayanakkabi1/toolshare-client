import { Link, useParams } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState, QueryState } from '../../composants/PageStates';
import { PageTitle } from '../../composants/ResourceUI';
import { idOf } from '../../services/presentation';
import { useStores } from '../../hooks/client/queries';

export function StoresPage() {
  const stores = useStores();
  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace client"
        title="Nos magasins"
        description="Choisissez un magasin pour parcourir le matériel disponible."
      />
      <QueryState query={stores} empty="Aucun magasin actif n'est disponible.">
        {(data) => (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((store) => (
              <article className="card p-6 hover-lift" key={idOf(store)}>
                <span className="inline-block text-primary text-xs font-bold tracking-widest uppercase mb-2">Magasin {store.code}</span>
                <h2 className="text-xl font-display font-bold text-primary-dark mb-4">{store.name}</h2>
                <div className="flex flex-col gap-3">
                  <Link className="btn-secondary text-center" to={`/stores/${idOf(store)}`}>
                    Détails du magasin
                  </Link>
                  <Link className="btn-primary text-center" to={`/catalog?store=${idOf(store)}`}>
                    Voir le catalogue
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </QueryState>
    </section>
  );
}

export function StoreDetailPage() {
  const { storeId } = useParams();
  const stores = useStores();
  const store = stores.data?.find((s) => idOf(s) === storeId);

  if (stores.isPending) return <LoadingState />;
  if (stores.isError) return <ErrorState error={stores.error} />;
  if (!store) return <EmptyState>Magasin introuvable.</EmptyState>;

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace client"
        title={store.name}
        description={`Magasin ${store.code}`}
      />
      <div className="card p-6 mb-6">
        <p className="text-gray-600">{store.description || 'Aucune description disponible.'}</p>
      </div>
      <Link className="btn-primary" to={`/catalog?store=${idOf(store)}`}>
        Voir le catalogue
      </Link>
    </section>
  );
}
