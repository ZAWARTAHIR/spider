import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import ChatWidget from '../components/chat/ChatWidget';
import './EventsPage.css';

const API = 'http://localhost:5000';
const CATEGORIES = ['all', 'conference', 'hackathon', 'workshop', 'meetup'];

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [regModal, setRegModal] = useState(null);
  const [regForm, setRegForm] = useState({ name: '', email: '' });
  const [regStatus, setRegStatus] = useState('');

  useEffect(() => {
    fetchEvents();
  }, [category]);

  useEffect(() => {
    const timer = setTimeout(() => fetchEvents(), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (category !== 'all') params.set('category', category);
      const res = await fetch(`${API}/events?${params}`);
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!regForm.name || !regForm.email) return;
    setRegStatus('loading');
    try {
      const res = await fetch(`${API}/events/${regModal._id}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regForm),
      });
      const data = await res.json();
      if (res.ok) {
        setRegStatus('success');
        setTimeout(() => { setRegModal(null); setRegStatus(''); setRegForm({ name: '', email: '' }); }, 2000);
        fetchEvents();
      } else {
        setRegStatus(data.error || 'Registration failed');
      }
    } catch {
      setRegStatus('Something went wrong');
    }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="events-page">
      <Navbar />

      <header className="ep-header">
        <h1>Explore <span>Events</span></h1>
        <p>Discover upcoming events, workshops, hackathons, and meetups</p>

        <div className="ep-controls">
          <div className="ep-search-box">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              id="ep-search"
            />
          </div>
          <Link to="/calendar" className="ep-calendar-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Calendar View
          </Link>
        </div>

        <div className="ep-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`ep-filter-btn ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </header>

      <main className="ep-content">
        {loading ? (
          <div className="ep-loading"><div className="ep-spinner" /><span>Loading events...</span></div>
        ) : events.length === 0 ? (
          <div className="ep-empty"><span>📭</span><p>No events found. Try a different search or filter.</p></div>
        ) : (
          <div className="ep-grid">
            {events.map((ev) => (
              <div className="ep-card" key={ev._id}>
                <div className="ep-card-top">
                  <span className={`ep-cat-badge ${ev.category}`}>{ev.category}</span>
                  <span className={`ep-status-badge ${ev.status}`}>{ev.status}</span>
                </div>
                <h3>{ev.title}</h3>
                <p className="ep-card-desc">{ev.description}</p>
                <div className="ep-card-meta">
                  <span>📅 {formatDate(ev.date)}</span>
                  <span>⏰ {ev.time}</span>
                  <span>📍 {ev.location}</span>
                </div>
                <div className="ep-card-footer">
                  <div className="ep-capacity">
                    <div className="ep-capacity-bar">
                      <div className="ep-capacity-fill" style={{ width: `${Math.min((ev.registeredCount / ev.capacity) * 100, 100)}%` }} />
                    </div>
                    <span>{ev.registeredCount}/{ev.capacity} registered</span>
                  </div>
                  <button className="ep-register-btn" onClick={() => setRegModal(ev)}>Register</button>
                </div>
                {ev.tags && (
                  <div className="ep-tags">
                    {ev.tags.slice(0, 3).map((t, i) => <span key={i} className="ep-tag">#{t}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Registration Modal */}
      {regModal && (
        <div className="ep-modal-overlay" onClick={() => { setRegModal(null); setRegStatus(''); }}>
          <div className="ep-modal" onClick={(e) => e.stopPropagation()}>
            <button className="ep-modal-close" onClick={() => { setRegModal(null); setRegStatus(''); }}>✕</button>
            <h2>Register for Event</h2>
            <h3>{regModal.title}</h3>
            <p>{formatDate(regModal.date)} · {regModal.time}</p>
            {regStatus === 'success' ? (
              <div className="ep-reg-success">✅ Registration Successful!</div>
            ) : (
              <form onSubmit={handleRegister} className="ep-reg-form">
                <input type="text" placeholder="Your Name" value={regForm.name} onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} required />
                <input type="email" placeholder="Your Email" value={regForm.email} onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} required />
                {regStatus && regStatus !== 'loading' && <span className="ep-reg-error">{regStatus}</span>}
                <button type="submit" disabled={regStatus === 'loading'}>
                  {regStatus === 'loading' ? 'Registering...' : 'Confirm Registration'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <ChatWidget />
    </div>
  );
}

export default EventsPage;
