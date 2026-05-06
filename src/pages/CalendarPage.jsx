import { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import ChatWidget from '../components/chat/ChatWidget';
import './CalendarPage.css';

const API = 'http://localhost:5000';
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [loading, setLoading] = useState(true);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  useEffect(() => {
    fetchEvents();
  }, [month, year]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/events?month=${month + 1}&year=${year}`);
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    } finally {
      setLoading(false);
    }
  };

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => { setCurrentDate(new Date()); setSelectedDate(null); };

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const getEventsForDay = (day) => {
    return events.filter((e) => {
      const d = new Date(e.date);
      return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year;
    });
  };

  const selectedEvents = selectedDate ? getEventsForDay(selectedDate) : [];

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const isToday = (day) => day === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <div className="calendar-page">
      <Navbar />

      <div className="cal-layout">
        <div className="cal-main">
          <header className="cal-header">
            <div className="cal-nav">
              <button onClick={prevMonth} className="cal-nav-btn">‹</button>
              <h2>{MONTHS[month]} {year}</h2>
              <button onClick={nextMonth} className="cal-nav-btn">›</button>
            </div>
            <button onClick={goToday} className="cal-today-btn">Today</button>
          </header>

          <div className="cal-grid">
            {DAYS.map((d) => (
              <div key={d} className="cal-day-header">{d}</div>
            ))}
            {calendarDays.map((day, i) => {
              if (!day) return <div key={`e-${i}`} className="cal-cell empty" />;
              const dayEvents = getEventsForDay(day);
              return (
                <button
                  key={day}
                  className={`cal-cell ${isToday(day) ? 'today' : ''} ${selectedDate === day ? 'selected' : ''} ${dayEvents.length > 0 ? 'has-events' : ''}`}
                  onClick={() => setSelectedDate(day)}
                >
                  <span className="cal-day-num">{day}</span>
                  {dayEvents.length > 0 && (
                    <div className="cal-dots">
                      {dayEvents.slice(0, 3).map((ev, j) => (
                        <span key={j} className={`cal-dot ${ev.category}`} />
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="cal-legend">
            <span><span className="cal-dot conference" /> Conference</span>
            <span><span className="cal-dot hackathon" /> Hackathon</span>
            <span><span className="cal-dot workshop" /> Workshop</span>
            <span><span className="cal-dot meetup" /> Meetup</span>
          </div>
        </div>

        {/* Side Panel */}
        <aside className={`cal-side ${selectedDate ? 'open' : ''}`}>
          {selectedDate ? (
            <>
              <h3>{MONTHS[month]} {selectedDate}, {year}</h3>
              {selectedEvents.length === 0 ? (
                <p className="cal-side-empty">No events on this day</p>
              ) : (
                <div className="cal-side-events">
                  {selectedEvents.map((ev) => (
                    <div key={ev._id} className="cal-side-card">
                      <span className={`ep-cat-badge ${ev.category}`}>{ev.category}</span>
                      <h4>{ev.title}</h4>
                      <p>⏰ {ev.time}</p>
                      <p>📍 {ev.location}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="cal-side-placeholder">
              <span>📅</span>
              <p>Click a date to see events</p>
            </div>
          )}
        </aside>
      </div>

      <ChatWidget />
    </div>
  );
}

export default CalendarPage;
