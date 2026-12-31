'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const DEFAULT_FOOTER = {
  brandName: 'Spasht Capital',
  brandSub: 'Private Limited',
  footerDesc: 'A Mumbai-based investment management firm building long-term, research-led portfolios for sophisticated investors.',
  footerPhone: '+91 22-40053344',
  footerLocation: 'Mumbai, India',
  disclaimer:
    'Spasht Capital Private Limited [has applied / is applying] to SEBI for registration of an Alternative Investment Fund. Nothing on this website is an offer, invitation or solicitation to subscribe to units of any fund. Any such offer will be made only to eligible investors, privately, through a placement memorandum. Content on this website is general information and is not investment advice.',
  copyright: '© 2026 Spasht Capital Private Limited. All rights reserved.',
};

export default function Footer() {
  const [footer, setFooter] = useState(DEFAULT_FOOTER);

  useEffect(() => {
    fetch('/api/content', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.brandFooter) setFooter((prev) => ({ ...prev, ...data.brandFooter }));
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-name">
              {footer.brandName} {footer.brandSub}
            </div>
            <p>{footer.footerDesc}</p>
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
              <li><a href={`tel:${footer.footerPhone.replace(/\s+/g, '')}`}>{footer.footerPhone}</a></li>
              <li>{footer.footerLocation}</li>
              <li><Link href="/contact">General Inquiry Form</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-disclaimer">{footer.disclaimer}</div>

        <div className="footer-bottom">
          <span>{footer.copyright}</span>
          <span>{footer.footerLocation}</span>
        </div>
      </div>
    </footer>
  );
}
