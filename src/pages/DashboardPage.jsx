import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import ChatWidget from '../components/chat/ChatWidget';
import './DashboardPage.css';

const API = 'http://localhost:5000';

function DashboardPage() {
  const { user, token } = useAuth();
  const [events, setEvents] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('events');

  useEffect(() => {
    if (user?.email) {
      fetchUserEvents(user.email);
      fetchUserMessages();
    }
  }, [user]);

  const fetchUserEvents = async (userEmail) => {
    try {
      const res = await fetch(`${API}/events/user/${encodeURIComponent(userEmail)}`);
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error('Failed to fetch user events:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserMessages = async () => {
    try {
      const chatId = localStorage.getItem('nexus_chat_id');
      if (chatId) {
        const res = await fetch(`${API}/messages/${chatId}`);
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    }
  };

  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.date) >= now);
  const completed = events.filter((e) => new Date(e.date) < now || e.status === 'completed');
  const adminMessages = messages.filter((m) => m.sender === 'admin');

  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <div className="dashboard-page">
      <Navbar />

      <div className="dash-content">
        <header className="dash-header">
          <div>
            <h1>Welcome, {user?.name?.split(' ')[0]} 👋</h1>
            <p className="dash-email">{user?.email}</p>
          </div>
          <div className="dash-header-right">
            <span className={`dash-role-badge ${user?.role}`}>{user?.role}</span>
          </div>
        </header>

        {/* Stats */}
        <div className="dash-stats">
          <div className="dash-stat-card">
            <span className="dash-stat-icon">📋</span>
            <div className="dash-stat-num">{events.length}</div>
            <div className="dash-stat-label">Total Registered</div>
          </div>
          <div className="dash-stat-card">
            <span className="dash-stat-icon">🚀</span>
            <div className="dash-stat-num">{upcoming.length}</div>
            <div className="dash-stat-label">Upcoming</div>
          </div>
          <div className="dash-stat-card">
            <span className="dash-stat-icon">✅</span>
            <div className="dash-stat-num">{completed.length}</div>
            <div className="dash-stat-label">Completed</div>
          </div>
          <div className="dash-stat-card">
            <span className="dash-stat-icon">💬</span>
            <div className="dash-stat-num">{adminMessages.length}</div>
            <div className="dash-stat-label">Messages from Admin</div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="dash-tabs">
          <button
            className={`dash-tab ${activeSection === 'events' ? 'active' : ''}`}
            onClick={() => setActiveSection('events')}
          >
            📅 My Events
          </button>
          <button
            className={`dash-tab ${activeSection === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveSection('messages')}
          >
            💬 My Messages
            {adminMessages.length > 0 && (
              <span className="dash-tab-badge">{adminMessages.length}</span>
            )}
          </button>
        </div>

        {/* Events Section */}
        {activeSection === 'events' && (
          <section className="dash-events-section">
            <div className="dash-section-header">
              <h2>Your Registered Events</h2>
              <Link to="/events" className="dash-browse-link">Browse More →</Link>
            </div>

            {loading ? (
              <div className="dash-loading"><div className="ep-spinner" /><span>Loading...</span></div>
            ) : events.length === 0 ? (
              <div className="dash-empty">
                <span>📭</span>
                <p>You haven't registered for any events yet.</p>
                <Link to="/events" className="dash-empty-btn">Explore Events</Link>
              </div>
            ) : (
              <div className="dash-events-list">
                {events.map((ev) => {
                  const isPast = new Date(ev.date) < now;
                  return (
                    <div key={ev._id} className={`dash-event-row ${isPast ? 'past' : ''}`}>
                      <div className="dash-event-date-box">
                        <span className="dash-event-month">{new Date(ev.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                        <span className="dash-event-day">{new Date(ev.date).getDate()}</span>
                      </div>
                      <div className="dash-event-info">
                        <h3>{ev.title}</h3>
                        <div className="dash-event-meta">
                          <span>⏰ {ev.time}</span>
                          <span>📍 {ev.location}</span>
                        </div>
                      </div>
                      <div className="dash-event-right">
                        <span className={`ep-cat-badge ${ev.category}`}>{ev.category}</span>
                        <span className={`dash-event-status ${isPast ? 'completed' : 'upcoming'}`}>
                          {isPast ? 'Completed' : 'Upcoming'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Messages Section */}
        {activeSection === 'messages' && (
          <section className="dash-messages-section">
            <div className="dash-section-header">
              <h2>Chat Messages</h2>
            </div>

            {messages.length === 0 ? (
              <div className="dash-empty">
                <span>💬</span>
                <p>No messages yet. Use the chat widget to start a conversation!</p>
              </div>
            ) : (
              <div className="dash-messages-list">
                {messages.map((msg) => (
                  <div key={msg._id} className={`dash-msg ${msg.sender === 'admin' ? 'from-admin' : 'from-user'}`}>
                    <div className="dash-msg-header">
                      <span className="dash-msg-sender">
                        {msg.sender === 'admin' ? '🛡️ Admin' : '👤 You'}
                      </span>
                      <span className="dash-msg-time">
                        {new Date(msg.timestamp).toLocaleString([], {
                          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="dash-msg-text">{msg.message}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <ChatWidget />
    </div>
  );
}

export default DashboardPage;
