'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const DEFAULT_SERVICES = [
  {
    id: 1,
    title: 'Fundamental Business Research',
    desc: 'In-depth primary and secondary research evaluating business models, competitive positioning, industry structure, and management governance.',
    details:
      'Every investment decision begins with thorough primary and secondary research. We examine unit economics, capital allocation track records, competitive moats, regulatory tailwinds, and management integrity before forming a view.',
    imageUrl: '/images/office-library.jpg',
  },
  {
    id: 2,
    title: 'Long-Term Portfolio Construction',
    desc: 'Thoughtful capital allocation focused on building concentrated, high-conviction portfolios designed for multi-year compounding.',
    details:
      'We construct focused portfolios with a multi-year horizon, sizing positions based on business quality, margin of safety, and liquidity rather than short-term index weights.',
    imageUrl: '/images/office-mumbai.jpg',
  },
  {
    id: 3,
    title: 'Risk Management & Governance',
    desc: 'Structured downside assessment, continuous position monitoring, and transparent communication with stakeholders.',
    details:
      'We define downside scenarios in advance, monitor balance-sheet health and governance disclosures continuously, and communicate clearly with stakeholders.',
    imageUrl: '/images/office-boardroom.jpg',
  },
];

export default function ServiceDetailPage() {
  const { id } = useParams();
  const [service, setService] = useState(
    () => DEFAULT_SERVICES.find((s) => String(s.id) === String(id)) || DEFAULT_SERVICES[0]
  );

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data?.servicesData)) {
          const found = data.servicesData.find((s) => String(s.id) === String(id));
          if (found) setService(found);
        }
      })
      .catch(() => {});
  }, [id]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Features &amp; Services</span>
          <h1>{service.title}</h1>
          <p>{service.desc}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '860px' }}>
          {service.imageUrl && (
            <img
              src={service.imageUrl}
              alt={service.title}
              style={{
                width: '100%',
                maxHeight: '420px',
                objectFit: 'cover',
                borderRadius: '8px',
                marginBottom: '2rem',
              }}
            />
          )}
          <div className="card">
            <h2 style={{ marginBottom: '1rem' }}>Overview</h2>
            <p style={{ fontSize: '1.08rem', lineHeight: 1.8, color: 'var(--slate-700)' }}>
              {service.details || service.desc}
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link href="/services" className="btn-primary">
                &larr; Back to All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
