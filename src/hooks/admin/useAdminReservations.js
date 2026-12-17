import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi } from '../../services/api';

export function useAdminReservations() {
  return useQuery({ queryKey: queryKeys.reservations.all, queryFn: reservationsApi.all });
}
