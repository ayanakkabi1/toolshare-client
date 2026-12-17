import { QueryState } from '../../composants/PageStates';
import { PageTitle, UserCard } from '../../composants/ResourceUI';
import { idOf } from '../../services/presentation';
import { useManagerUsers } from '../../hooks/manager/useManagerUsers';

export function ManagerUsersPage() {
  const users = useManagerUsers();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace gestionnaire"
        title="Clients"
        description="Consultez les clients de votre magasin."
      />
      <QueryState query={users} empty="Aucun client enregistré.">
        {(rows) => (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rows.map((user) => (
              <UserCard user={user} key={idOf(user)}>
                <p className="text-gray-600 text-sm">{user.phone || 'Aucun téléphone'}</p>
              </UserCard>
            ))}
          </div>
        )}
      </QueryState>
    </section>
  );
}
