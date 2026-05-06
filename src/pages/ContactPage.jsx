import { useState } from 'react';
import Navbar from '../components/common/Navbar';
import ChatWidget from '../components/chat/ChatWidget';
import './ContactPage.css';

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, send to backend
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <Navbar />

      <section className="cp-hero">
        <div className="cp-hero-bg" />
        <div className="cp-hero-content">
          <span className="cp-tag">Get In Touch</span>
          <h1>Contact <span>Us</span></h1>
          <p>Have a question, suggestion, or want to collaborate? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="cp-content">
        <div className="cp-grid">
          {/* Contact Info */}
          <div className="cp-info">
            <div className="cp-info-card">
              <span className="cp-info-icon">📍</span>
              <h3>Visit Us</h3>
              <p>University of Central Punjab<br />Khayaban-e-Jinnah Road, Johar Town<br />Lahore, Pakistan</p>
            </div>
            <div className="cp-info-card">
              <span className="cp-info-icon">📧</span>
              <h3>Email Us</h3>
              <p>cs.society@ucp.edu.pk<br />General inquiries & collaborations</p>
            </div>
            <div className="cp-info-card">
              <span className="cp-info-icon">📞</span>
              <h3>Call Us</h3>
              <p>+92 42 111 002 786<br />Mon - Fri, 9:00 AM - 5:00 PM</p>
            </div>
            <div className="cp-info-card">
              <span className="cp-info-icon">💬</span>
              <h3>Social Media</h3>
              <div className="cp-social-links">
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
                <a href="#">Facebook</a>
                <a href="#">GitHub</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="cp-form-wrap">
            <h2>Send us a message</h2>
            {submitted && (
              <div className="cp-success">✅ Message sent successfully! We'll get back to you soon.</div>
            )}
            <form className="cp-form" onSubmit={handleSubmit}>
              <div className="cp-form-row">
                <div className="cp-field">
                  <label>Your Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Muhammad Ali" required />
                </div>
                <div className="cp-field">
                  <label>Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="ali@ucp.edu.pk" required />
                </div>
              </div>
              <div className="cp-field">
                <label>Subject</label>
                <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Regarding event collaboration..." required />
              </div>
              <div className="cp-field">
                <label>Message</label>
                <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us more about your query..." required />
              </div>
              <button type="submit" className="btn-primary cp-submit">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      <ChatWidget />
    </div>
  );
}

export default ContactPage;
