export const metadata = {
  title: 'About Us | Spasht Capital Private Limited',
  description: 'Spasht means clear. Learn about Spasht Capital Private Limited, a Mumbai-based investment management firm founded in 2026.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About the Firm</span>
          <h1>Spasht means clear.</h1>
          <p>That one word is the standard we hold ourselves to.</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header" style={{ maxWidth: '780px', marginBottom: '2rem' }}>
            <h2>Who We Are</h2>
            <p style={{ marginBottom: '1.25rem', color: 'var(--slate-700)', fontSize: '1.12rem' }}>
              Spasht Capital is a Mumbai-based investment management firm, founded in 2026 to build long-term, research-led portfolios for sophisticated investors. It is part of the Spasht group of financial services companies.
            </p>
            <p style={{ color: 'var(--slate-700)', fontSize: '1.12rem' }}>
              We are setting up an Alternative Investment Fund under the SEBI (Alternative Investment Funds) Regulations, 2012.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Purpose &amp; Direction</span>
            <h2>Mission and Vision</h2>
          </div>
          <div className="grid-2">
            <div className="mv-card">
              <h3>Mission</h3>
              <p>To grow our investors’ wealth over the long term through rigorous research and honest communication.</p>
            </div>
            <div className="mv-card">
              <h3>Vision</h3>
              <p>To be the most trusted name in Indian investment management for clarity and integrity.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Principles</span>
            <h2>How we work</h2>
          </div>
          <div className="grid-4">
            <div className="card">
              <div className="card-number">01</div>
              <h3>Research before conviction.</h3>
              <p>Every position begins with groundwork on the business, its industry and the people running it.</p>
            </div>
            <div className="card">
              <div className="card-number">02</div>
              <h3>Clarity over complexity.</h3>
              <p>Investors should know what they own, why they own it, and what it costs them.</p>
            </div>
            <div className="card">
              <div className="card-number">03</div>
              <h3>Discipline on risk.</h3>
              <p>We decide in advance what we can lose before we think about what we can make.</p>
            </div>
            <div className="card">
              <div className="card-number">04</div>
              <h3>Alignment.</h3>
              <p>Our own capital will sit alongside our investors’ capital.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
