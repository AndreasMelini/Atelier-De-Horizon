import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

const NAV_LINKS = [
  { href: '#het-ambacht', label: 'Over ons' },
  { href: '#mogelijkheden', label: 'Mogelijkheden' },
  { href: '#dubbel-glas', label: 'Dubbel glas' },
  { href: '#galerij', label: 'Panelen' },
  { href: '#contact', label: 'Contact' },
];

export function HorizonLogo({ size = 38 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="logo-svg"
    >
      {/* Colored cathedral glass panes inspired by Atelier De Horizon's original emblem */}
      <rect x="17" y="4" width="11" height="11" fill="#FACC15" fillOpacity="0.92" />
      <rect x="6" y="16" width="10" height="11" fill="#EF4444" fillOpacity="0.9" />
      <rect x="17" y="16" width="11" height="11" fill="#2563EB" fillOpacity="0.92" />
      <rect x="29" y="16" width="12" height="11" fill="#9333EA" fillOpacity="0.88" />
      <rect x="17" y="28" width="11" height="11" fill="#16A34A" fillOpacity="0.92" />
      {/* Lead came lines */}
      <path
        d="M16.5 2V44M28.5 2V44M2 15.5H46M2 27.5H46"
        stroke="#1C1917"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <rect
        x="5"
        y="3"
        width="37"
        height="37"
        rx="2"
        stroke="#D6B27A"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" onClick={() => setMenuOpen(false)}>
          <HorizonLogo size={36} />
          <div className="navbar__brand-text">
            <span className="navbar__title">Atelier De Horizon</span>
            <span className="navbar__sub">Glas in lood • Utrecht</span>
          </div>
        </a>

        <nav className="navbar__links" aria-label="Hoofdnavigatie">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href={SITE_INFO.phoneHref} className="navbar__phone">
            <Phone size={15} />
            <span>{SITE_INFO.phone}</span>
          </a>
          <a href="#contact" className="btn btn--amber btn--sm">
            Gratis offerte
          </a>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Sluit menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="navbar__mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn--amber"
            style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
            onClick={() => setMenuOpen(false)}
          >
            Vrijblijvende offerte aanvragen
          </a>
        </div>
      )}
    </header>
  );
}
