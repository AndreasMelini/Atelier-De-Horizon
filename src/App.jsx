import React from 'react';
import Navbar, { HorizonLogo } from './components/Navbar';
import HeroSunlight from './components/HeroSunlight';
import CraftStory from './components/CraftStory';
import ServicesGrid from './components/ServicesGrid';
import DoubleGlazingLab from './components/DoubleGlazingLab';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import { SITE_INFO } from './data/siteContent';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <HeroSunlight />
        <CraftStory />
        <ServicesGrid />
        <DoubleGlazingLab />
        <GallerySection />
        <ContactSection />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <HorizonLogo size={30} />
            <div>
              <strong>{SITE_INFO.name}</strong>
              <span>
                {SITE_INFO.address} • {SITE_INFO.postalCity}
              </span>
            </div>
          </div>
          <div className="footer__meta">
            <span>{SITE_INFO.owner}</span>
            <span>•</span>
            <a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a>
            <span>•</span>
            <a href={SITE_INFO.emailHref}>{SITE_INFO.email}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
