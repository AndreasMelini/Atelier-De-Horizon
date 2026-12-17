import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const DUST_MOTES = [
  { id: 1, left: '34%', top: '34%', size: 2.5, delay: '0s', duration: '10s' },
  { id: 2, left: '46%', top: '44%', size: 3, delay: '1.2s', duration: '12s' },
  { id: 3, left: '58%', top: '28%', size: 2, delay: '0.6s', duration: '9s' },
  { id: 4, left: '66%', top: '38%', size: 3, delay: '2.1s', duration: '11s' },
  { id: 5, left: '42%', top: '56%', size: 2.5, delay: '1.8s', duration: '10.5s' },
];

export default function HeroSunlight() {
  const heroRef = useRef(null);
  // Normalized pointer (-1 to 1), kept subtle so movement is very gentle
  const targetNorm = useRef({ x: 0, y: 0 });
  const [smoothNorm, setSmoothNorm] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let rafId;
    const animate = () => {
      setSmoothNorm((prev) => {
        const dx = targetNorm.current.x - prev.x;
        const dy = targetNorm.current.y - prev.y;
        if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) return prev;
        return {
          x: prev.x + dx * 0.055,
          y: prev.y + dy * 0.055,
        };
      });
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetNorm.current = {
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    };
  };

  const handleMouseLeave = () => {
    targetNorm.current = { x: 0, y: 0 };
  };

  // Subtle angle shift around the natural diagonal rays from the top-right dome (~142deg)
  const beamAngle = 142 - smoothNorm.x * 7 + smoothNorm.y * 4;
  const glowLeft = 36 + smoothNorm.x * 6;
  const glowTop = 52 + smoothNorm.y * 5;

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. Authentic Stained-Glass Skylight Dome Photo */}
      <div className="hero__bg-photo" aria-hidden="true" />
      <div className="hero__bg-scrim" aria-hidden="true" />

      {/* 2. Subtle architectural lead-line hairlines on the left */}
      <div className="hero__arch-lines" aria-hidden="true">
        <span className="arch-line arch-line--v" />
        <span className="arch-line arch-line--h" />
        <span className="arch-line-node" />
      </div>

      {/* 3. Gentle Light Rays shining through the dome, subtly following cursor */}
      <div
        className="hero__light-rig"
        style={{
          left: '74%',
          top: '22%',
          width: '62vw',
          transform: `translate(0, -50%) rotate(${beamAngle}deg)`,
        }}
        aria-hidden="true"
      >
        <div className="hero__light-cone hero__light-cone--warm" />
        <div className="hero__light-cone hero__light-cone--prism" />
      </div>

      {/* 4. Subtle warm glow pool that drifts gently with cursor */}
      <div
        className="hero__cursor-glow"
        style={{
          left: `${glowLeft}%`,
          top: `${glowTop}%`,
        }}
        aria-hidden="true"
      />

      {/* 5. Floating sunlit dust motes */}
      <div className="hero__motes" aria-hidden="true">
        {DUST_MOTES.map((m) => (
          <span
            key={m.id}
            className="mote"
            style={{
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              animationDelay: m.delay,
              animationDuration: m.duration,
            }}
          />
        ))}
      </div>

      {/* 6. Hero Title & Actions */}
      <div className="container hero__content">
        <div className="hero__title-stage">
          <h1 className="hero__title">
            Glas in Lood
            <span className="hero__title-accent">Atelier De Horizon</span>
          </h1>
        </div>

        <p className="hero__subtitle">
          Restauratie, zetwerk, patineren &amp; inbouw in dubbel glas. Wij brengen het originele
          karakter en warme lichtspel terug in uw vooroorlogse woning.
        </p>

        <div className="hero__cta-row">
          <a href="#contact" className="btn btn--amber btn--lg">
            Vrijblijvende offerte aanvragen
          </a>
          <a href="#het-ambacht" className="btn btn--glass btn--lg">
            Ontdek het vakmanschap
            <ArrowDown size={17} />
          </a>
        </div>

        <div className="hero__heritage">
          <span className="hero__heritage-num">15+</span>
          <span className="hero__heritage-text">
            Jaar ambachtelijk
            <br />
            vakmanschap in Utrecht
          </span>
        </div>
      </div>

      <a href="#het-ambacht" className="hero__scroll-mouse" aria-label="Scroll naar beneden">
        <span className="hero__scroll-wheel" />
      </a>
    </section>
  );
}
