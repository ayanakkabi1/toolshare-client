import { Metrics, PageTitle, ReservationColumns, SectionHeader, Table } from '../../composants/ResourceUI';
import { QueryState } from '../../composants/PageStates';
import { useAdminDashboard } from '../../hooks/admin/useAdminDashboard';

export function AdminDashboard() {
  const { stores, users, managers, reservations } = useAdminDashboard();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace administrateur"
        title="Vue d'ensemble"
        description="Supervisez l'ensemble de la plateforme."
      />
      <Metrics
        items={[
          { label: 'Magasins', value: stores.data?.length ?? '—' },
          { label: 'Utilisateurs', value: users.data?.length ?? '—' },
          { label: 'Gestionnaires', value: managers.data?.length ?? '—' },
          { label: 'Réservations', value: reservations.data?.length ?? '—' },
        ]}
      />
      <SectionHeader title="Réservations récentes" linkTo="/admin/reservations" />
      <QueryState query={reservations} empty="Aucune réservation enregistrée.">
        {(rows) => <Table columns={ReservationColumns()} rows={rows.slice(0, 5)} />}
      </QueryState>
    </section>
  );
}
