import { useMutation, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi } from '../../services/api';

export function useReturnReservation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => reservationsApi.return(id, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.reservations.movements() });
      await queryClient.invalidateQueries({ queryKey: queryKeys.reservations.overdue() });
    },
  });
}
