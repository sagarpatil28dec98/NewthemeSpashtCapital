'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const DEFAULT_TEAM_HEADER = {
  eyebrow: 'Leadership',
  heading: 'Founding Team',
  subtitle: 'Spasht Capital Private Limited is led by its founding directors.',
};

const DEFAULT_TEAM = [
  {
    id: 1,
    name: 'Siddhant Karnawat',
    role: 'Founder and Director',
    bio: 'Founder and Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.',
    photoUrl: '/images/siddhant-karnawat.jpg',
  },
  {
    id: 2,
    name: 'Vedant Pankaj Karnawat',
    role: 'Director',
    bio: 'Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.',
    photoUrl: '/images/vedant-karnawat.jpg',
  },
];

const DEFAULT_GALLERY_HEADER = {
  eyebrow: 'Our Workspace',
  heading: 'Office & Environment',
  subtitle: 'A glimpse into our Mumbai office and collaborative research environment.',
};

const DEFAULT_GALLERY = [
  { id: 1, title: 'Mumbai Office', photoUrl: '/images/office-mumbai.jpg' },
  { id: 2, title: 'Research Library', photoUrl: '/images/office-library.jpg' },
  { id: 3, title: 'Team & Boardroom', photoUrl: '/images/office-boardroom.jpg' },
];

export default function TeamPage() {
  const [teamHeader, setTeamHeader] = useState(DEFAULT_TEAM_HEADER);
  const [team, setTeam] = useState(DEFAULT_TEAM);
  const [galleryHeader, setGalleryHeader] = useState(DEFAULT_GALLERY_HEADER);
  const [gallery, setGallery] = useState(DEFAULT_GALLERY);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.teamHeader) setTeamHeader(data.teamHeader);
        if (Array.isArray(data?.team) && data.team.length > 0) setTeam(data.team);
        if (data?.galleryHeader) setGalleryHeader(data.galleryHeader);
        if (Array.isArray(data?.gallery) && data.gallery.length > 0) setGallery(data.gallery);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{teamHeader.eyebrow}</span>
          <h1>{teamHeader.heading}</h1>
          <p>{teamHeader.subtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {team.map((m, i) => (
              <Link
                key={m.id || i}
                href={`/team/${m.id || i + 1}`}
                className="team-card"
                style={{ display: 'flex' }}
              >
                {m.photoUrl && (
                  <div className="team-photo-wrap">
                    <img src={m.photoUrl} alt={m.name} className="team-photo" />
                  </div>
                )}
                <div className="team-info">
                  <div className="team-role">{m.role}</div>
                  <h3>{m.name}</h3>
                  <p>{m.bio}</p>
                  <span style={{ display: 'inline-block', marginTop: '0.75rem', color: 'var(--gold-500)', fontWeight: 600, fontSize: '0.9rem' }}>
                    View Profile &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{galleryHeader.eyebrow}</span>
            <h2>{galleryHeader.heading}</h2>
            <p>{galleryHeader.subtitle}</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((g, i) => (
              <Link key={g.id || i} href={`/gallery/${g.id || i + 1}`} className="gallery-item" style={{ display: 'block' }}>
                {g.photoUrl && <img src={g.photoUrl} alt={g.title} />}
                <div className="gallery-overlay">
                  <div className="gallery-caption">{g.title}</div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gold-400)', display: 'block', marginTop: '0.2rem' }}>
                    View Details &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
