'use client';

import { useState } from 'react';

const INITIAL_POSTS = [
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

const INITIAL_TEAM = [
  {
    id: 1,
    name: 'Siddhant Karnawat',
    role: 'Founder and Director',
    bio: 'Founder and Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.',
  },
  {
    id: 2,
    name: 'Vedant Pankaj Karnawat',
    role: 'Director',
    bio: 'Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.',
  },
];

const INITIAL_INQUIRIES = [
  {
    id: 1,
    name: 'Sample Corporate Inquiry',
    email: 'contact@example.com',
    phone: '+91 22-40053344',
    subject: 'General Inquiry',
    message: 'Requesting general corporate information about Spasht Capital Private Limited.',
    date: '2026-12-30',
  },
];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('inquiries');

  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [team, setTeam] = useState(INITIAL_TEAM);
  const [inquiries] = useState(INITIAL_INQUIRIES);

  const [newPost, setNewPost] = useState({ category: '', title: '', summary: '' });

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'spasht2026') {
      setAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Use admin / spasht2026 for demo access.');
    }
  };

  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newPost.title || !newPost.category) return;
    setPosts((prev) => [...prev, { id: Date.now(), ...newPost }]);
    setNewPost({ category: '', title: '', summary: '' });
  };

  const handleDeletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleTeamBioChange = (id, bio) => {
    setTeam((prev) => prev.map((m) => (m.id === id ? { ...m, bio } : m)));
  };

  if (!authenticated) {
    return (
      <>
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">Administration</span>
            <h1>Spasht Capital Admin Panel</h1>
            <p>Sign in to manage general inquiries, educational insights, and team profiles.</p>
          </div>
        </section>

        <section className="section">
          <div className="container" style={{ maxWidth: '460px' }}>
            <form className="inquiry-form" onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="admin-user">Username</label>
                <input
                  id="admin-user"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="admin-pass">Password</label>
                <input
                  id="admin-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                />
              </div>
              {authError && (
                <p style={{ color: '#b91c1c', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  {authError}
                </p>
              )}
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                Sign In
              </button>
              <p style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--slate-500)' }}>
                Demo credentials: <code>admin</code> / <code>spasht2026</code>
              </p>
            </form>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="eyebrow">Admin Dashboard</span>
            <h1>Spasht Capital Management</h1>
          </div>
          <button className="btn-outline" onClick={() => setAuthenticated(false)}>
            Sign Out
          </button>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <button
              className={activeTab === 'inquiries' ? 'btn-primary' : 'nav-cta'}
              onClick={() => setActiveTab('inquiries')}
            >
              General Inquiries ({inquiries.length})
            </button>
            <button
              className={activeTab === 'blog' ? 'btn-primary' : 'nav-cta'}
              onClick={() => setActiveTab('blog')}
            >
              Insights / Blog ({posts.length})
            </button>
            <button
              className={activeTab === 'team' ? 'btn-primary' : 'nav-cta'}
              onClick={() => setActiveTab('team')}
            >
              Founding Team ({team.length})
            </button>
          </div>

          {activeTab === 'inquiries' && (
            <div className="grid-2">
              {inquiries.map((inq) => (
                <div key={inq.id} className="card">
                  <span className="eyebrow">{inq.date}</span>
                  <h3>{inq.subject}</h3>
                  <p style={{ marginBottom: '0.75rem' }}>{inq.message}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>
                    From: {inq.name} ({inq.email} &middot; {inq.phone})
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'blog' && (
            <div>
              <form className="inquiry-form" style={{ marginBottom: '2.5rem' }} onSubmit={handleAddPost}>
                <h3 style={{ marginBottom: '1rem' }}>Add General Educational Article</h3>
                <div className="form-group">
                  <label>Category (General Education Only)</label>
                  <input
                    type="text"
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    placeholder="e.g. Asset Allocation, Markets"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    value={newPost.title}
                    onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                    placeholder="Article title"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Summary</label>
                  <textarea
                    rows="3"
                    value={newPost.summary}
                    onChange={(e) => setNewPost({ ...newPost, summary: e.target.value })}
                    placeholder="Educational summary (never about our fund)"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary">
                  Add Article
                </button>
              </form>

              <div className="grid-3">
                {posts.map((post) => (
                  <div key={post.id} className="card">
                    <span className="eyebrow">{post.category}</span>
                    <h3>{post.title}</h3>
                    <p style={{ marginBottom: '1rem' }}>{post.summary}</p>
                    <button
                      className="nav-cta"
                      style={{ border: 'none', cursor: 'pointer' }}
                      onClick={() => handleDeletePost(post.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="grid-2">
              {team.map((member) => (
                <div key={member.id} className="card">
                  <span className="eyebrow">{member.role}</span>
                  <h3 style={{ marginBottom: '1rem' }}>{member.name}</h3>
                  <div className="form-group">
                    <label>Background Bio (2–3 lines)</label>
                    <textarea
                      rows="3"
                      value={member.bio}
                      onChange={(e) => handleTeamBioChange(member.id, e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
