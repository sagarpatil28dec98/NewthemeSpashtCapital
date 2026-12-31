'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Reveal from '../components/Reveal';

const SLIDES = [
  {
    eyebrow: 'Spasht Capital Private Limited',
    title: 'Clarity in every decision.',
    desc: 'Spasht means clear. Spasht Capital is a Mumbai-based investment management firm building long-term, research-led portfolios for sophisticated investors.',
    primaryLabel: 'About the Firm',
    primaryHref: '/about',
    secondaryLabel: 'General Inquiries',
    secondaryHref: '#contact',
  },
  {
    eyebrow: 'Our Philosophy',
    title: 'Research before conviction.',
    desc: 'Every position begins with groundwork on the business, its industry and the people running it.',
    primaryLabel: 'How We Work',
    primaryHref: '#why-choose-us',
    secondaryLabel: 'Read Insights',
    secondaryHref: '/blog',
  },
  {
    eyebrow: 'Risk & Alignment',
    title: 'Discipline on risk.',
    desc: 'We decide in advance what we can lose before we think about what we can make.',
    primaryLabel: 'Our Capabilities',
    primaryHref: '#services',
    secondaryLabel: 'Get in Touch',
    secondaryHref: '#contact',
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [formStatus, setFormStatus] = useState('');
  const [principles, setPrinciples] = useState([
    { id: 1, num: '01', title: 'Research before conviction.', desc: 'Every position begins with groundwork on the business, its industry and the people running it.' },
    { id: 2, num: '02', title: 'Clarity over complexity.', desc: 'Investors should know what they own, why they own it, and what it costs them.' },
    { id: 3, num: '03', title: 'Discipline on risk.', desc: 'We decide in advance what we can lose before we think about what we can make.' },
    { id: 4, num: '04', title: 'Alignment.', desc: "Our own capital will sit alongside our investors' capital." },
  ]);

  const [services, setServices] = useState([
    {
      id: 1,
      title: 'Fundamental Business Research',
      desc: 'In-depth primary and secondary research evaluating business models, competitive positioning, industry structure, and management governance.',
      imageUrl: '/images/office-library.jpg',
    },
    {
      id: 2,
      title: 'Long-Term Portfolio Construction',
      desc: 'Thoughtful capital allocation focused on building concentrated, high-conviction portfolios designed for multi-year compounding.',
      imageUrl: '/images/office-mumbai.jpg',
    },
    {
      id: 3,
      title: 'Risk Management & Governance',
      desc: 'Structured downside assessment, continuous position monitoring, and transparent communication with stakeholders.',
      imageUrl: '/images/office-boardroom.jpg',
    },
  ]);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data?.principles) && data.principles.length > 0) {
          setPrinciples(data.principles);
        }
        if (Array.isArray(data?.servicesData) && data.servicesData.length > 0) {
          setServices(data.servicesData);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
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
      {/* Banner / Slider */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-slider">
            {SLIDES.map((slide, idx) => (
              <div key={slide.title} className={`hero-slide ${idx === activeSlide ? 'active' : ''}`}>
                <span className="eyebrow">{slide.eyebrow}</span>
                <h1>{slide.title}</h1>
                <p>{slide.desc}</p>
                <div className="hero-actions">
                  <Link href={slide.primaryHref} className="btn-primary">
                    {slide.primaryLabel}
                  </Link>
                  <Link href={slide.secondaryHref} className="btn-outline">
                    {slide.secondaryLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="slider-dots" aria-label="Banner Slides">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                className={`slider-dot ${idx === activeSlide ? 'active' : ''}`}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Us (Short Version) */}
      <section className="section section-alt" id="about">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">About Us</span>
              <h2>Built on clarity, research, and long-term conviction.</h2>
              <p>
                Spasht means clear. Spasht Capital is a Mumbai-based investment management firm building long-term, research-led portfolios for sophisticated investors.
              </p>
            </div>
            <Link href="/about" className="btn-primary">
              Read Full Profile
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us ("How we work") */}
      <section className="section" id="why-choose-us">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Why Choose Us</span>
              <h2>How we work</h2>
              <p>Our investment management approach is anchored by four foundational principles.</p>
            </div>
          </Reveal>
          <div className="grid-4">
            {principles.map((p, i) => (
              <div key={p.id || i} className="card">
                <div className="card-number">{p.num}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="section section-dark">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Purpose &amp; Direction</span>
              <h2>Mission and Vision</h2>
            </div>
          </Reveal>
          <div className="grid-2">
            <Reveal delay={0}>
              <div className="mv-card">
                <h3>Mission</h3>
                <p>To grow our investors’ wealth over the long term through rigorous research and honest communication.</p>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className="mv-card">
                <h3>Vision</h3>
                <p>To be the most trusted name in Indian investment management for clarity and integrity.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Features and Services */}
      <section className="section section-alt" id="services">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Features &amp; Services</span>
              <h2>Investment Management Capabilities</h2>
              <p>Spasht Capital Private Limited focuses on disciplined, research-driven investment management.</p>
            </div>
          </Reveal>
          <div className="grid-3">
            {services.map((s, i) => (
              <Link
                key={s.id || i}
                href={`/services/${s.id || i + 1}`}
                className="card"
                style={{ padding: 0, overflow: 'hidden', display: 'block' }}
              >
                {s.imageUrl && (
                  <img
                    src={s.imageUrl}
                    alt={s.title}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', display: 'block' }}
                  />
                )}
                <div style={{ padding: '2rem' }}>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <span style={{ display: 'inline-block', marginTop: '0.75rem', color: 'var(--gold-500)', fontWeight: 600, fontSize: '0.9rem' }}>
                    Read More &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members (Founders only) */}
      <section className="section" id="team">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Leadership</span>
              <h2>Founding Team</h2>
              <p>Spasht Capital Private Limited is led by its founding directors.</p>
            </div>
          </Reveal>
          <div className="grid-2">
            <Reveal delay={0}>
              <Link href="/team/1" className="team-card" style={{ display: 'flex' }}>
                <div className="team-photo-wrap">
                  <img
                    src="/images/siddhant-karnawat.jpg"
                    alt="Siddhant Karnawat — Founder and Director"
                    className="team-photo"
                  />
                </div>
                <div className="team-info">
                  <div className="team-role">Founder and Director</div>
                  <h3>Siddhant Karnawat</h3>
                  <p>
                    Founder and Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.
                  </p>
                  <span style={{ display: 'inline-block', marginTop: '0.75rem', color: 'var(--gold-500)', fontWeight: 600, fontSize: '0.9rem' }}>
                    View Profile &rarr;
                  </span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={70}>
              <Link href="/team/2" className="team-card" style={{ display: 'flex' }}>
                <div className="team-photo-wrap">
                  <img
                    src="/images/vedant-karnawat.jpg"
                    alt="Vedant Pankaj Karnawat — Director"
                    className="team-photo"
                  />
                </div>
                <div className="team-info">
                  <div className="team-role">Director</div>
                  <h3>Vedant Pankaj Karnawat</h3>
                  <p>
                    Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.
                  </p>
                  <span style={{ display: 'inline-block', marginTop: '0.75rem', color: 'var(--gold-500)', fontWeight: 600, fontSize: '0.9rem' }}>
                    View Profile &rarr;
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section section-alt" id="gallery">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Workspace</span>
              <h2>Office &amp; Environment</h2>
              <p>A glimpse into our Mumbai office and collaborative research environment.</p>
            </div>
          </Reveal>
          <div className="gallery-grid">
            <Reveal delay={0}>
              <Link href="/gallery/1" className="gallery-item" style={{ display: 'block' }}>
                <img src="/images/office-mumbai.jpg" alt="Spasht Capital Mumbai Office" />
                <div className="gallery-overlay">
                  <div className="gallery-caption">Mumbai Office</div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gold-400)', display: 'block', marginTop: '0.2rem' }}>View Details &rarr;</span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={70}>
              <Link href="/gallery/2" className="gallery-item" style={{ display: 'block' }}>
                <img src="/images/office-library.jpg" alt="Research Library" />
                <div className="gallery-overlay">
                  <div className="gallery-caption">Research Library</div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gold-400)', display: 'block', marginTop: '0.2rem' }}>View Details &rarr;</span>
                </div>
              </Link>
            </Reveal>
            <Reveal delay={140}>
              <Link href="/gallery/3" className="gallery-item" style={{ display: 'block' }}>
                <img src="/images/office-boardroom.jpg" alt="Team and Boardroom" />
                <div className="gallery-overlay">
                  <div className="gallery-caption">Team &amp; Boardroom</div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gold-400)', display: 'block', marginTop: '0.2rem' }}>View Details &rarr;</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* General Contact / Inquiry Form */}
      <section className="section" id="contact">
        <div className="container">
          <div className="contact-wrapper">
            <Reveal className="contact-details">
              <span className="eyebrow">Contact Us</span>
              <h2>General Inquiries</h2>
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
