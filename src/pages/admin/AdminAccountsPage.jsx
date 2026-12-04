import { QueryState } from '../../composants/PageStates';
import { PageTitle, Table, UserCard } from '../../composants/ResourceUI';
import { idOf } from '../../services/presentation';
import { useAdminAccounts } from '../../hooks/admin/useAdminAccounts';

const accountColumns = [
  { label: 'Nom', render: (user) => [user.firstName, user.lastName].filter(Boolean).join(' ') },
  { label: 'Email', key: 'email' },
  { label: 'Rôle', key: 'role' },
  { label: 'Statut', render: (user) => (user.isActive ? 'Actif' : 'Inactif') },
];

export function AdminAccountsPage() {
  const { users, managers } = useAdminAccounts();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace administrateur"
        title="Comptes"
        description="Gérez les utilisateurs et gestionnaires."
      />
      <div className="mb-8">
        <h2 className="text-xl font-display font-bold text-primary-dark mb-4">Gestionnaires</h2>
        <QueryState query={managers} empty="Aucun gestionnaire enregistré.">
          {(rows) => (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rows.map((manager) => (
                <UserCard user={manager} key={idOf(manager)}>
                  <p className="text-gray-600 text-sm mb-2">
                    Magasin : {manager.storeId ? (typeof manager.storeId === 'object' ? manager.storeId.name : manager.storeId) : 'Non affecté'}
                  </p>
                </UserCard>
              ))}
            </div>
          )}
        </QueryState>
      </div>
      <div>
        <h2 className="text-xl font-display font-bold text-primary-dark mb-4">Tous les utilisateurs</h2>
        <QueryState query={users} empty="Aucun utilisateur enregistré.">
          {(rows) => <Table columns={accountColumns} rows={rows} />}
        </QueryState>
      </div>
    </section>
  );
}
