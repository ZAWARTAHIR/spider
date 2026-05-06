import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/events', label: 'Events' },
    { path: '/calendar', label: 'Calendar' },
    { path: '/contact', label: 'Contact' },
    { path: '/faq', label: 'FAQ' },
    { path: '/dashboard', label: 'Dashboard' },
  ];

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-nav">
        <Link to="/" className="nav-logo">
          <img src="/cslogo.png" alt="UCP CS" className="nav-logo-img" />
          UCP CS
        </Link>

        {/* Desktop Nav */}
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.path}>
              <Link to={link.path} className={location.pathname === link.path ? 'active' : ''}>
                {link.label}
              </Link>
            </li>
          ))}
          {isAdmin && (
            <li>
              <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>Admin</Link>
            </li>
          )}
        </ul>

        <div className="nav-right">
          {isAuthenticated ? (
            <div className="nav-user-area" ref={dropdownRef}>
              <button className="nav-user-btn" onClick={() => setDropdownOpen(!dropdownOpen)} id="nav-user-btn">
                <div className="nav-avatar">
                  {user?.avatar ? <img src={user.avatar} alt={user.name} /> : user?.name?.charAt(0)?.toUpperCase() || '?'}
                </div>
                <span className="nav-user-name">{user?.name?.split(' ')[0]}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'transform 0.2s', transform: dropdownOpen ? 'rotate(180deg)' : '' }}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {dropdownOpen && (
                <div className="nav-dropdown">
                  <div className="nav-dropdown-header">
                    <span className="nav-dd-name">{user?.name}</span>
                    <span className="nav-dd-email">{user?.email}</span>
                    {isAdmin && <span className="nav-dd-role">Admin</span>}
                  </div>
                  <Link to="/dashboard" className="nav-dd-item" onClick={() => setDropdownOpen(false)}>📊 Dashboard</Link>
                  {isAdmin && <Link to="/admin" className="nav-dd-item" onClick={() => setDropdownOpen(false)}>🛡️ Admin Panel</Link>}
                  <button className="nav-dd-item nav-dd-logout" onClick={handleLogout}>🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" className="nav-cta" id="nav-join-btn">Sign In</Link>
          )}

          {/* Hamburger */}
          <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" id="hamburger-btn">
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`} onClick={closeMenu} />
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <span className="mobile-menu-logo">
            <img src="/cslogo.png" alt="UCP CS" className="nav-logo-img" />
            UCP CS
          </span>
          <button className="mobile-menu-close" onClick={closeMenu} aria-label="Close menu">✕</button>
        </div>
        <div className="mobile-menu-links">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`mobile-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" className={`mobile-link ${location.pathname === '/admin' ? 'active' : ''}`} onClick={closeMenu}>Admin</Link>
          )}
        </div>
        <div className="mobile-menu-footer">
          {isAuthenticated ? (
            <>
              <div className="mobile-user-info">
                <div className="nav-avatar">{user?.name?.charAt(0)?.toUpperCase() || '?'}</div>
                <div>
                  <span className="mobile-user-name">{user?.name}</span>
                  <span className="mobile-user-email">{user?.email}</span>
                </div>
              </div>
              <button className="mobile-logout-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <Link to="/auth" className="mobile-signin-btn" onClick={closeMenu}>Sign In</Link>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;
