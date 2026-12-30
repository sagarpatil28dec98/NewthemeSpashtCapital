import Reveal from '../../components/Reveal';

export const metadata = {
  title: 'Founding Team | Spasht Capital Private Limited',
  description: 'Meet the founding directors of Spasht Capital Private Limited in Mumbai.',
};

export default function TeamPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Leadership</span>
          <h1>Founding Team</h1>
          <p>Spasht Capital Private Limited is led by its founding directors.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <Reveal delay={0}>
              <div className="team-card">
                <div className="team-photo-wrap">
                  <img
                    src="/images/siddhant-karnawat.jpg"
                    alt="Siddhant Karnawat — Founder and Director"
                    className="team-photo"
                  />
                </div>
                <div className="team-info">
                  <div className="team-role">Founder and Director</div>
                  <h3>Siddhant Karnawat</h3>
                  <p>
                    Founder and Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className="team-card">
                <div className="team-photo-wrap">
                  <img
                    src="/images/vedant-karnawat.jpg"
                    alt="Vedant Pankaj Karnawat — Director"
                    className="team-photo"
                  />
                </div>
                <div className="team-info">
                  <div className="team-role">Director</div>
                  <h3>Vedant Pankaj Karnawat</h3>
                  <p>
                    Director at Spasht Capital Private Limited. Background, experience, and qualifications profile to be updated.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Workspace</span>
              <h2>Office &amp; Environment</h2>
              <p>A glimpse into our Mumbai office and collaborative research environment.</p>
            </div>
          </Reveal>
          <div className="gallery-grid">
            <Reveal delay={0}>
              <div className="gallery-item">
                <img src="/images/office-mumbai.jpg" alt="Spasht Capital Mumbai Office" />
                <div className="gallery-overlay">
                  <div className="gallery-caption">Mumbai Office</div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={70}>
              <div className="gallery-item">
                <img src="/images/office-library.jpg" alt="Research Library" />
                <div className="gallery-overlay">
                  <div className="gallery-caption">Research Library</div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="gallery-item">
                <img src="/images/office-boardroom.jpg" alt="Team and Boardroom" />
                <div className="gallery-overlay">
                  <div className="gallery-caption">Team &amp; Boardroom</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
