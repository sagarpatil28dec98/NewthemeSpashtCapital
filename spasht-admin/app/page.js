'use client';

import { useEffect, useState } from 'react';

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

export default function AdminDashboard() {
  const [auth, setAuth] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const [tab, setTab] = useState('home');
  const [homeData, setHomeData] = useState({
    slides: [
      { id: 1, eyebrow: 'Spasht Capital Private Limited', title: 'Clarity in every decision.', desc: 'Spasht means clear. Spasht Capital is a Mumbai-based investment management firm building long-term, research-led portfolios for sophisticated investors.', primaryLabel: 'About the Firm', primaryHref: '/about', secondaryLabel: 'General Inquiries', secondaryHref: '#contact' },
      { id: 2, eyebrow: 'Our Philosophy', title: 'Research before conviction.', desc: 'Every position begins with groundwork on the business, its industry and the people running it.', primaryLabel: 'How We Work', primaryHref: '#why-choose-us', secondaryLabel: 'Read Insights', secondaryHref: '/blog' },
      { id: 3, eyebrow: 'Risk & Alignment', title: 'Discipline on risk.', desc: 'We decide in advance what we can lose before we think about what we can make.', primaryLabel: 'Our Capabilities', primaryHref: '#services', secondaryLabel: 'Get in Touch', secondaryHref: '#contact' },
    ],
    aboutEyebrow: 'About Us',
    aboutHeading: 'Built on clarity, research, and long-term conviction.',
    aboutShort: 'Spasht means clear. Spasht Capital is a Mumbai-based investment management firm building long-term, research-led portfolios for sophisticated investors.',
  });
  const [aboutData, setAboutData] = useState({
    eyebrow: 'About the Firm',
    heading: 'Spasht means clear.',
    subtitle: 'That one word is the standard we hold ourselves to.',
    whoWeAreHeading: 'Who We Are',
    fullText: 'Spasht means clear. That one word is the standard we hold ourselves to.\n\nSpasht Capital is a Mumbai-based investment management firm, founded in 2026 to build long-term, research-led portfolios for sophisticated investors. It is part of the Spasht group of financial services companies.\n\nWe are setting up an Alternative Investment Fund under the SEBI (Alternative Investment Funds) Regulations, 2012.',
    mvEyebrow: 'Purpose & Direction',
    mvHeading: 'Mission and Vision',
    mission: "To grow our investors' wealth over the long term through rigorous research and honest communication.",
    vision: 'To be the most trusted name in Indian investment management for clarity and integrity.',
  });
  const [principlesHeader, setPrinciplesHeader] = useState({
    eyebrow: 'Our Principles',
    heading: 'How we work',
  });
  const [principles, setPrinciples] = useState([
    { id: 1, num: '01', title: 'Research before conviction.', desc: 'Every position begins with groundwork on the business, its industry and the people running it.' },
    { id: 2, num: '02', title: 'Clarity over complexity.', desc: 'Investors should know what they own, why they own it, and what it costs them.' },
    { id: 3, num: '03', title: 'Discipline on risk.', desc: 'We decide in advance what we can lose before we think about what we can make.' },
    { id: 4, num: '04', title: 'Alignment.', desc: "Our own capital will sit alongside our investors' capital." },
  ]);
  const [servicesHeader, setServicesHeader] = useState({
    eyebrow: 'Features & Services',
    heading: 'Investment Management Capabilities',
    subtitle: 'Spasht Capital Private Limited focuses on disciplined, research-driven investment management.',
  });
  const [servicesData, setServicesData] = useState([
    { id: 1, title: 'Fundamental Business Research', desc: 'In-depth primary and secondary research evaluating business models, competitive positioning, industry structure, and management governance.', imageUrl: '/images/office-library.jpg' },
    { id: 2, title: 'Long-Term Portfolio Construction', desc: 'Thoughtful capital allocation focused on building concentrated, high-conviction portfolios designed for multi-year compounding.', imageUrl: '/images/office-mumbai.jpg' },
    { id: 3, title: 'Risk Management & Governance', desc: 'Structured downside assessment, continuous position monitoring, and transparent communication with stakeholders.', imageUrl: '/images/office-boardroom.jpg' },
  ]);
  const [contactData, setContactData] = useState({
    eyebrow: 'Contact Us',
    heading: 'General Inquiries',
    subtitle: 'Reach out to our Mumbai office for general corporate inquiries.',
    officeEyebrow: 'Office Details',
    company: 'Spasht Capital Private Limited',
    officeDesc: 'For general corporate inquiries, please reach out to our Mumbai office using the contact details or the form.',
    phone: '+91 22-40053344',
    location: 'Mumbai, Maharashtra, India',
  });
  const [saveMsg, setSaveMsg] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetch('https://newthemespashtcapital.onrender.com/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.homeData) setHomeData(data.homeData);
        if (data?.aboutData) setAboutData(data.aboutData);
        if (data?.principlesHeader) setPrinciplesHeader(data.principlesHeader);
        if (Array.isArray(data?.principles) && data.principles.length > 0) setPrinciples(data.principles);
        if (data?.servicesHeader) setServicesHeader(data.servicesHeader);
        if (Array.isArray(data?.servicesData) && data.servicesData.length > 0) setServicesData(data.servicesData);
        if (data?.teamHeader) setTeamHeader(data.teamHeader);
        if (Array.isArray(data?.team) && data.team.length > 0) setTeam(data.team);
        if (data?.galleryHeader) setGalleryHeader(data.galleryHeader);
        if (Array.isArray(data?.gallery) && data.gallery.length > 0) setGallery(data.gallery);
        if (data?.insightsHeader) setInsightsHeader(data.insightsHeader);
        if (Array.isArray(data?.posts) && data.posts.length > 0) setPosts(data.posts);
        if (data?.contactData) setContactData(data.contactData);
        if (data?.brandFooter) setBrandFooter(data.brandFooter);
      })
      .catch(() => {});
  }, []);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };
  const [brandFooter, setBrandFooter] = useState({
    logoUrl: '',
    brandName: 'Spasht Capital',
    brandSub: 'Private Limited',
    footerDesc: 'A Mumbai-based investment management firm building long-term, research-led portfolios for sophisticated investors.',
    footerPhone: '+91 22-40053344',
    footerLocation: 'Mumbai, India',
    disclaimer:
      'Spasht Capital Private Limited [has applied / is applying] to SEBI for registration of an Alternative Investment Fund. Nothing on this website is an offer, invitation or solicitation to subscribe to units of any fund. Any such offer will be made only to eligible investors, privately, through a placement memorandum. Content on this website is general information and is not investment advice.',
    copyright: '© 2026 Spasht Capital Private Limited. All rights reserved.',
  });
  const [insightsHeader, setInsightsHeader] = useState({
    eyebrow: 'General Education',
    heading: 'Insights & Perspectives',
    subtitle: 'Educational notes on markets, asset allocation, and how alternative investments work.',
  });
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [teamHeader, setTeamHeader] = useState({
    eyebrow: 'Leadership',
    heading: 'Founding Team',
    subtitle: 'Spasht Capital Private Limited is led by its founding directors.',
  });
  const [team, setTeam] = useState([
    { ...INITIAL_TEAM[0], photoUrl: '/images/siddhant-karnawat.jpg' },
    { ...INITIAL_TEAM[1], photoUrl: '/images/vedant-karnawat.jpg' },
  ]);
  const [galleryHeader, setGalleryHeader] = useState({
    eyebrow: 'Our Workspace',
    heading: 'Office & Environment',
    subtitle: 'A glimpse into our Mumbai office and collaborative research environment.',
  });
  const [gallery, setGallery] = useState([
    { id: 1, title: 'Mumbai Office', desc: 'Our Mumbai office is designed for focused, independent research and collaborative investment discussions.', photoUrl: '/images/office-mumbai.jpg' },
    { id: 2, title: 'Research Library', desc: 'A dedicated reading and research space housing annual reports, industry studies, and financial archives.', photoUrl: '/images/office-library.jpg' },
    { id: 3, title: 'Team & Boardroom', desc: 'Our boardroom where investment theses are debated, risk parameters are set, and governance reviews take place.', photoUrl: '/images/office-boardroom.jpg' },
  ]);
  const [inquiries] = useState(INITIAL_INQUIRIES);
  const [newPost, setNewPost] = useState({ category: '', title: '', summary: '', content: '' });

  const handleImageUpload = (file, onLoadUrl) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    onLoadUrl(url);
  };

  const login = (e) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'spasht2026') {
      setAuth(true);
      setErr('');
    } else {
      setErr('Invalid credentials. Demo: admin / spasht2026');
    }
  };

  if (!auth) {
    return (
      <>
        <header className="admin-header">
          <strong>Spasht Capital — Admin Panel</strong>
        </header>
        <div className="admin-container" style={{ maxWidth: '440px' }}>
          <form className="card" onSubmit={login}>
            <h2 style={{ marginBottom: '1rem' }}>Admin Sign In</h2>
            <label>Username</label>
            <input value={user} onChange={(e) => setUser(e.target.value)} placeholder="admin" required />
            <label>Password</label>
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••••••" required />
            {err && <p style={{ color: '#b91c1c', marginBottom: '1rem', fontSize: '0.9rem' }}>{err}</p>}
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign In</button>
            <p style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--muted)' }}>
              Demo: <code>admin</code> / <code>spasht2026</code>
            </p>
          </form>
        </div>
      </>
    );
  }

  const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'principles', label: `How We Work (${principles.length})` },
    { id: 'services', label: `Services (${servicesData.length})` },
    { id: 'team', label: `Team (${team.length})` },
    { id: 'gallery', label: `Office Gallery (${gallery.length})` },
    { id: 'blog', label: `Insights (${posts.length})` },
    { id: 'inquiries', label: `Contact Us (${inquiries.length})` },
    { id: 'footer', label: 'Logo & Footer' },
  ];

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <h2>Spasht Capital</h2>
          <span>Admin Panel</span>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <strong style={{ fontSize: '1.05rem' }}>
            {NAV_ITEMS.find((x) => x.id === tab)?.label || 'Dashboard'}
          </strong>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            {saveMsg && <span style={{ fontSize: '0.85rem', color: '#059669', fontWeight: 600 }}>{saveMsg}</span>}
            <button
              className="btn btn-primary"
              onClick={async () => {
                setSaveMsg('Saving...');
                try {
                  const res = await fetch('https://newthemespashtcapital.onrender.com/api/content', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      homeData,
                      aboutData,
                      principlesHeader,
                      principles,
                      servicesHeader,
                      servicesData,
                      teamHeader,
                      team,
                      galleryHeader,
                      gallery,
                      insightsHeader,
                      posts,
                      contactData,
                      brandFooter,
                    }),
                  });
                  setSaveMsg(res.ok ? 'Saved!' : 'Save failed');
                } catch {
                  setSaveMsg('Website server offline');
                }
              }}
            >
              Save Changes
            </button>
            <button className="btn btn-secondary" onClick={() => setAuth(false)}>Sign Out</button>
          </div>
        </header>

        <div className="admin-content">
          {toast && (
            <div
              style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                background: '#0d241c',
                color: '#fff',
                padding: '0.85rem 1.25rem',
                borderRadius: '6px',
                borderLeft: '4px solid #b89550',
                boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
                zIndex: 9999,
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              {toast}
            </div>
          )}

        {tab === 'home' && (
          <>
            <div style={{ marginBottom: '1rem' }}>
              <button
                className="btn btn-primary"
                onClick={() => { setHomeData((prev) => ({
                    ...prev,
                    slides: [...prev.slides, { id: Date.now(), eyebrow: 'Brand Line', title: 'New Banner Headline', desc: 'Banner description.' }],
                  })); notify('Added: Banner Slide'); }}
              >
                + Add Banner Slide
              </button>
            </div>
            {homeData.slides.map((sl, idx) => (
              <div key={sl.id} className="card">
                <small style={{ color: 'var(--accent)', fontWeight: 700 }}>Banner Slide {idx + 1}</small>
                <label>Eyebrow</label>
                <input
                  value={sl.eyebrow}
                  onChange={(e) => setHomeData((prev) => ({ ...prev, slides: prev.slides.map((x) => (x.id === sl.id ? { ...x, eyebrow: e.target.value } : x)) }))}
                />
                <label>Headline</label>
                <input
                  value={sl.title}
                  onChange={(e) => setHomeData((prev) => ({ ...prev, slides: prev.slides.map((x) => (x.id === sl.id ? { ...x, title: e.target.value } : x)) }))}
                />
                <label>Subtitle</label>
                <textarea
                  rows="2"
                  value={sl.desc}
                  onChange={(e) => setHomeData((prev) => ({ ...prev, slides: prev.slides.map((x) => (x.id === sl.id ? { ...x, desc: e.target.value } : x)) }))}
                />
                <label>Primary Button Label</label>
                <input
                  value={sl.primaryLabel || ''}
                  onChange={(e) => setHomeData((prev) => ({ ...prev, slides: prev.slides.map((x) => (x.id === sl.id ? { ...x, primaryLabel: e.target.value } : x)) }))}
                />
                <label>Primary Button Link</label>
                <input
                  value={sl.primaryHref || ''}
                  onChange={(e) => setHomeData((prev) => ({ ...prev, slides: prev.slides.map((x) => (x.id === sl.id ? { ...x, primaryHref: e.target.value } : x)) }))}
                />
                <label>Secondary Button Label</label>
                <input
                  value={sl.secondaryLabel || ''}
                  onChange={(e) => setHomeData((prev) => ({ ...prev, slides: prev.slides.map((x) => (x.id === sl.id ? { ...x, secondaryLabel: e.target.value } : x)) }))}
                />
                <label>Secondary Button Link</label>
                <input
                  value={sl.secondaryHref || ''}
                  onChange={(e) => setHomeData((prev) => ({ ...prev, slides: prev.slides.map((x) => (x.id === sl.id ? { ...x, secondaryHref: e.target.value } : x)) }))}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => { setHomeData((prev) => ({ ...prev, slides: prev.slides.filter((x) => x.id !== sl.id) })); notify('Removed: Banner Slide'); }}
                >
                  Remove Slide
                </button>
              </div>
            ))}
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Homepage Introduction (Short Version)</h3>
              <label>Eyebrow</label>
              <input value={homeData.aboutEyebrow} onChange={(e) => setHomeData({ ...homeData, aboutEyebrow: e.target.value })} />
              <label>Heading</label>
              <input value={homeData.aboutHeading} onChange={(e) => setHomeData({ ...homeData, aboutHeading: e.target.value })} />
              <label>Description</label>
              <textarea rows="3" value={homeData.aboutShort} onChange={(e) => setHomeData({ ...homeData, aboutShort: e.target.value })} />
            </div>
          </>
        )}

        {tab === 'about' && (
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>About Us, Mission &amp; Vision</h3>
            <label>Eyebrow</label>
            <input value={aboutData.eyebrow} onChange={(e) => setAboutData({ ...aboutData, eyebrow: e.target.value })} />
            <label>Heading</label>
            <input value={aboutData.heading} onChange={(e) => setAboutData({ ...aboutData, heading: e.target.value })} />
            <label>Subtitle</label>
            <input value={aboutData.subtitle} onChange={(e) => setAboutData({ ...aboutData, subtitle: e.target.value })} />
            <label>Section Heading (Who We Are)</label>
            <input value={aboutData.whoWeAreHeading} onChange={(e) => setAboutData({ ...aboutData, whoWeAreHeading: e.target.value })} />
            <label>About Us (Full Version)</label>
            <textarea rows="5" value={aboutData.fullText} onChange={(e) => setAboutData({ ...aboutData, fullText: e.target.value })} />
            <label>Mission &amp; Vision Eyebrow</label>
            <input value={aboutData.mvEyebrow} onChange={(e) => setAboutData({ ...aboutData, mvEyebrow: e.target.value })} />
            <label>Mission &amp; Vision Heading</label>
            <input value={aboutData.mvHeading} onChange={(e) => setAboutData({ ...aboutData, mvHeading: e.target.value })} />
            <label>Mission</label>
            <textarea rows="2" value={aboutData.mission} onChange={(e) => setAboutData({ ...aboutData, mission: e.target.value })} />
            <label>Vision</label>
            <textarea rows="2" value={aboutData.vision} onChange={(e) => setAboutData({ ...aboutData, vision: e.target.value })} />
          </div>
        )}

        {tab === 'principles' && (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>How We Work Section Header</h3>
              <label>Eyebrow</label>
              <input value={principlesHeader.eyebrow} onChange={(e) => setPrinciplesHeader({ ...principlesHeader, eyebrow: e.target.value })} />
              <label>Heading</label>
              <input value={principlesHeader.heading} onChange={(e) => setPrinciplesHeader({ ...principlesHeader, heading: e.target.value })} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <button
                className="btn btn-primary"
                onClick={() => { setPrinciples((prev) => [
                    ...prev,
                    { id: Date.now(), num: `0${prev.length + 1}`, title: 'New Principle', desc: 'Description to be added.' },
                  ]); notify('Added: Principle'); }}
              >
                + Add Principle
              </button>
            </div>
            {principles.map((p) => (
              <div key={p.id} className="card">
                <label>Number</label>
                <input
                  value={p.num}
                  onChange={(e) => setPrinciples((prev) => prev.map((x) => (x.id === p.id ? { ...x, num: e.target.value } : x)))}
                />
                <label>Principle Title</label>
                <input
                  value={p.title}
                  onChange={(e) => setPrinciples((prev) => prev.map((x) => (x.id === p.id ? { ...x, title: e.target.value } : x)))}
                />
                <label>Description</label>
                <textarea
                  rows="2"
                  value={p.desc}
                  onChange={(e) => setPrinciples((prev) => prev.map((x) => (x.id === p.id ? { ...x, desc: e.target.value } : x)))}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => { setPrinciples((prev) => prev.filter((x) => x.id !== p.id)); notify('Removed: Principle'); }}
                >
                  Remove
                </button>
              </div>
            ))}
          </>
        )}

        {tab === 'services' && (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Services Section Header</h3>
              <label>Eyebrow</label>
              <input value={servicesHeader.eyebrow} onChange={(e) => setServicesHeader({ ...servicesHeader, eyebrow: e.target.value })} />
              <label>Heading</label>
              <input value={servicesHeader.heading} onChange={(e) => setServicesHeader({ ...servicesHeader, heading: e.target.value })} />
              <label>Subtitle</label>
              <textarea rows="2" value={servicesHeader.subtitle} onChange={(e) => setServicesHeader({ ...servicesHeader, subtitle: e.target.value })} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <button
                className="btn btn-primary"
                onClick={() => { setServicesData((prev) => [
                    ...prev,
                    { id: Date.now(), title: 'New Capability', desc: 'Description to be added.' },
                  ]); notify('Added: Service'); }}
              >
                + Add Service
              </button>
            </div>
            {servicesData.map((s) => (
              <div key={s.id} className="card">
                {s.imageUrl && (
                  <img src={s.imageUrl} alt={s.title} style={{ width: '240px', height: '140px', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.75rem' }} />
                )}
                <label>Upload Service Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => setServicesData((prev) => prev.map((x) => (x.id === s.id ? { ...x, imageUrl: url } : x))))}
                />
                <label>Service Title</label>
                <input
                  value={s.title}
                  onChange={(e) => setServicesData((prev) => prev.map((x) => (x.id === s.id ? { ...x, title: e.target.value } : x)))}
                />
                <label>Description</label>
                <textarea
                  rows="2"
                  value={s.desc}
                  onChange={(e) => setServicesData((prev) => prev.map((x) => (x.id === s.id ? { ...x, desc: e.target.value } : x)))}
                />
                <label>Detailed Page Description</label>
                <textarea
                  rows="3"
                  value={s.details || ''}
                  placeholder="Full description shown when user clicks this service card"
                  onChange={(e) => setServicesData((prev) => prev.map((x) => (x.id === s.id ? { ...x, details: e.target.value } : x)))}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => { setServicesData((prev) => prev.filter((x) => x.id !== s.id)); notify('Removed: Service'); }}
                >
                  Remove
                </button>
              </div>
            ))}
          </>
        )}

        {tab === 'inquiries' && (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Contact Us Section Header</h3>
              <label>Eyebrow</label>
              <input value={contactData.eyebrow} onChange={(e) => setContactData({ ...contactData, eyebrow: e.target.value })} />
              <label>Heading</label>
              <input value={contactData.heading} onChange={(e) => setContactData({ ...contactData, heading: e.target.value })} />
              <label>Subtitle</label>
              <textarea rows="2" value={contactData.subtitle} onChange={(e) => setContactData({ ...contactData, subtitle: e.target.value })} />
            </div>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Office Details</h3>
              <label>Section Eyebrow</label>
              <input value={contactData.officeEyebrow} onChange={(e) => setContactData({ ...contactData, officeEyebrow: e.target.value })} />
              <label>Company Name</label>
              <input value={contactData.company} onChange={(e) => setContactData({ ...contactData, company: e.target.value })} />
              <label>Description</label>
              <textarea rows="2" value={contactData.officeDesc} onChange={(e) => setContactData({ ...contactData, officeDesc: e.target.value })} />
              <label>Telephone</label>
              <input value={contactData.phone} onChange={(e) => setContactData({ ...contactData, phone: e.target.value })} />
              <label>Location</label>
              <input value={contactData.location} onChange={(e) => setContactData({ ...contactData, location: e.target.value })} />
            </div>
            {inquiries.map((inq) => (
              <div key={inq.id} className="card">
                <small style={{ color: 'var(--accent)', fontWeight: 700 }}>{inq.date}</small>
                <h3>{inq.subject}</h3>
                <p style={{ margin: '0.5rem 0' }}>{inq.message}</p>
                <small style={{ color: 'var(--muted)' }}>From: {inq.name} ({inq.email} · {inq.phone})</small>
              </div>
            ))}
          </>
        )}

        {tab === 'blog' && (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Insights Section Header</h3>
              <label>Eyebrow</label>
              <input value={insightsHeader.eyebrow} onChange={(e) => setInsightsHeader({ ...insightsHeader, eyebrow: e.target.value })} />
              <label>Heading</label>
              <input value={insightsHeader.heading} onChange={(e) => setInsightsHeader({ ...insightsHeader, heading: e.target.value })} />
              <label>Subtitle</label>
              <textarea rows="2" value={insightsHeader.subtitle} onChange={(e) => setInsightsHeader({ ...insightsHeader, subtitle: e.target.value })} />
            </div>
            <form
              className="card"
              onSubmit={(e) => {
                e.preventDefault();
                setPosts((p) => [...p, { id: Date.now(), ...newPost }]);
                setNewPost({ category: '', title: '', summary: '' }); notify('Added: Article');
              }}
            >
              <h3 style={{ marginBottom: '1rem' }}>Add Educational Article</h3>
              <label>Category</label>
              <input value={newPost.category} onChange={(e) => setNewPost({ ...newPost, category: e.target.value })} placeholder="Asset Allocation" required />
              <label>Title</label>
              <input value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} placeholder="Article title" required />
              <label>Summary</label>
              <textarea rows="2" value={newPost.summary} onChange={(e) => setNewPost({ ...newPost, summary: e.target.value })} required />
              <label>Full Educational Article</label>
              <textarea rows="4" value={newPost.content || ''} onChange={(e) => setNewPost({ ...newPost, content: e.target.value })} placeholder="Detailed educational content (general education only)" />
              <button type="submit" className="btn btn-primary">Add Article</button>
            </form>

            {posts.map((post) => (
              <div key={post.id} className="card">
                <small style={{ color: 'var(--accent)', fontWeight: 700 }}>{post.category}</small>
                <h3>{post.title}</h3>
                <p style={{ margin: '0.5rem 0 1rem' }}>{post.summary}</p>
                <button className="btn btn-secondary" onClick={() => { setPosts((p) => p.filter((x) => x.id !== post.id)); notify('Removed: Article'); }}>Remove</button>
              </div>
            ))}
          </>
        )}

        {tab === 'team' && (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Team Section Header</h3>
              <label>Eyebrow</label>
              <input value={teamHeader.eyebrow} onChange={(e) => setTeamHeader({ ...teamHeader, eyebrow: e.target.value })} />
              <label>Heading</label>
              <input value={teamHeader.heading} onChange={(e) => setTeamHeader({ ...teamHeader, heading: e.target.value })} />
              <label>Subtitle</label>
              <textarea rows="2" value={teamHeader.subtitle} onChange={(e) => setTeamHeader({ ...teamHeader, subtitle: e.target.value })} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <button
                className="btn btn-primary"
                onClick={() => { setTeam((prev) => [
                    ...prev,
                    { id: Date.now(), name: 'New Team Member', role: 'Role', bio: 'Background bio (2–3 lines).', photoUrl: '' },
                  ]); notify('Added: Team Member'); }}
              >
                + Add Team Member
              </button>
            </div>
            {team.map((m) => (
              <div key={m.id} className="card">
                <label>Name</label>
                <input
                  value={m.name}
                  onChange={(e) => setTeam((prev) => prev.map((x) => (x.id === m.id ? { ...x, name: e.target.value } : x)))}
                />
                <label>Role</label>
                <input
                  value={m.role}
                  onChange={(e) => setTeam((prev) => prev.map((x) => (x.id === m.id ? { ...x, role: e.target.value } : x)))}
                />
                {m.photoUrl && (
                  <img src={m.photoUrl} alt={m.name} style={{ width: '140px', height: '160px', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.75rem' }} />
                )}
                <label>Upload Portrait Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => setTeam((prev) => prev.map((x) => (x.id === m.id ? { ...x, photoUrl: url } : x))))}
                />
                <label>Background Bio (2–3 lines)</label>
                <textarea
                  rows="3"
                  value={m.bio}
                  onChange={(e) => setTeam((prev) => prev.map((x) => (x.id === m.id ? { ...x, bio: e.target.value } : x)))}
                />
                <label>Full Profile / Experience &amp; Qualifications</label>
                <textarea
                  rows="4"
                  value={m.details || ''}
                  placeholder="Detailed background, experience, and qualifications (no past investment returns)"
                  onChange={(e) => setTeam((prev) => prev.map((x) => (x.id === m.id ? { ...x, details: e.target.value } : x)))}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => { setTeam((prev) => prev.filter((x) => x.id !== m.id)); notify('Removed: Team Member'); }}
                >
                  Remove
                </button>
              </div>
            ))}
          </>
        )}

        {tab === 'gallery' && (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Office Gallery Section Header</h3>
              <label>Eyebrow</label>
              <input value={galleryHeader.eyebrow} onChange={(e) => setGalleryHeader({ ...galleryHeader, eyebrow: e.target.value })} />
              <label>Heading</label>
              <input value={galleryHeader.heading} onChange={(e) => setGalleryHeader({ ...galleryHeader, heading: e.target.value })} />
              <label>Subtitle</label>
              <textarea rows="2" value={galleryHeader.subtitle} onChange={(e) => setGalleryHeader({ ...galleryHeader, subtitle: e.target.value })} />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <button
                className="btn btn-primary"
                onClick={() => { setGallery((prev) => [
                    ...prev,
                    { id: Date.now(), title: 'New Office Photo', photoUrl: '' },
                  ]); notify('Added: Gallery Item'); }}
              >
                + Add Gallery Item
              </button>
            </div>
            {gallery.map((g) => (
              <div key={g.id} className="card">
                <label>Caption / Title</label>
                <input
                  value={g.title}
                  onChange={(e) => setGallery((prev) => prev.map((x) => (x.id === g.id ? { ...x, title: e.target.value } : x)))}
                />
                <label>Description</label>
                <textarea
                  rows="2"
                  value={g.desc || ''}
                  placeholder="Description shown when user clicks this workspace photo"
                  onChange={(e) => setGallery((prev) => prev.map((x) => (x.id === g.id ? { ...x, desc: e.target.value } : x)))}
                />
                {g.photoUrl && (
                  <img src={g.photoUrl} alt={g.title} style={{ width: '240px', height: '160px', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.75rem' }} />
                )}
                <label>Upload Office / Team Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => setGallery((prev) => prev.map((x) => (x.id === g.id ? { ...x, photoUrl: url } : x))))}
                />
                <button
                  className="btn btn-secondary"
                  onClick={() => { setGallery((prev) => prev.filter((x) => x.id !== g.id)); notify('Removed: Gallery Item'); }}
                >
                  Remove
                </button>
              </div>
            ))}
          </>
        )}
        {tab === 'footer' && (
          <>
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Brand &amp; Header Logo</h3>
              {brandFooter.logoUrl && (
                <img src={brandFooter.logoUrl} alt="Brand Logo" style={{ maxHeight: '64px', marginBottom: '0.75rem', objectFit: 'contain' }} />
              )}
              <label>Upload Logo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e.target.files?.[0], (url) => setBrandFooter({ ...brandFooter, logoUrl: url }))}
              />
              <label>Brand Name</label>
              <input value={brandFooter.brandName} onChange={(e) => setBrandFooter({ ...brandFooter, brandName: e.target.value })} />
              <label>Brand Subtitle</label>
              <input value={brandFooter.brandSub} onChange={(e) => setBrandFooter({ ...brandFooter, brandSub: e.target.value })} />
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Footer &amp; SEBI Disclaimer</h3>
              <label>Footer Description</label>
              <textarea rows="2" value={brandFooter.footerDesc} onChange={(e) => setBrandFooter({ ...brandFooter, footerDesc: e.target.value })} />
              <label>Footer Telephone</label>
              <input value={brandFooter.footerPhone} onChange={(e) => setBrandFooter({ ...brandFooter, footerPhone: e.target.value })} />
              <label>Footer Location</label>
              <input value={brandFooter.footerLocation} onChange={(e) => setBrandFooter({ ...brandFooter, footerLocation: e.target.value })} />
              <label>Mandatory SEBI Disclaimer</label>
              <textarea rows="4" value={brandFooter.disclaimer} onChange={(e) => setBrandFooter({ ...brandFooter, disclaimer: e.target.value })} />
              <label>Copyright Text</label>
              <input value={brandFooter.copyright} onChange={(e) => setBrandFooter({ ...brandFooter, copyright: e.target.value })} />
            </div>
          </>
        )}
        </div>
      </div>
    </div>
  );
}
