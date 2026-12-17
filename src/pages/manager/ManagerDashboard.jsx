import { Metrics, PageTitle, ReservationColumns, SectionHeader, Table } from '../../composants/ResourceUI';
import { QueryState } from '../../composants/PageStates';
import { useManagerDashboard } from '../../hooks/manager/useManagerDashboard';

export function ManagerDashboard() {
  const { users, equipment, movements, overdue } = useManagerDashboard();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace gestionnaire"
        title="Vue d'ensemble"
        description="Supervisez votre magasin et les réservations."
      />
      <Metrics
        items={[
          { label: 'Clients', value: users.data?.length ?? '—' },
          { label: 'Matériel', value: equipment.data?.length ?? '—' },
          { label: 'Mouvements', value: movements.data?.length ?? '—' },
          { label: 'Retards', value: overdue.data?.length ?? '—' },
        ]}
      />
      <SectionHeader title="Retards" linkTo="/manager/reservations" />
      <QueryState query={overdue} empty="Aucun retard enregistré.">
        {(rows) => <Table columns={ReservationColumns()} rows={rows.slice(0, 5)} />}
      </QueryState>
    </section>
  );
}
