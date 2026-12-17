import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi } from '../../services/api';
import { getReservationErrorMessage } from './useAvailabilityCheck';

export function useCreateReservation({ onSuccess } = {}) {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: reservationsApi.create,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.reservations.all });
      onSuccess?.();
    },
  });

  return {
    ...mutation,
    error: mutation.error ? getReservationErrorMessage(mutation.error) : '',
  };
}
