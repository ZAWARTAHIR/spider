import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminPanel.css';

const API = 'http://localhost:5000';

function AdminPanel() {
  const { user, token, isAdmin, logout, authFetch } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [content, setContent] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeUserId, setActiveUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null);
  const [formData, setFormData] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const messagesEndRef = useRef(null);

  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };

  useEffect(() => { if (!isAdmin) navigate('/auth'); }, [isAdmin, navigate]);
  useEffect(() => { if (isAdmin) loadTabData(); }, [activeTab, isAdmin]);
  useEffect(() => { if (messagesEndRef.current) messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight; }, [messages]);
  useEffect(() => { if (success) { const t = setTimeout(() => setSuccess(''), 3000); return () => clearTimeout(t); } }, [success]);

  const loadTabData = async () => {
    setLoading(true); setError('');
    try {
      if (activeTab === 'dashboard') { const r = await fetch(`${API}/admin/stats`, { headers }); setStats(await r.json()); }
      if (activeTab === 'events') { const r = await fetch(`${API}/events`); setEvents(await r.json()); }
      if (activeTab === 'categories') { const r = await fetch(`${API}/admin/categories`, { headers }); setCategories(await r.json()); }
      if (activeTab === 'users') { const r = await fetch(`${API}/admin/users`, { headers }); const d = await r.json(); setUsers(d.users || []); }
      if (activeTab === 'registrations') { const r = await fetch(`${API}/admin/registrations`, { headers }); setRegistrations(await r.json()); }
      if (activeTab === 'content') { const r = await fetch(`${API}/admin/content`, { headers }); setContent(await r.json()); }
      if (activeTab === 'chat') { const r = await fetch(`${API}/admin/conversations`, { headers }); setConversations(await r.json()); }
    } catch { setError('Failed to load data'); }
    setLoading(false);
  };

  const loadMessages = async (userId) => {
    setActiveUserId(userId);
    const r = await fetch(`${API}/admin/messages/${userId}`, { headers });
    setMessages(await r.json());
  };

  // CRUD helpers
  const handleSave = async (endpoint, method, body, reload) => {
    setError('');
    try {
      const r = await fetch(`${API}${endpoint}`, { method, headers, body: JSON.stringify(body) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setModal(null); setSuccess('Saved successfully!'); if (reload) loadTabData();
    } catch (e) { setError(e.message); }
  };

  const handleDelete = async (endpoint) => {
    if (!confirm('Are you sure you want to delete this?')) return;
    try {
      const r = await fetch(`${API}${endpoint}`, { method: 'DELETE', headers });
      if (!r.ok) { const d = await r.json(); throw new Error(d.error); }
      setSuccess('Deleted!'); loadTabData();
    } catch (e) { setError(e.message); }
  };

  const toggleRole = async (id, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    await fetch(`${API}/admin/users/${id}/role`, { method: 'PUT', headers, body: JSON.stringify({ role: newRole }) });
    loadTabData();
  };

  const toggleStatus = async (id) => {
    await fetch(`${API}/admin/users/${id}/status`, { method: 'PUT', headers });
    loadTabData();
  };

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const fmtTime = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'events', label: 'Events', icon: '📅' },
    { id: 'categories', label: 'Categories', icon: '🏷️' },
    { id: 'registrations', label: 'Registrations', icon: '👥' },
    { id: 'content', label: 'Content', icon: '📝' },
    { id: 'chat', label: 'Chat', icon: '💬' },
    { id: 'users', label: 'Users', icon: '👤' },
  ];

  // ─── RENDER SECTIONS ──────────────────────────────────────

  const renderDashboard = () => {
    if (!stats) return <div className="ap-loading"><div className="ap-spinner" />Loading...</div>;
    const cards = [
      { label: 'Total Users', val: stats.totalUsers, icon: '👥', color: '#6366f1' },
      { label: 'Total Events', val: stats.totalEvents, icon: '📅', color: '#14b8a6' },
      { label: 'Registrations', val: stats.totalRegistrations, icon: '📋', color: '#f59e0b' },
      { label: 'Messages', val: stats.totalMessages, icon: '💬', color: '#ec4899' },
      { label: 'Content', val: stats.totalContent, icon: '📝', color: '#8b5cf6' },
    ];
    return (
      <div className="ap-dashboard">
        <div className="ap-stat-cards">{cards.map((c, i) => (
          <div key={i} className="ap-stat-card" style={{ borderColor: c.color + '33' }}>
            <span className="ap-stat-icon" style={{ background: c.color + '22', color: c.color }}>{c.icon}</span>
            <div className="ap-stat-num">{c.val}</div>
            <div className="ap-stat-label">{c.label}</div>
          </div>
        ))}</div>
        <div className="ap-dashboard-grid">
          <div className="ap-panel">
            <h3>Events by Category</h3>
            <div className="ap-chart-bars">{(stats.eventsByCategory || []).map((c, i) => (
              <div key={i} className="ap-bar-row">
                <span className="ap-bar-label">{c._id}</span>
                <div className="ap-bar-track"><div className="ap-bar-fill" style={{ width: `${Math.min((c.count / Math.max(...stats.eventsByCategory.map(x => x.count))) * 100, 100)}%` }} /></div>
                <span className="ap-bar-val">{c.count}</span>
              </div>
            ))}</div>
          </div>
          <div className="ap-panel">
            <h3>Recent Registrations</h3>
            <div className="ap-mini-list">{(stats.recentRegistrations || []).slice(0, 6).map((r, i) => (
              <div key={i} className="ap-mini-item">
                <div className="ap-mini-avatar">{r.userName?.charAt(0)?.toUpperCase() || '?'}</div>
                <div className="ap-mini-info">
                  <span className="ap-mini-name">{r.userName}</span>
                  <span className="ap-mini-sub">{r.eventTitle}</span>
                </div>
                <span className="ap-mini-time">{fmtDate(r.registeredAt)}</span>
              </div>
            ))}</div>
          </div>
          <div className="ap-panel">
            <h3>Recent Users</h3>
            <div className="ap-mini-list">{(stats.recentUsers || []).map((u, i) => (
              <div key={i} className="ap-mini-item">
                <div className="ap-mini-avatar">{u.name?.charAt(0)?.toUpperCase()}</div>
                <div className="ap-mini-info">
                  <span className="ap-mini-name">{u.name}</span>
                  <span className="ap-mini-sub">{u.email}</span>
                </div>
                <span className={`ap-role-badge ${u.role}`}>{u.role}</span>
              </div>
            ))}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderEvents = () => (
    <div className="ap-section">
      <div className="ap-section-header">
        <h2>Events Management</h2>
        <button className="ap-add-btn" onClick={() => { setFormData({ title: '', description: '', date: '', time: '', location: '', category: 'conference', capacity: 100, tags: '', status: 'upcoming' }); setModal('event'); }}>+ Add Event</button>
      </div>
      <div className="ap-table-wrap"><table className="ap-table">
        <thead><tr><th>Title</th><th>Date</th><th>Category</th><th>Location</th><th>Capacity</th><th>Registered</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{events.map(ev => (
          <tr key={ev._id}>
            <td className="ap-td-title">{ev.title}</td>
            <td>{fmtDate(ev.date)}</td>
            <td><span className={`ap-cat-badge ${ev.category}`}>{ev.category}</span></td>
            <td>{ev.location}</td>
            <td>{ev.capacity}</td>
            <td>{ev.registeredCount || 0}</td>
            <td><span className={`ap-status-badge ${ev.status}`}>{ev.status}</span></td>
            <td className="ap-td-actions">
              <button className="ap-edit-btn" onClick={() => { setFormData({ ...ev, tags: (ev.tags || []).join(', '), date: ev.date?.substring(0, 10) }); setModal('event-edit'); }}>✏️</button>
              <button className="ap-del-btn" onClick={() => handleDelete(`/admin/events/${ev._id}`)}>🗑️</button>
            </td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  );

  const renderCategories = () => (
    <div className="ap-section">
      <div className="ap-section-header">
        <h2>Categories</h2>
        <button className="ap-add-btn" onClick={() => { setFormData({ name: '', label: '', color: '#6366f1', icon: '📌' }); setModal('category'); }}>+ Add Category</button>
      </div>
      <div className="ap-cards-grid">{categories.map(cat => (
        <div key={cat._id} className="ap-cat-card" style={{ borderLeft: `4px solid ${cat.color}` }}>
          <div className="ap-cat-top">
            <span className="ap-cat-icon">{cat.icon}</span>
            <h3>{cat.label}</h3>
          </div>
          <span className="ap-cat-name">{cat.name}</span>
          <div className="ap-cat-actions">
            <button className="ap-edit-btn" onClick={() => { setFormData(cat); setModal('category-edit'); }}>Edit</button>
            <button className="ap-del-btn" onClick={() => handleDelete(`/admin/categories/${cat._id}`)}>Delete</button>
          </div>
        </div>
      ))}</div>
    </div>
  );

  const renderUsers = () => (
    <div className="ap-section">
      <div className="ap-section-header"><h2>Users</h2></div>
      <div className="ap-table-wrap"><table className="ap-table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Provider</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
        <tbody>{users.map(u => (
          <tr key={u._id}>
            <td className="ap-td-title">{u.name}</td>
            <td>{u.email}</td>
            <td><span className={`ap-role-badge ${u.role}`}>{u.role}</span></td>
            <td>{u.provider}</td>
            <td><span className={`ap-status-badge ${u.isActive ? 'active' : 'inactive'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
            <td>{fmtDate(u.createdAt)}</td>
            <td className="ap-td-actions">
              <button className="ap-edit-btn" title="Toggle Role" onClick={() => toggleRole(u._id, u.role)}>{u.role === 'admin' ? '👤' : '🛡️'}</button>
              <button className={`ap-edit-btn ${!u.isActive ? 'green' : 'red'}`} title="Toggle Status" onClick={() => toggleStatus(u._id)}>{u.isActive ? '🚫' : '✅'}</button>
            </td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  );

  const renderRegistrations = () => (
    <div className="ap-section">
      <div className="ap-section-header"><h2>All Registrations ({registrations.length})</h2></div>
      <div className="ap-table-wrap"><table className="ap-table">
        <thead><tr><th>User</th><th>Email</th><th>Event</th><th>Category</th><th>Registered</th></tr></thead>
        <tbody>{registrations.map((r, i) => (
          <tr key={i}>
            <td className="ap-td-title">{r.userName}</td>
            <td>{r.userEmail}</td>
            <td>{r.eventTitle}</td>
            <td><span className={`ap-cat-badge ${r.category}`}>{r.category}</span></td>
            <td>{fmtDate(r.registeredAt)}</td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  );

  const renderContent = () => (
    <div className="ap-section">
      <div className="ap-section-header">
        <h2>Content Management</h2>
        <button className="ap-add-btn" onClick={() => { setFormData({ type: 'blog', title: '', body: '', status: 'draft', tags: '' }); setModal('content'); }}>+ Add Content</button>
      </div>
      <div className="ap-table-wrap"><table className="ap-table">
        <thead><tr><th>Title</th><th>Type</th><th>Status</th><th>Author</th><th>Created</th><th>Actions</th></tr></thead>
        <tbody>{content.map(c => (
          <tr key={c._id}>
            <td className="ap-td-title">{c.title}</td>
            <td><span className={`ap-cat-badge ${c.type}`}>{c.type}</span></td>
            <td><span className={`ap-status-badge ${c.status}`}>{c.status}</span></td>
            <td>{c.author?.name || 'Unknown'}</td>
            <td>{fmtDate(c.createdAt)}</td>
            <td className="ap-td-actions">
              <button className="ap-edit-btn" onClick={() => { setFormData({ ...c, tags: (c.tags || []).join(', ') }); setModal('content-edit'); }}>✏️</button>
              <button className="ap-del-btn" onClick={() => handleDelete(`/admin/content/${c._id}`)}>🗑️</button>
            </td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  );

  const renderChat = () => {
    const activeConv = conversations.find(c => c._id === activeUserId);
    return (
      <div className="ap-chat-layout">
        <aside className="ap-chat-sidebar">
          <h3>Conversations <span className="ap-badge">{conversations.length}</span></h3>
          <div className="ap-conv-list">{conversations.map(conv => (
            <button key={conv._id} className={`ap-conv-item ${activeUserId === conv._id ? 'active' : ''}`} onClick={() => loadMessages(conv._id)}>
              <div className="ap-conv-avatar">{(conv.senderName || 'U').charAt(0).toUpperCase()}</div>
              <div className="ap-conv-info">
                <span className="ap-conv-name">{conv.senderName || 'Unknown'}</span>
                <span className="ap-conv-preview">{conv.lastMessage}</span>
              </div>
              {conv.unreadCount > 0 && <span className="ap-unread-badge">{conv.unreadCount}</span>}
            </button>
          ))}</div>
        </aside>
        <main className="ap-chat-main">
          {!activeUserId ? (
            <div className="ap-chat-empty"><span>💬</span><h3>Select a conversation</h3></div>
          ) : (
            <>
              <div className="ap-chat-header"><div className="ap-conv-avatar">{(activeConv?.senderName || 'U').charAt(0).toUpperCase()}</div><h3>{activeConv?.senderName || 'Unknown'}</h3></div>
              <div className="ap-messages" ref={messagesEndRef}>
                {messages.map(msg => (
                  <div key={msg._id} className={`ap-msg ${msg.sender === 'admin' ? 'sent' : 'received'}`}>
                    <div className="ap-msg-bubble"><p>{msg.message}</p><span className="ap-msg-time">{fmtTime(msg.timestamp)}</span></div>
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    );
  };

  // ─── MODAL ─────────────────────────────────────────────────
  const renderModal = () => {
    if (!modal) return null;
    const isEdit = modal.includes('edit');
    const type = modal.replace('-edit', '');

    const fields = {
      event: [
        { key: 'title', label: 'Title', type: 'text' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'date', label: 'Date', type: 'date' },
        { key: 'time', label: 'Time', type: 'text', placeholder: '9:00 AM - 5:00 PM' },
        { key: 'location', label: 'Location', type: 'text' },
        { key: 'category', label: 'Category', type: 'select', options: categories.length > 0 ? categories.map(c => c.name) : ['conference', 'hackathon', 'workshop', 'meetup'] },
        { key: 'capacity', label: 'Capacity', type: 'number' },
        { key: 'tags', label: 'Tags (comma separated)', type: 'text' },
        { key: 'status', label: 'Status', type: 'select', options: ['upcoming', 'ongoing', 'completed'] },
      ],
      category: [
        { key: 'name', label: 'Name (lowercase)', type: 'text' },
        { key: 'label', label: 'Display Label', type: 'text' },
        { key: 'color', label: 'Color', type: 'color' },
        { key: 'icon', label: 'Icon (emoji)', type: 'text' },
      ],
      content: [
        { key: 'type', label: 'Type', type: 'select', options: ['blog', 'announcement'] },
        { key: 'title', label: 'Title', type: 'text' },
        { key: 'body', label: 'Body', type: 'textarea' },
        { key: 'status', label: 'Status', type: 'select', options: ['draft', 'published'] },
        { key: 'tags', label: 'Tags (comma separated)', type: 'text' },
      ],
    };

    const onSubmit = (e) => {
      e.preventDefault();
      const data = { ...formData };
      if (data.tags && typeof data.tags === 'string') data.tags = data.tags.split(',').map(t => t.trim()).filter(Boolean);
      if (type === 'event') {
        const endpoint = isEdit ? `/admin/events/${data._id}` : '/admin/events';
        handleSave(endpoint, isEdit ? 'PUT' : 'POST', data, true);
      } else if (type === 'category') {
        const endpoint = isEdit ? `/admin/categories/${data._id}` : '/admin/categories';
        handleSave(endpoint, isEdit ? 'PUT' : 'POST', data, true);
      } else if (type === 'content') {
        const endpoint = isEdit ? `/admin/content/${data._id}` : '/admin/content';
        handleSave(endpoint, isEdit ? 'PUT' : 'POST', data, true);
      }
    };

    return (
      <div className="ap-modal-overlay" onClick={() => setModal(null)}>
        <div className="ap-modal" onClick={e => e.stopPropagation()}>
          <div className="ap-modal-header">
            <h2>{isEdit ? 'Edit' : 'Create'} {type.charAt(0).toUpperCase() + type.slice(1)}</h2>
            <button className="ap-modal-close" onClick={() => setModal(null)}>✕</button>
          </div>
          <form className="ap-modal-form" onSubmit={onSubmit}>
            {(fields[type] || []).map(f => (
              <div key={f.key} className="ap-form-field">
                <label>{f.label}</label>
                {f.type === 'textarea' ? (
                  <textarea value={formData[f.key] || ''} onChange={e => setFormData({ ...formData, [f.key]: e.target.value })} rows={4} required />
                ) : f.type === 'select' ? (
                  <select value={formData[f.key] || ''} onChange={e => setFormData({ ...formData, [f.key]: e.target.value })}>
                    {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                ) : (
                  <input type={f.type} value={formData[f.key] || ''} onChange={e => setFormData({ ...formData, [f.key]: e.target.value })} placeholder={f.placeholder || ''} required={f.key !== 'tags'} />
                )}
              </div>
            ))}
            {error && <div className="ap-form-error">{error}</div>}
            <button type="submit" className="ap-submit-btn">{isEdit ? 'Update' : 'Create'}</button>
          </form>
        </div>
      </div>
    );
  };

  const sectionMap = { dashboard: renderDashboard, events: renderEvents, categories: renderCategories, users: renderUsers, registrations: renderRegistrations, content: renderContent, chat: renderChat };

  return (
    <div className="ap-layout" id="admin-panel">
      <aside className="ap-sidebar">
        <div className="ap-sidebar-header">
          <span className="ap-logo-icon">✦</span>
          <div><h2>UCP CS Admin</h2><span className="ap-role">Administrator</span></div>
        </div>
        <nav className="ap-nav">
          {tabs.map(t => (
            <button key={t.id} className={`ap-nav-item ${activeTab === t.id ? 'active' : ''}`} onClick={() => setActiveTab(t.id)}>
              <span className="ap-nav-icon">{t.icon}</span>{t.label}
            </button>
          ))}
        </nav>
        <div className="ap-sidebar-footer">
          <div className="ap-user-info"><div className="ap-user-avatar">{user?.name?.charAt(0)?.toUpperCase() || 'A'}</div><div><span className="ap-user-name">{user?.name}</span><span className="ap-user-email">{user?.email}</span></div></div>
          <button className="ap-logout-btn" onClick={() => { logout(); navigate('/auth'); }}>Logout</button>
        </div>
      </aside>
      <main className="ap-main">
        <header className="ap-topbar">
          <h1>{tabs.find(t => t.id === activeTab)?.icon} {tabs.find(t => t.id === activeTab)?.label}</h1>
          <button className="ap-refresh-btn" onClick={loadTabData}>🔄 Refresh</button>
        </header>
        {success && <div className="ap-success-toast">{success}</div>}
        <div className="ap-content">{loading ? <div className="ap-loading"><div className="ap-spinner" />Loading...</div> : sectionMap[activeTab]?.()}</div>
      </main>
      {renderModal()}
    </div>
  );
}

export default AdminPanel;
