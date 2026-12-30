import Reveal from '../../components/Reveal';

export const metadata = {
  title: 'Services & Capabilities | Spasht Capital Private Limited',
  description: 'Investment management capabilities and research-led approach at Spasht Capital Private Limited.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Features &amp; Services</span>
          <h1>Investment Management Capabilities</h1>
          <p>Spasht Capital Private Limited focuses on disciplined, research-driven investment management.</p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="grid-3">
            <Reveal delay={0}>
              <div className="card">
                <h3>Fundamental Business Research</h3>
                <p>
                  In-depth primary and secondary research evaluating business models, competitive positioning, industry structure, and management governance.
                </p>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className="card">
                <h3>Long-Term Portfolio Construction</h3>
                <p>
                  Thoughtful capital allocation focused on building concentrated, high-conviction portfolios designed for multi-year compounding.
                </p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="card">
                <h3>Risk Management &amp; Governance</h3>
                <p>
                  Structured downside assessment, continuous position monitoring, and transparent communication with stakeholders.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Why Choose Us</span>
              <h2>How we work</h2>
            </div>
          </Reveal>
          <div className="grid-4">
            <Reveal delay={0}>
              <div className="card">
                <div className="card-number">01</div>
                <h3>Research before conviction.</h3>
                <p>Every position begins with groundwork on the business, its industry and the people running it.</p>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className="card">
                <div className="card-number">02</div>
                <h3>Clarity over complexity.</h3>
                <p>Investors should know what they own, why they own it, and what it costs them.</p>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="card">
                <div className="card-number">03</div>
                <h3>Discipline on risk.</h3>
                <p>We decide in advance what we can lose before we think about what we can make.</p>
              </div>
            </Reveal>
            <Reveal delay={210}>
              <div className="card">
                <div className="card-number">04</div>
                <h3>Alignment.</h3>
                <p>Our own capital will sit alongside our investors’ capital.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
