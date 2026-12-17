import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { EmptyState, ErrorState, LoadingState, QueryState } from '../../composants/PageStates';
import { DetailItem, PageTitle, ReservationColumns, StatusBadge, Table } from '../../composants/ResourceUI';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi } from '../../services/api';
import { formatDate, idOf } from '../../services/presentation';
import { useMyReservations } from '../../hooks/client/queries';

export function MyReservationsPage() {
  const reservations = useMyReservations();

  return (
    <section className="w-full">
      <PageTitle
        eyebrow="Espace client"
        title="Mes réservations"
        description="Consultez et gérez vos réservations de matériel."
      />
      <QueryState query={reservations} empty="Vous n'avez pas encore de réservation.">
        {(rows) => <Table columns={ReservationColumns()} rows={rows} />}
      </QueryState>
    </section>
  );
}

export function ReservationDetailPage() {
  const { reservationId } = useParams();
  const reservations = useMyReservations();
  const reservation = reservations.data?.find((r) => idOf(r) === reservationId);
  const queryClient = useQueryClient();
  const cancelMutation = useMutation({
    mutationFn: reservationsApi.cancel,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.reservations.list({ scope: 'mine' }) });
    },
  });

  if (reservations.isPending) return <LoadingState />;
  if (reservations.isError) return <ErrorState error={reservations.error} />;
  if (!reservation) return <EmptyState>Réservation introuvable.</EmptyState>;

  return (
    <section className="w-full max-w-2xl">
      <PageTitle
        eyebrow="Espace client"
        title="Détail de la réservation"
        description={`Référence : ${idOf(reservation)}`}
      />
      <div className="card p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <DetailItem label="Matériel" strong>{reservation.equipment?.name}</DetailItem>
          <DetailItem label="Statut"><StatusBadge status={reservation.status} /></DetailItem>
          <DetailItem label="Début">{formatDate(reservation.startAt)}</DetailItem>
          <DetailItem label="Fin prévue">{formatDate(reservation.endAt)}</DetailItem>
        </div>
        {reservation.status === 'confirmed' && (
          <button
            className="btn-danger"
            onClick={() => cancelMutation.mutate(idOf(reservation))}
            disabled={cancelMutation.isPending}
          >
            Annuler la réservation
          </button>
        )}
      </div>
    </section>
  );
}
