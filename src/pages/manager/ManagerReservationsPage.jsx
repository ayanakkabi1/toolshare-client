import { QueryState } from '../../composants/PageStates';
import { PageTitle, ReservationColumns, Table } from '../../composants/ResourceUI';
import { useManagerReservations } from '../../hooks/manager/useManagerReservations';

export function ManagerReservationsPage() {
  const movements = useManagerReservations();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace gestionnaire"
        title="Réservations"
        description="Gérez les entrées et sorties de matériel."
      />
      <QueryState query={movements} empty="Aucun mouvement enregistré.">
        {(rows) => <Table columns={ReservationColumns()} rows={rows} />}
      </QueryState>
    </section>
  );
}
