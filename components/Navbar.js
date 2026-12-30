'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-logo" onClick={() => setOpen(false)}>
          <span className="brand-name">Spasht Capital</span>
          <span className="brand-sub">Private Limited</span>
        </Link>
        <button
          className="mobile-toggle"
          aria-label="Toggle Navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`}>
          <Link href="/" className={pathname === '/' ? 'active' : ''} onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/about" className={pathname === '/about' ? 'active' : ''} onClick={() => setOpen(false)}>
            About Us
          </Link>
          <Link href="/services" className={pathname === '/services' ? 'active' : ''} onClick={() => setOpen(false)}>
            Services
          </Link>
          <Link href="/team" className={pathname === '/team' ? 'active' : ''} onClick={() => setOpen(false)}>
            Team
          </Link>
          <Link href="/blog" className={pathname === '/blog' ? 'active' : ''} onClick={() => setOpen(false)}>
            Insights
          </Link>
          <Link href="/contact" className="nav-cta" onClick={() => setOpen(false)}>
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
