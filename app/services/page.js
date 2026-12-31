'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Reveal from '../../components/Reveal';

const DEFAULT_HEADER = {
  eyebrow: 'Features & Services',
  heading: 'Investment Management Capabilities',
  subtitle: 'Spasht Capital Private Limited focuses on disciplined, research-driven investment management.',
};

const DEFAULT_SERVICES = [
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
];

const DEFAULT_PRINCIPLES_HEADER = {
  eyebrow: 'Why Choose Us',
  heading: 'How we work',
};

const DEFAULT_PRINCIPLES = [
  { id: 1, num: '01', title: 'Research before conviction.', desc: 'Every position begins with groundwork on the business, its industry and the people running it.' },
  { id: 2, num: '02', title: 'Clarity over complexity.', desc: 'Investors should know what they own, why they own it, and what it costs them.' },
  { id: 3, num: '03', title: 'Discipline on risk.', desc: 'We decide in advance what we can lose before we think about what we can make.' },
  { id: 4, num: '04', title: 'Alignment.', desc: "Our own capital will sit alongside our investors' capital." },
];

export default function ServicesPage() {
  const [header, setHeader] = useState(DEFAULT_HEADER);
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [principlesHeader, setPrinciplesHeader] = useState(DEFAULT_PRINCIPLES_HEADER);
  const [principles, setPrinciples] = useState(DEFAULT_PRINCIPLES);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.servicesHeader) setHeader(data.servicesHeader);
        if (Array.isArray(data?.servicesData) && data.servicesData.length > 0) setServices(data.servicesData);
        if (data?.principlesHeader) setPrinciplesHeader(data.principlesHeader);
        if (Array.isArray(data?.principles) && data.principles.length > 0) setPrinciples(data.principles);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{header.eyebrow}</span>
          <h1>{header.heading}</h1>
          <p>{header.subtitle}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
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

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">{principlesHeader.eyebrow}</span>
              <h2>{principlesHeader.heading}</h2>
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
    </>
  );
}
