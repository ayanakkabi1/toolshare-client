import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { toolsApi } from '../../services/api';
import { errorMessage } from '../../services/presentation';

export function useManagerEquipment() {
  const equipment = useQuery({ queryKey: queryKeys.tools.list(), queryFn: toolsApi.list });
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const updateStatus = useMutation({
    mutationFn: ({ id, data }) => toolsApi.updateStatus(id, data),
    onSuccess: async () => {
      setMessage('Statut mis à jour.');
      setError('');
      setEditing(null);
      await queryClient.invalidateQueries({ queryKey: queryKeys.tools.list() });
    },
    onError: (err) => {
      setMessage('');
      setError(errorMessage(err));
    },
  });
  return { equipment, editing, setEditing, message, error, updateStatus };
}
