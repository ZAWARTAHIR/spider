import { useState, useEffect, useRef } from 'react'
import heroBg from './assets/hero-bg.png'
import eventPhoto from './assets/event-photo.png'
import blogCover from './assets/blog-cover.png'
import ChatWidget from './components/chat/ChatWidget'
import Navbar from './components/common/Navbar'
import { Link } from 'react-router-dom'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const revealRefs = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY
      setScrolled(sy > 50)

      revealRefs.current.forEach(el => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.85) el.classList.add('visible')
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const addRevealRef = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el)
  }

  const events = [
    { date: 'Jun 15', title: 'Tech Innovation Summit 2026', desc: 'A full-day summit bringing together CS students, faculty, and industry leaders to discuss the future of technology.', tag: 'Conference', img: eventPhoto },
    { date: 'Jul 08', title: 'Hackathon: Code for Change', desc: '48-hour hackathon where teams compete to build solutions for real-world problems. Prizes worth PKR 500K.', tag: 'Hackathon', img: eventPhoto },
    { date: 'Aug 20', title: 'AI & ML Workshop', desc: 'An interactive workshop on applying machine learning and AI to solve complex challenges. Hands-on with Python & TensorFlow.', tag: 'Workshop', img: eventPhoto },
  ]

  const blogs = [
    { title: 'The Rise of AI in Pakistan', author: 'Dr. Ahmed Khan', date: 'May 2, 2026', readTime: '5 min read', excerpt: 'How artificial intelligence is reshaping Pakistan\'s tech landscape and what CS students need to know.', img: blogCover },
    { title: 'Why Every CS Student Should Join a Society', author: 'Sarah Malik', date: 'Apr 28, 2026', readTime: '4 min read', excerpt: 'From networking to skill development — discover the transformative benefits of being part of UCP CS Society.', img: blogCover },
    { title: 'Lessons from Our Annual Hackathon', author: 'Ali Hassan', date: 'Apr 15, 2026', readTime: '6 min read', excerpt: 'Key takeaways and inspiring stories from this year\'s hackathon that brought together 200+ developers.', img: blogCover },
  ]

  const team = [
    { name: 'Muhammad Ali', role: 'President', emoji: '👤' },
    { name: 'Fatima Zahra', role: 'VP Technology', emoji: '👤' },
    { name: 'Ahmed Raza', role: 'VP Events', emoji: '👤' },
    { name: 'Ayesha Khan', role: 'VP Marketing', emoji: '👤' },
  ]

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="hero-section" id="hero">
        <div className="hero-bg" />
        <div className="hero-particles" />
        <div className="hero-content">
          <div className="hero-text">
            <span className="hero-badge">✦ Welcome to UCP CS Society</span>
            <h1 className="hero-title">
              <span className="line1">Where Code</span>
              <span className="line2">Meets Community</span>
              <span className="line3">University of Central Punjab — CS Department</span>
            </h1>
            <p className="hero-desc">
              We are the official Computer Science Society of UCP. From hackathons 
              to workshops, coding competitions to tech talks — we build the future 
              of Pakistan's tech community, one line of code at a time.
            </p>
            <div className="hero-actions">
              <Link to="/auth" className="btn-primary" id="hero-join-btn">Become a Member</Link>
              <Link to="/events" className="btn-outline" id="hero-explore-btn">Explore Events</Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">2K+</span>
                <span className="stat-label">Members</span>
              </div>
              <div className="stat">
                <span className="stat-number">150+</span>
                <span className="stat-label">Events</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Partners</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-glow" />
            <img src={heroBg} alt="UCP CS Society" />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <div className="section-header reveal" ref={addRevealRef}>
          <div className="section-tag">Who We Are</div>
          <h2 className="section-title">Empowering Future Tech Leaders</h2>
          <p className="section-subtitle">UCP CS Society is a student-led organization dedicated to fostering innovation, technical excellence, and collaboration among Computer Science students</p>
        </div>
        <div className="about-grid">
          {[
            { icon: '💻', title: 'Coding Culture', desc: 'We provide resources, mentorship, and platforms for CS students to sharpen their programming skills through competitive coding and projects.' },
            { icon: '🤝', title: 'Strong Network', desc: 'Connect with fellow CS students, industry professionals, and alumni who share your passion for technology and innovation.' },
            { icon: '🎓', title: 'Skill Development', desc: 'Workshops, bootcamps, and hands-on sessions covering web dev, mobile apps, AI, cybersecurity, and more.' },
            { icon: '🏆', title: 'Competitions', desc: 'Participate in hackathons, coding competitions, and tech challenges with exciting prizes and industry recognition.' },
            { icon: '🌍', title: 'Industry Connect', desc: 'We bridge the gap between academia and industry. Our events feature top tech companies and startup founders from Pakistan.' },
            { icon: '💡', title: 'Innovation Lab', desc: 'A judgment-free space where every idea is welcome. Build projects, experiment with new tech, and grow without boundaries.' },
          ].map((f, i) => (
            <div className="about-card reveal" key={i} ref={addRevealRef} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="about-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section className="events-section" id="events">
        <div className="section-header reveal" ref={addRevealRef}>
          <div className="section-tag">Upcoming Events</div>
          <h2 className="section-title">Don't Miss Out</h2>
          <p className="section-subtitle">Join us at our upcoming events and be part of something extraordinary</p>
        </div>
        <div className="events-grid">
          {events.map((e, i) => (
            <div className="event-card reveal" key={i} ref={addRevealRef} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="event-image">
                <img src={e.img} alt={e.title} />
                <span className="event-tag">{e.tag}</span>
              </div>
              <div className="event-body">
                <span className="event-date">{e.date}, 2026</span>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
                <Link to="/events" className="event-btn">Register Now →</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="blog-section" id="blog">
        <div className="section-header reveal" ref={addRevealRef}>
          <div className="section-tag">Latest Posts</div>
          <h2 className="section-title">From Our Blog</h2>
          <p className="section-subtitle">Insights, stories, and ideas from UCP's tech community</p>
        </div>
        <div className="blog-grid">
          {blogs.map((b, i) => (
            <div className="blog-card reveal" key={i} ref={addRevealRef} style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="blog-image">
                <img src={b.img} alt={b.title} />
              </div>
              <div className="blog-body">
                <div className="blog-meta">
                  <span>{b.author}</span>
                  <span>·</span>
                  <span>{b.readTime}</span>
                </div>
                <h3>{b.title}</h3>
                <p>{b.excerpt}</p>
                <span className="blog-date">{b.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="team-section" id="team">
        <div className="section-header reveal" ref={addRevealRef}>
          <div className="section-tag">Our Team</div>
          <h2 className="section-title">Meet the Leaders</h2>
          <p className="section-subtitle">The passionate people behind UCP CS Society</p>
        </div>
        <div className="team-grid">
          {team.map((t, i) => (
            <div className="team-card reveal" key={i} ref={addRevealRef} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="team-avatar">{t.emoji}</div>
              <h3>{t.name}</h3>
              <span className="team-role">{t.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / Newsletter */}
      <section className="cta-section" id="cta">
        <div className="reveal" ref={addRevealRef}>
          <h2>Ready to <span style={{ color: 'var(--accent-light)' }}>Join the Movement</span>?</h2>
          <p>Be part of UCP's most active tech community. Subscribe to our newsletter and never miss an update.</p>
          <div className="cta-form">
            <input type="email" className="cta-input" placeholder="Enter your email" id="cta-email" />
            <button className="btn-primary" id="cta-subscribe-btn">Subscribe</button>
          </div>
          <span className="cta-note">Join 2,000+ members who receive our weekly updates</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-icon">✦</span>
              <span className="footer-logo-text">UCP CS</span>
            </div>
            <p className="footer-tagline">
              The official Computer Science Society of University of Central Punjab. 
              Building the next generation of tech leaders.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram" className="footer-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="footer-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" aria-label="GitHub" className="footer-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="footer-social-link">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-links-group">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/events">Events</Link>
            <Link to="/calendar">Calendar</Link>
            <Link to="/dashboard">Dashboard</Link>
          </div>

          <div className="footer-links-group">
            <h4>Resources</h4>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact Us</Link>
            <a href="#">Blog</a>
            <a href="#">Code of Conduct</a>
            <a href="#">Privacy Policy</a>
          </div>

          <div className="footer-links-group">
            <h4>Contact</h4>
            <p className="footer-contact-item">📍 University of Central Punjab, Lahore</p>
            <p className="footer-contact-item">📧 cs.society@ucp.edu.pk</p>
            <p className="footer-contact-item">📞 +92 42 111 002 786</p>
            <p className="footer-contact-item">🕐 Mon - Fri, 9:00 AM - 5:00 PM</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 UCP CS Society. University of Central Punjab — All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </footer>

      {/* Chat Widget */}
      <ChatWidget />
    </>
  )
}

export default App
