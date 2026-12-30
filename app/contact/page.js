'use client';

import { useState } from 'react';
import Reveal from '../../components/Reveal';

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState('');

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
          <span className="eyebrow">Contact Us</span>
          <h1>General Inquiries</h1>
          <p>Reach out to our Mumbai office for general corporate inquiries.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-wrapper">
            <Reveal className="contact-details">
              <span className="eyebrow">Office Details</span>
              <h2>Spasht Capital Private Limited</h2>
              <p>
                For general corporate inquiries, please reach out to our Mumbai office using the contact details or the form.
              </p>
              <div className="contact-item">
                <div className="contact-label">Company</div>
                <div className="contact-value">Spasht Capital Private Limited</div>
              </div>
              <div className="contact-item">
                <div className="contact-label">Telephone</div>
                <div className="contact-value">
                  <a href="tel:+912240053344">+91 22-40053344</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-label">Location</div>
                <div className="contact-value">Mumbai, Maharashtra, India</div>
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
