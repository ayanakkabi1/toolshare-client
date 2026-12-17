import { QueryState } from '../../composants/PageStates';
import { FormError, PageTitle, StatusBadge } from '../../composants/ResourceUI';
import { idOf } from '../../services/presentation';
import { useManagerEquipment } from '../../hooks/manager/useManagerEquipment';

export function ManagerEquipmentPage() {
  const { equipment, editing, setEditing, message, error, updateStatus } = useManagerEquipment();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace gestionnaire"
        title="Matériel"
        description="Gérez le matériel de votre magasin."
      />
      {(error || message) && (
        <div className="card p-6 mb-6">
          <FormError error={error} />
          {message && <p className="text-green-600 text-sm mb-4">{message}</p>}
        </div>
      )}
      <QueryState query={equipment} empty="Aucun matériel enregistré.">
        {(rows) => (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rows.map((tool) => (
              <article className="card p-6 hover-lift" key={idOf(tool)}>
                <h3 className="text-lg font-display font-bold text-primary-dark mb-2">{tool.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{tool.reference}</p>
                <div className="flex items-center justify-between mb-4">
                  <StatusBadge status={tool.status} />
                </div>
                {editing === idOf(tool) ? (
                  <div className="flex gap-2">
                    <select
                      className="input-field flex-1"
                      defaultValue={tool.status}
                      onChange={(e) => updateStatus.mutate({ id: idOf(tool), data: { status: e.target.value } })}
                    >
                      <option value="available">Disponible</option>
                      <option value="maintenance">En maintenance</option>
                      <option value="unavailable">Indisponible</option>
                    </select>
                    <button className="btn-secondary" onClick={() => setEditing(null)}>
                      Annuler
                    </button>
                  </div>
                ) : (
                  <button className="btn-secondary text-sm" onClick={() => setEditing(idOf(tool))}>
                    Modifier le statut
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </QueryState>
    </section>
  );
}
