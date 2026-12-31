'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const DEFAULT_GALLERY = [
  {
    id: 1,
    title: 'Mumbai Office',
    desc: 'Our Mumbai office is designed for focused, independent research and collaborative investment discussions.',
    photoUrl: '/images/office-mumbai.jpg',
  },
  {
    id: 2,
    title: 'Research Library',
    desc: 'A dedicated reading and research space housing annual reports, industry studies, and financial archives.',
    photoUrl: '/images/office-library.jpg',
  },
  {
    id: 3,
    title: 'Team & Boardroom',
    desc: 'Our boardroom where investment theses are debated, risk parameters are set, and governance reviews take place.',
    photoUrl: '/images/office-boardroom.jpg',
  },
];

export default function GalleryDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(
    () => DEFAULT_GALLERY.find((g) => String(g.id) === String(id)) || DEFAULT_GALLERY[0]
  );

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data?.gallery)) {
          const found = data.gallery.find((g) => String(g.id) === String(id));
          if (found) setItem(found);
        }
      })
      .catch(() => {});
  }, [id]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Workspace</span>
          <h1>{item.title}</h1>
          <p>Office &amp; Environment — Spasht Capital Private Limited</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '860px' }}>
          {item.photoUrl && (
            <img
              src={item.photoUrl}
              alt={item.title}
              style={{
                width: '100%',
                maxHeight: '440px',
                objectFit: 'cover',
                borderRadius: '8px',
                marginBottom: '2rem',
              }}
            />
          )}
          <div className="card">
            <h2 style={{ marginBottom: '1rem' }}>{item.title}</h2>
            <p style={{ fontSize: '1.08rem', lineHeight: 1.8, color: 'var(--slate-700)' }}>
              {item.desc || 'A glimpse into our Mumbai office and collaborative research environment.'}
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link href="/team" className="btn-primary">
                &larr; Back to Team &amp; Workspace
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
