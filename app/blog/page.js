export const metadata = {
  title: 'Insights & Education | Spasht Capital Private Limited',
  description: 'General educational articles on markets, asset allocation, and how alternative investments work.',
};

export default function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">General Education</span>
          <h1>Insights &amp; Perspectives</h1>
          <p>Educational notes on markets, asset allocation, and how alternative investments work.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            <article className="card">
              <span className="eyebrow">Asset Allocation</span>
              <h3>Understanding Asset Allocation in Long-Term Portfolios</h3>
              <p style={{ marginBottom: '1rem' }}>
                Asset allocation is the primary driver of portfolio behavior over multi-year horizons. Balancing liquidity, growth assets, and capital preservation depends on an investor&apos;s time horizon and risk capacity.
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>General Educational Note</p>
            </article>

            <article className="card">
              <span className="eyebrow">Alternative Investments</span>
              <h3>How Alternative Investments Work in India</h3>
              <p style={{ marginBottom: '1rem' }}>
                Alternative Investment Funds (AIFs) in India are regulated under the SEBI (Alternative Investment Funds) Regulations, 2012. They provide a structured framework for privately pooled investment vehicles.
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>General Educational Note</p>
            </article>

            <article className="card">
              <span className="eyebrow">Markets</span>
              <h3>The Role of Fundamental Research in Public &amp; Private Markets</h3>
              <p style={{ marginBottom: '1rem' }}>
                Evaluating unit economics, industry structure, and management capital allocation decisions helps separate durable businesses from cyclical market narratives.
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)' }}>General Educational Note</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
