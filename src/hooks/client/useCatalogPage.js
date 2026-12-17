import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { idOf } from '../../services/presentation';
import { useCatalog, useStores } from './queries';
import { useAvailabilityCheck } from './useAvailabilityCheck';
import { useCreateReservation } from './useCreateReservation';

const emptyBooking = { equipment: null, startAt: '', durationHours: '2', notes: '' };

export function useCatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedStore = searchParams.get('store') || '';
  const [search, setSearch] = useState('');
  const [booking, setBooking] = useState(emptyBooking);
  const [message, setMessage] = useState('');
  const stores = useStores();
  const catalog = useCatalog(selectedStore ? { storeId: selectedStore } : {});
  const availability = useAvailabilityCheck();
  const createReservation = useCreateReservation({
    onSuccess: () => {
      setMessage('Réservation confirmée par le serveur.');
      setBooking({ ...emptyBooking });
    },
  });
  const filtered = useMemo(() => {
    const records = Array.isArray(catalog.data) ? catalog.data : [];
    const normalized = search.trim().toLocaleLowerCase('fr');
    return records.filter((tool) =>
      `${tool.name} ${tool.reference} ${tool.description}`.toLocaleLowerCase('fr').includes(normalized)
    );
  }, [catalog.data, search]);

  async function handleSubmit() {
    if (!booking.equipment || !booking.startAt) return;
    setMessage('');
    const payload = {
      equipmentId: idOf(booking.equipment),
      startAt: booking.startAt,
      durationHours: parseInt(booking.durationHours, 10),
      notes: booking.notes,
    };
    const result = await availability.check(payload);
    if (!result) return;
    if (!result.available) {
      setMessage("Ce matériel n’est pas disponible sur le créneau demandé.");
      return;
    }
    createReservation.mutate(payload);
  }

  return {
    selectedStore, setSearchParams, search, setSearch, booking, setBooking, stores, catalog, filtered,
    handleSubmit, submitting: availability.isPending || createReservation.isPending,
    error: availability.error || createReservation.error,
    notice: message || availability.message,
    closeBooking: () => setBooking({ ...emptyBooking }),
    selectEquipment: (equipment) => setBooking({ ...emptyBooking, equipment }),
  };
}
