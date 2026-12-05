import { QueryState } from '../../composants/PageStates';
import { PageTitle, ReservationColumns, Table } from '../../composants/ResourceUI';
import { useAdminReservations } from '../../hooks/admin/useAdminReservations';

export function AdminReservationsPage() {
  const reservations = useAdminReservations();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace administrateur"
        title="Réservations"
        description="Supervisez toutes les réservations de la plateforme."
      />
      <QueryState query={reservations} empty="Aucune réservation enregistrée.">
        {(rows) => <Table columns={ReservationColumns()} rows={rows} />}
      </QueryState>
    </section>
  );
}
