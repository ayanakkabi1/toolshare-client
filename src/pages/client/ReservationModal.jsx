import { FormError } from '../../composants/ResourceUI';

export function ReservationModal({
  booking,
  onChange,
  onClose,
  onSubmit,
  submitting = false,
  error,
  message,
}) {
  if (!booking?.equipment) return null;

  const update = (patch) => onChange({ ...booking, ...patch });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="card w-full max-w-lg p-6 animate-slide-up">
        <h3 className="text-xl font-display font-bold text-primary-dark mb-4">
          Réserver : {booking.equipment.name}
        </h3>
        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-primary-dark text-sm font-semibold">Date et heure de début</span>
            <input
              type="datetime-local"
              className="input-field"
              value={booking.startAt}
              onChange={(e) => update({ startAt: e.target.value })}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-primary-dark text-sm font-semibold">Durée (heures)</span>
            <input
              type="number"
              className="input-field"
              min="1"
              max="24"
              value={booking.durationHours}
              onChange={(e) => update({ durationHours: e.target.value })}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-primary-dark text-sm font-semibold">Notes</span>
            <textarea
              className="input-field"
              rows="3"
              value={booking.notes}
              onChange={(e) => update({ notes: e.target.value })}
            />
          </label>
          <FormError error={error} />
          {message && (
            <p className="text-green-600 text-sm">{message}</p>
          )}
          <div className="flex gap-3">
            <button className="btn-secondary flex-1" onClick={onClose}>
              Annuler
            </button>
            <button className="btn-primary flex-[2]" onClick={onSubmit} disabled={submitting}>
              Vérifier et confirmer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
