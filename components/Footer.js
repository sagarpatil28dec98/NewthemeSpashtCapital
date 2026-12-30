import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-name">Spasht Capital Private Limited</div>
            <p>
              A Mumbai-based investment management firm building long-term, research-led portfolios for sophisticated investors.
            </p>
          </div>
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/team">Team</Link></li>
              <li><Link href="/blog">Insights</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+912240053344">+91 22-40053344</a></li>
              <li>Mumbai, India</li>
              <li><Link href="/contact">General Inquiry Form</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-disclaimer">
          Spasht Capital Private Limited [has applied / is applying] to SEBI for registration of an Alternative Investment Fund. Nothing on this website is an offer, invitation or solicitation to subscribe to units of any fund. Any such offer will be made only to eligible investors, privately, through a placement memorandum. Content on this website is general information and is not investment advice.
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 Spasht Capital Private Limited. All rights reserved.</span>
          <span>Mumbai, India</span>
        </div>
      </div>
    </footer>
  );
}
