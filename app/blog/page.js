'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const DEFAULT_HEADER = {
  eyebrow: 'General Education',
  heading: 'Insights & Perspectives',
  subtitle: 'Educational notes on markets, asset allocation, and how alternative investments work.',
};

const DEFAULT_POSTS = [
  {
    id: 1,
    category: 'Asset Allocation',
    title: 'Understanding Asset Allocation in Long-Term Portfolios',
    summary:
      "Asset allocation is the primary driver of portfolio behavior over multi-year horizons. Balancing liquidity, growth assets, and capital preservation depends on an investor's time horizon and risk capacity.",
  },
  {
    id: 2,
    category: 'Alternative Investments',
    title: 'How Alternative Investments Work in India',
    summary:
      'Alternative Investment Funds (AIFs) in India are regulated under the SEBI (Alternative Investment Funds) Regulations, 2012. They provide a structured framework for privately pooled investment vehicles.',
  },
  {
    id: 3,
    category: 'Markets',
    title: 'The Role of Fundamental Research in Public & Private Markets',
    summary:
      'Evaluating unit economics, industry structure, and management capital allocation decisions helps separate durable businesses from cyclical market narratives.',
  },
];

export default function BlogPage() {
  const [header, setHeader] = useState(DEFAULT_HEADER);
  const [posts, setPosts] = useState(DEFAULT_POSTS);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.insightsHeader) setHeader(data.insightsHeader);
        if (Array.isArray(data?.posts) && data.posts.length > 0) setPosts(data.posts);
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

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {posts.map((post, i) => (
              <Link key={post.id || i} href={`/blog/${post.id || i + 1}`} className="card" style={{ display: 'block' }}>
                <span className="eyebrow">{post.category}</span>
                <h3>{post.title}</h3>
                <p style={{ marginBottom: '1rem' }}>{post.summary}</p>
                <span style={{ color: 'var(--gold-500)', fontWeight: 600, fontSize: '0.9rem' }}>
                  Read Article &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
