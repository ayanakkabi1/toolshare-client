import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { usersApi } from '../../services/api';

export function useAdminAccounts() {
  const users = useQuery({ queryKey: queryKeys.users.all, queryFn: usersApi.listAll });
  const managers = useQuery({ queryKey: queryKeys.users.managers(), queryFn: usersApi.listManagers });
  return { users, managers };
}
