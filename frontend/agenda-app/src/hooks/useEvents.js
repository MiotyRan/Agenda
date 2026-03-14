import { useState, useEffect } from 'react';
import { getEvents, createEvent, updateEvent, deleteEvent } from '../api/eventApi';

export function useEvents() {
  const [events, setEvents]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await getEvents();
      // Adapter au format FullCalendar
      const formatted = res.data.map(e => ({
        id:    e.id,
        title: e.title,
        start: `${e.date}T${e.start_time}`,
        end:   `${e.date}T${e.end_time}`,
        extendedProps: {
          description: e.description,
          user_id:     e.user_id,
        },
      }));
      setEvents(formatted);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
//   const addEvent = async (data) => {
//     try {
//       console.log('📤 Données envoyées :', data);
//       const res = await createEvent(data);
//       console.log('✅ Événement créé :', res.data);
//       fetchEvents();
//     } catch (err) {
//       // ← Remplacer cette ligne
//       console.error('❌ Erreur validation :', err.response?.data?.errors);
//     }
//   };
  const addEvent = async (data) => {
    await createEvent(data);
    fetchEvents();
  };

  const editEvent = async (id, data) => {
    await updateEvent(id, data);
    fetchEvents();
  };

  const removeEvent = async (id) => {
    await deleteEvent(id);
    fetchEvents();
  };

  useEffect(() => { fetchEvents(); }, []);

  return { events, loading, error, addEvent, editEvent, removeEvent };
}