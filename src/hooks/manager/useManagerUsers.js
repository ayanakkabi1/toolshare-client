import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { usersApi } from '../../services/api';

export function useManagerUsers() {
  return useQuery({ queryKey: queryKeys.users.list(), queryFn: usersApi.list });
}
