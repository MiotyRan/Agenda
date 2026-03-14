import { useState } from 'react'; // ← plus besoin de useEffect

const EMPTY_FORM = {
  title: '', description: '', date: '',
  start_time: '', end_time: '', user_id: 2,
};

// Fonction pour extraire les données initiales
function getInitialForm(eventToEdit) {
  if (!eventToEdit) return EMPTY_FORM;
  return {
    title:       eventToEdit.title,
    description: eventToEdit.extendedProps?.description || '',
    date:        eventToEdit.start?.split('T')[0] || '',
    start_time:  eventToEdit.start?.split('T')[1]?.slice(0, 5) || '',
    end_time:    eventToEdit.end?.split('T')[1]?.slice(0, 5) || '',
    user_id:     eventToEdit.extendedProps?.user_id || 2,
  };
}

export default function EventModal({ isOpen, onClose, onSubmit, onDelete, eventToEdit }) {
  const [form, setForm] = useState(() => getInitialForm(eventToEdit));

  if (!isOpen) return null;

  const handleChange = (e) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <h2>{eventToEdit ? 'Modifier' : 'Nouvel'} événement</h2>
        <form onSubmit={handleSubmit}>
          <label>Titre *</label>
          <input name="title" value={form.title}
            onChange={handleChange} required />

          <label>Description</label>
          <textarea name="description" value={form.description}
            onChange={handleChange} />

          <label>Date *</label>
          <input type="date" name="date" value={form.date}
            onChange={handleChange} required />

          <div className="time-row">
            <div>
              <label>Début *</label>
              <input type="time" name="start_time" value={form.start_time}
                onChange={handleChange} required />
            </div>
            <div>
              <label>Fin *</label>
              <input type="time" name="end_time" value={form.end_time}
                onChange={handleChange} required />
            </div>
          </div>

          <div className="modal-actions">
            {eventToEdit && (
              <button type="button" className="btn-delete" onClick={onDelete}>
                Supprimer
              </button>
            )}
            <button type="button" onClick={onClose} className="btn-cancel">
              Annuler
            </button>
            <button type="submit" className="btn-submit">
              {eventToEdit ? 'Enregistrer' : 'Créer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}