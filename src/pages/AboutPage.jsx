import Navbar from '../components/common/Navbar';
import ChatWidget from '../components/chat/ChatWidget';
import { Link } from 'react-router-dom';
import './AboutPage.css';

function AboutPage() {
  const milestones = [
    { year: '2018', title: 'Founded', desc: 'UCP CS Society was established by a group of passionate CS students.' },
    { year: '2019', title: 'First Hackathon', desc: 'Organized our first 24-hour hackathon with 80+ participants.' },
    { year: '2020', title: 'Went Digital', desc: 'Pivoted to online events and workshops during the pandemic.' },
    { year: '2022', title: '1000 Members', desc: 'Reached 1,000 active members from across UCP departments.' },
    { year: '2024', title: 'National Recognition', desc: 'Won "Best University Tech Society" at Pakistan Tech Awards.' },
    { year: '2026', title: 'Global Partners', desc: 'Partnered with Google, Microsoft, and leading Pakistani tech startups.' },
  ];

  const values = [
    { icon: '🎯', title: 'Our Mission', desc: 'To empower UCP Computer Science students with the skills, knowledge, and connections needed to thrive in the rapidly evolving tech industry.' },
    { icon: '👁️', title: 'Our Vision', desc: 'To be the most impactful student-led tech community in Pakistan, producing innovative leaders who drive technological advancement.' },
    { icon: '💎', title: 'Our Values', desc: 'Innovation, collaboration, inclusivity, and excellence. We believe every student has the potential to make a difference in the tech world.' },
  ];

  return (
    <div className="about-page">
      <Navbar />

      {/* Hero */}
      <section className="ap-hero">
        <div className="ap-hero-bg" />
        <div className="ap-hero-content">
          <span className="ap-hero-tag">About Us</span>
          <h1>Building the Future of <span>Tech in Pakistan</span></h1>
          <p>UCP CS Society is a student-led organization at the University of Central Punjab, Lahore. We bring together Computer Science enthusiasts to learn, build, and innovate.</p>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="ap-values">
        <div className="ap-values-grid">
          {values.map((v, i) => (
            <div key={i} className="ap-value-card">
              <span className="ap-value-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="ap-stats-section">
        <div className="ap-stats-grid">
          <div className="ap-stat"><span className="ap-stat-num">2000+</span><span className="ap-stat-label">Active Members</span></div>
          <div className="ap-stat"><span className="ap-stat-num">150+</span><span className="ap-stat-label">Events Hosted</span></div>
          <div className="ap-stat"><span className="ap-stat-num">50+</span><span className="ap-stat-label">Industry Partners</span></div>
          <div className="ap-stat"><span className="ap-stat-num">30+</span><span className="ap-stat-label">Awards Won</span></div>
        </div>
      </section>

      {/* Timeline */}
      <section className="ap-timeline">
        <div className="ap-timeline-header">
          <span className="ap-section-tag">Our Journey</span>
          <h2>Milestones</h2>
        </div>
        <div className="ap-timeline-grid">
          {milestones.map((m, i) => (
            <div key={i} className="ap-milestone">
              <div className="ap-milestone-year">{m.year}</div>
              <div className="ap-milestone-line" />
              <div className="ap-milestone-content">
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="ap-cta">
        <h2>Want to be part of something <span>amazing</span>?</h2>
        <p>Join UCP CS Society today and start your journey.</p>
        <Link to="/auth" className="btn-primary">Join Now</Link>
      </section>

      <ChatWidget />
    </div>
  );
}

export default AboutPage;
