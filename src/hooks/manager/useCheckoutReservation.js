import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi } from '../../services/api';

export function useCheckoutReservation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: reservationsApi.checkout,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.reservations.movements() });
      await queryClient.invalidateQueries({ queryKey: queryKeys.reservations.overdue() });
    },
  });
}
