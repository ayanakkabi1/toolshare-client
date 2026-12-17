import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi } from '../../services/api';

export function useManagerReservations() {
  return useQuery({ queryKey: queryKeys.reservations.movements(), queryFn: reservationsApi.movements });
}
