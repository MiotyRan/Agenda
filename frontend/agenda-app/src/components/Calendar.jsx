import { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin  from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import frLocale from '@fullcalendar/core/locales/fr';
import { useEvents } from '../hooks/useEvents';
import EventModal from './EventModal';

export default function Calendar() {
  const { events, addEvent, editEvent, removeEvent } = useEvents();
  const [modalOpen, setModalOpen]     = useState(false);
  const [eventToEdit, setEventToEdit] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');

  // Clic sur une date vide → ouvrir modal de création
  const handleDateClick = (info) => {
    setEventToEdit(null);
    setSelectedDate(info.dateStr);
    setModalOpen(true);
  };

  // Clic sur un événement existant → ouvrir modal d'édition
  const handleEventClick = (info) => {
    setEventToEdit(info.event);
    setModalOpen(true);
  };

  const handleSubmit = (formData) => {
    if (eventToEdit) {
      editEvent(eventToEdit.id, formData);
    } else {
      addEvent({ ...formData, date: formData.date || selectedDate });
    }
  };

  const handleDelete = () => {
    if (eventToEdit && window.confirm('Supprimer cet événement ?')) {
      removeEvent(eventToEdit.id);
      setModalOpen(false);
    }
  };

  return (
    <div className="calendar-wrapper">
      <div className="calendar-header">
        <h1>📅 Mon Agenda</h1>
        <button className="btn-new" onClick={() => {
          setEventToEdit(null);
          setModalOpen(true);
        }}>
          + Nouvel événement
        </button>
      </div>

      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left:   'prev,next today',
          center: 'title',
          right:  'dayGridMonth,timeGridWeek,timeGridDay',
        }}
        locales={[frLocale]}
        locale="fr"
        events={events}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        height="auto"
      />

      <EventModal
        key={eventToEdit?.id ?? 'new'}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        eventToEdit={eventToEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}