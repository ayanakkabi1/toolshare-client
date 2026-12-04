import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../config/queryKeys';
import { storesApi } from '../../services/api';
import { errorMessage } from '../../services/presentation';

export function useAdminStores() {
  const stores = useQuery({ queryKey: queryKeys.stores.lists(), queryFn: storesApi.list });
  const queryClient = useQueryClient();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const removeStore = useMutation({
    mutationFn: storesApi.remove,
    onSuccess: async () => {
      setMessage('Magasin supprimé.');
      setError('');
      await queryClient.invalidateQueries({ queryKey: queryKeys.stores.lists() });
    },
    onError: (err) => {
      setMessage('');
      setError(errorMessage(err));
    },
  });
  return { stores, message, error, removeStore };
}
