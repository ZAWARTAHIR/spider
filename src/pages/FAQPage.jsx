import { useState } from 'react';
import Navbar from '../components/common/Navbar';
import ChatWidget from '../components/chat/ChatWidget';
import { Link } from 'react-router-dom';
import './FAQPage.css';

function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    { q: 'What is UCP CS Society?', a: 'UCP CS Society is the official Computer Science Society of the University of Central Punjab, Lahore. We are a student-led organization that organizes events, workshops, hackathons, and networking opportunities for CS students.' },
    { q: 'Who can join UCP CS Society?', a: 'Any student currently enrolled at UCP can join! While we focus on Computer Science, students from all departments are welcome if they have an interest in technology.' },
    { q: 'How do I become a member?', a: 'Simply create an account on our website by clicking "Sign In" and registering with your email. You can also visit our office in the CS department building for in-person registration.' },
    { q: 'Are the events free?', a: 'Most of our events are free for UCP students. Some premium workshops or multi-day events may have a nominal registration fee to cover costs.' },
    { q: 'How can I volunteer or become a team member?', a: 'We recruit new team members at the start of every semester. Follow us on social media and keep an eye on announcements. You can also reach out through our Contact page.' },
    { q: 'Do you offer certifications for workshops?', a: 'Yes! Participants who complete our official workshops receive digital certificates that can be added to their LinkedIn profiles and resumes.' },
    { q: 'Can companies partner with UCP CS Society?', a: 'Absolutely! We welcome sponsorships, collaborations, and speaking opportunities. Please reach out through our Contact page or email us at cs.society@ucp.edu.pk.' },
    { q: 'How often do you organize events?', a: 'We typically organize 2-3 events per month, ranging from small meetups and study sessions to large-scale hackathons and conferences.' },
    { q: 'Is there a membership fee?', a: 'No, membership is completely free. We believe in making tech education and community accessible to everyone.' },
    { q: 'How can I stay updated?', a: 'Follow us on Instagram, LinkedIn, and Facebook. You can also subscribe to our newsletter on the homepage, or check the Events page regularly.' },
  ];

  return (
    <div className="faq-page">
      <Navbar />

      <section className="fq-hero">
        <div className="fq-hero-bg" />
        <div className="fq-hero-content">
          <span className="fq-tag">Help Center</span>
          <h1>Frequently Asked <span>Questions</span></h1>
          <p>Find answers to common questions about UCP CS Society, membership, events, and more.</p>
        </div>
      </section>

      <section className="fq-content">
        <div className="fq-list">
          {faqs.map((faq, i) => (
            <div key={i} className={`fq-item ${openIndex === i ? 'open' : ''}`}>
              <button className="fq-question" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
                <span>{faq.q}</span>
                <svg className="fq-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div className="fq-answer">
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="fq-cta">
        <div className="fq-cta-card">
          <span className="fq-cta-icon">💬</span>
          <h2>Still have questions?</h2>
          <p>Can't find what you're looking for? We're here to help!</p>
          <div className="fq-cta-actions">
            <Link to="/contact" className="btn-primary">Contact Us</Link>
            <Link to="/auth" className="btn-outline">Join the Community</Link>
          </div>
        </div>
      </section>

      <ChatWidget />
    </div>
  );
}

export default FAQPage;
