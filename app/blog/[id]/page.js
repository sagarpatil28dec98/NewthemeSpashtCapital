'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const DEFAULT_POSTS = [
  {
    id: 1,
    category: 'Asset Allocation',
    title: 'Understanding Asset Allocation in Long-Term Portfolios',
    summary:
      "Asset allocation is the primary driver of portfolio behavior over multi-year horizons. Balancing liquidity, growth assets, and capital preservation depends on an investor's time horizon and risk capacity.",
    content:
      'Asset allocation determines how capital is distributed across equities, fixed income, and alternative asset classes. Over multi-year horizons, disciplined allocation—aligned with an investor’s liquidity needs and risk tolerance—plays a larger role in portfolio outcomes than short-term market timing.',
  },
  {
    id: 2,
    category: 'Alternative Investments',
    title: 'How Alternative Investments Work in India',
    summary:
      'Alternative Investment Funds (AIFs) in India are regulated under the SEBI (Alternative Investment Funds) Regulations, 2012. They provide a structured framework for privately pooled investment vehicles.',
    content:
      'In India, Alternative Investment Funds are privately pooled investment vehicles established under the SEBI (Alternative Investment Funds) Regulations, 2012. They are designed for sophisticated investors seeking structured, long-term investment strategies outside traditional retail mutual funds.',
  },
  {
    id: 3,
    category: 'Markets',
    title: 'The Role of Fundamental Research in Public & Private Markets',
    summary:
      'Evaluating unit economics, industry structure, and management capital allocation decisions helps separate durable businesses from cyclical market narratives.',
    content:
      'Fundamental research focuses on understanding how a business generates cash flows, how sustainable its competitive advantages are, and how management allocates capital across market cycles.',
  },
];

export default function BlogDetailPage() {
  const { id } = useParams();
  const [post, setPost] = useState(
    () => DEFAULT_POSTS.find((p) => String(p.id) === String(id)) || DEFAULT_POSTS[0]
  );

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data?.posts)) {
          const found = data.posts.find((p) => String(p.id) === String(id));
          if (found) setPost(found);
        }
      })
      .catch(() => {});
  }, [id]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.summary}</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="card">
            <span className="eyebrow">General Educational Note</span>
            <p style={{ fontSize: '1.08rem', lineHeight: 1.85, color: 'var(--slate-700)', marginTop: '0.75rem' }}>
              {post.content || post.summary}
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link href="/blog" className="btn-primary">
                &larr; Back to Insights
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
