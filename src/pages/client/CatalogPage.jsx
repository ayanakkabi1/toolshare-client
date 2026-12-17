import { EmptyState, QueryState } from '../../composants/PageStates';
import { PageTitle } from '../../composants/ResourceUI';
import { idOf } from '../../services/presentation';
import { ReservationModal } from './ReservationModal';
import { useCatalogPage } from '../../hooks/client/useCatalogPage';

export function CatalogPage() {
  const {
    selectedStore, setSearchParams, search, setSearch, booking, setBooking, stores, catalog, filtered,
    handleSubmit, submitting, error, notice, closeBooking, selectEquipment,
  } = useCatalogPage();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace client"
        title="Catalogue"
        description="Parcourez le matériel disponible et réservez vos créneaux."
      />
      <div className="flex flex-wrap gap-4 mb-6">
        <label className="flex flex-col gap-2">
          <span className="text-primary-dark text-sm font-semibold">Magasin</span>
          <select
            className="input-field w-48"
            value={selectedStore}
            onChange={(e) => setSearchParams({ store: e.target.value })}
          >
            <option value="">Tous les magasins</option>
            {stores.data?.map((store) => (
              <option key={idOf(store)} value={idOf(store)}>
                {store.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 flex-1">
          <span className="text-primary-dark text-sm font-semibold">Recherche</span>
          <input
            type="text"
            className="input-field"
            placeholder="Nom, référence, description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>
      <QueryState query={catalog} empty="Aucun matériel ne correspond à votre recherche.">
        {() =>
          filtered.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((tool) => (
                <article className="card p-6 hover-lift" key={idOf(tool)}>
                  <h3 className="text-lg font-display font-bold text-primary-dark mb-2">{tool.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tool.description}</p>
                  <div className="flex flex-col gap-2">
                    <button
                      className="btn-secondary text-sm"
                      onClick={() => selectEquipment(tool)}
                    >
                      Réserver
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState>Aucun matériel ne correspond à votre recherche.</EmptyState>
          )
        }
      </QueryState>
      <ReservationModal
        booking={booking}
        onChange={setBooking}
        onClose={closeBooking}
        onSubmit={handleSubmit}
        submitting={submitting}
        error={error}
        message={notice}
      />
    </section>
  );
}
