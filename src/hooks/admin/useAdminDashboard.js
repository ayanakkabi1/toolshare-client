import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi, storesApi, usersApi } from '../../services/api';

export function useAdminDashboard() {
  const stores = useQuery({ queryKey: queryKeys.stores.lists(), queryFn: storesApi.list });
  const users = useQuery({ queryKey: queryKeys.users.all, queryFn: usersApi.listAll });
  const managers = useQuery({ queryKey: queryKeys.users.managers(), queryFn: usersApi.listManagers });
  const reservations = useQuery({ queryKey: queryKeys.reservations.all, queryFn: reservationsApi.all });

  return { stores, users, managers, reservations };
}
