import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi, storesApi, toolsApi } from '../../services/api';

export function useStores() {
  return useQuery({ queryKey: queryKeys.stores.lists(), queryFn: storesApi.list });
}

export function useCatalog(params = {}) {
  return useQuery({
    queryKey: queryKeys.tools.list({ ...params, audience: 'client' }),
    queryFn: () => toolsApi.catalogue(params),
  });
}

export function useMyReservations() {
  return useQuery({
    queryKey: queryKeys.reservations.list({ scope: 'mine' }),
    queryFn: reservationsApi.mine,
  });
}
