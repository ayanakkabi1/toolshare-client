import { Metrics, PageTitle, ReservationColumns, SectionHeader, Table } from '../../composants/ResourceUI';
import { QueryState } from '../../composants/PageStates';
import { useMyReservations, useStores } from '../../hooks/client/queries';

export function ClientDashboard() {
  const stores = useStores();
  const reservations = useMyReservations();
  const rows = Array.isArray(reservations.data) ? reservations.data : [];
  const upcoming = rows.filter((item) => item.status === 'confirmed');

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace client"
        title="Votre espace"
        description="Retrouvez les magasins et suivez vos réservations."
      />
      <Metrics
        items={[
          { label: 'Magasins actifs', value: stores.data?.length ?? '—' },
          { label: 'Réservations à venir', value: reservations.isPending ? '…' : upcoming.length },
          { label: 'Historique total', value: reservations.isPending ? '…' : rows.length },
        ]}
      />
      <SectionHeader title="Réservations récentes" linkTo="/reservations" linkLabel="Tout voir →" />
      <QueryState query={reservations} empty="Vous n'avez pas encore de réservation.">
        {(data) => (
          <Table
            columns={ReservationColumns()}
            rows={data.slice(0, 5)}
          />
        )}
      </QueryState>
    </section>
  );
}
