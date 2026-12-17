import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { reservationsApi } from '../../services/api';
import { errorMessage } from '../../services/presentation';

export function getReservationErrorMessage(error) {
  return error?.response?.status === 409
    ? 'Ce créneau vient d\'être réservé. Choisissez une autre date.'
    : errorMessage(error);
}

export function useAvailabilityCheck() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const mutation = useMutation({ mutationFn: reservationsApi.availability });

  async function check(payload) {
    setMessage('');
    setError('');
    try {
      const result = await mutation.mutateAsync(payload);
      setMessage(result.available ? 'Ce créneau est disponible.' : 'Ce créneau est déjà pris.');
      return result;
    } catch (err) {
      setError(errorMessage(err));
      return null;
    }
  }

  return { check, isPending: mutation.isPending, message, error };
}
