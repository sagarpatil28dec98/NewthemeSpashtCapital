'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const DEFAULT_TEAM = [
  {
    id: 1,
    name: 'Siddhant Karnawat',
    role: 'Founder and Director',
    bio: 'Founder and Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.',
    details:
      'Siddhant Karnawat is the Founder and Director of Spasht Capital Private Limited. His detailed background, academic qualifications, and professional experience will be updated here.',
    photoUrl: '/images/siddhant-karnawat.jpg',
  },
  {
    id: 2,
    name: 'Vedant Pankaj Karnawat',
    role: 'Director',
    bio: 'Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.',
    details:
      'Vedant Pankaj Karnawat serves as Director at Spasht Capital Private Limited. His detailed background, academic qualifications, and professional experience will be updated here.',
    photoUrl: '/images/vedant-karnawat.jpg',
  },
];

export default function TeamMemberDetailPage() {
  const { id } = useParams();
  const [member, setMember] = useState(
    () => DEFAULT_TEAM.find((m) => String(m.id) === String(id)) || DEFAULT_TEAM[0]
  );

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data?.team)) {
          const found = data.team.find((m) => String(m.id) === String(id));
          if (found) setMember(found);
        }
      })
      .catch(() => {});
  }, [id]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{member.role}</span>
          <h1>{member.name}</h1>
          <p>{member.bio}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="team-card" style={{ marginBottom: '2rem' }}>
            {member.photoUrl && (
              <div className="team-photo-wrap" style={{ height: '440px' }}>
                <img src={member.photoUrl} alt={member.name} className="team-photo" />
              </div>
            )}
            <div className="team-info">
              <div className="team-role">{member.role}</div>
              <h2 style={{ marginBottom: '1rem' }}>{member.name}</h2>
              <p style={{ fontSize: '1.08rem', lineHeight: 1.8, color: 'var(--slate-700)' }}>
                {member.details || member.bio}
              </p>
              <div style={{ marginTop: '2rem' }}>
                <Link href="/team" className="btn-primary">
                  &larr; Back to Founding Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
