'use client';

import { useEffect, useState } from 'react';

const DEFAULT_ABOUT = {
  eyebrow: 'About the Firm',
  heading: 'Spasht means clear.',
  subtitle: 'That one word is the standard we hold ourselves to.',
  whoWeAreHeading: 'Who We Are',
  fullText:
    'Spasht means clear. That one word is the standard we hold ourselves to.\n\nSpasht Capital is a Mumbai-based investment management firm, founded in 2026 to build long-term, research-led portfolios for sophisticated investors. It is part of the Spasht group of financial services companies.\n\nWe are setting up an Alternative Investment Fund under the SEBI (Alternative Investment Funds) Regulations, 2012.',
  mvEyebrow: 'Purpose & Direction',
  mvHeading: 'Mission and Vision',
  mission: "To grow our investors' wealth over the long term through rigorous research and honest communication.",
  vision: 'To be the most trusted name in Indian investment management for clarity and integrity.',
};

const DEFAULT_PRINCIPLES_HEADER = {
  eyebrow: 'Our Principles',
  heading: 'How we work',
};

const DEFAULT_PRINCIPLES = [
  { id: 1, num: '01', title: 'Research before conviction.', desc: 'Every position begins with groundwork on the business, its industry and the people running it.' },
  { id: 2, num: '02', title: 'Clarity over complexity.', desc: 'Investors should know what they own, why they own it, and what it costs them.' },
  { id: 3, num: '03', title: 'Discipline on risk.', desc: 'We decide in advance what we can lose before we think about what we can make.' },
  { id: 4, num: '04', title: 'Alignment.', desc: "Our own capital will sit alongside our investors' capital." },
];

export default function AboutPage() {
  const [about, setAbout] = useState(DEFAULT_ABOUT);
  const [principlesHeader, setPrinciplesHeader] = useState(DEFAULT_PRINCIPLES_HEADER);
  const [principles, setPrinciples] = useState(DEFAULT_PRINCIPLES);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.aboutData) setAbout((prev) => ({ ...prev, ...data.aboutData }));
        if (data?.principlesHeader) setPrinciplesHeader(data.principlesHeader);
        if (Array.isArray(data?.principles) && data.principles.length > 0) setPrinciples(data.principles);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{about.eyebrow}</span>
          <h1>{about.heading}</h1>
          <p>{about.subtitle}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header" style={{ maxWidth: '780px', marginBottom: '2rem' }}>
            <h2>{about.whoWeAreHeading}</h2>
            {about.fullText.split('\n\n').map((para, i) => (
              <p key={i} style={{ marginBottom: '1.25rem', color: 'var(--slate-700)', fontSize: '1.12rem' }}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{about.mvEyebrow}</span>
            <h2>{about.mvHeading}</h2>
          </div>
          <div className="grid-2">
            <div className="mv-card">
              <h3>Mission</h3>
              <p>{about.mission}</p>
            </div>
            <div className="mv-card">
              <h3>Vision</h3>
              <p>{about.vision}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{principlesHeader.eyebrow}</span>
            <h2>{principlesHeader.heading}</h2>
          </div>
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
    </>
  );
}
