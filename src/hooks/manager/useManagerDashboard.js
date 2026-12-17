import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { reservationsApi, toolsApi, usersApi } from '../../services/api';

export function useManagerDashboard() {
  const users = useQuery({ queryKey: queryKeys.users.list(), queryFn: usersApi.list });
  const equipment = useQuery({ queryKey: queryKeys.tools.list(), queryFn: toolsApi.list });
  const movements = useQuery({ queryKey: queryKeys.reservations.movements(), queryFn: reservationsApi.movements });
  const overdue = useQuery({ queryKey: queryKeys.reservations.overdue(), queryFn: reservationsApi.overdue });
  return { users, equipment, movements, overdue };
}
