'use client';

import { useEffect, useState } from 'react';
import Reveal from '../../components/Reveal';

const DEFAULT_CONTACT = {
  eyebrow: 'Contact Us',
  heading: 'General Inquiries',
  subtitle: 'Reach out to our Mumbai office for general corporate inquiries.',
  officeEyebrow: 'Office Details',
  company: 'Spasht Capital Private Limited',
  officeDesc: 'For general corporate inquiries, please reach out to our Mumbai office using the contact details or the form.',
  phone: '+91 22-40053344',
  location: 'Mumbai, Maharashtra, India',
};

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState('');
  const [contact, setContact] = useState(DEFAULT_CONTACT);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.contactData) setContact((prev) => ({ ...prev, ...data.contactData }));
      })
      .catch(() => {});
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus(
      'Thank you for your message. Our team at Spasht Capital Private Limited will respond to your general inquiry shortly.'
    );
    e.target.reset();
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h1>{contact.heading}</h1>
          <p>{contact.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-wrapper">
            <Reveal className="contact-details">
              <span className="eyebrow">{contact.officeEyebrow}</span>
              <h2>{contact.company}</h2>
              <p>{contact.officeDesc}</p>
              <div className="contact-item">
                <div className="contact-label">Company</div>
                <div className="contact-value">{contact.company}</div>
              </div>
              <div className="contact-item">
                <div className="contact-label">Telephone</div>
                <div className="contact-value">
                  <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>{contact.phone}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-label">Location</div>
                <div className="contact-value">{contact.location}</div>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <form className="inquiry-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" placeholder="you@example.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" placeholder="+91" />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" name="subject" placeholder="General inquiry" required />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="4" placeholder="How can we assist you?" required />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  Send Message
                </button>
                {formStatus && (
                  <div className="form-status" style={{ display: 'block' }}>
                    {formStatus}
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
