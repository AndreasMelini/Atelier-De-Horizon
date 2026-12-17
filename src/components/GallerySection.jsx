import React, { useState } from 'react';
import { ZoomIn, X } from 'lucide-react';
import { GALLERY_PANELS } from '../data/siteContent';

const CATEGORIES = ['Alles', 'Restauratie', 'Dubbel Glas', 'Ontwerp op Maat', 'Nieuw & Sierwerk'];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('Alles');
  const [selectedPanel, setSelectedPanel] = useState(null);
  const [brokenIds, setBrokenIds] = useState({});

  const filtered =
    activeCategory === 'Alles'
      ? GALLERY_PANELS
      : GALLERY_PANELS.filter((p) => p.category === activeCategory);

  return (
    <section id="galerij" className="section section--atelier section--atelier-alt">
      <div className="container">
        <div className="section-header section-header--light">
          <span className="section-kicker">Gemaakte panelen De Horizon</span>
          <h2 className="section-title">
            Een greep uit ons <em>atelierwerk</em>
          </h2>
          <p className="section-lead">
            Originele panelen uit de galerij van Atelier De Horizon — van fijne rozetten tot strakke
            bovenlichten voor vooroorlogse Utrechtse woningen.
          </p>
        </div>

        <div className="gallery-filters" role="tablist" aria-label="Filter gemaakte panelen">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`filter-pill ${activeCategory === cat ? 'filter-pill--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filtered.map((panel) => {
            const isBroken = brokenIds[panel.id];
            return (
              <button
                key={panel.id}
                type="button"
                className="gallery-card"
                onClick={() => setSelectedPanel(panel)}
              >
                <div className="gallery-card__media">
                  {!isBroken ? (
                    <img
                      src={panel.src}
                      alt={`${panel.title} — Glas in Lood Atelier De Horizon`}
                      loading="lazy"
                      onError={() => setBrokenIds((prev) => ({ ...prev, [panel.id]: true }))}
                    />
                  ) : (
                    <div className="gallery-card__fallback">
                      <span>Paneel #{panel.id}</span>
                    </div>
                  )}
                  <div className="gallery-card__overlay">
                    <ZoomIn size={22} />
                    <span>Bekijk paneel</span>
                  </div>
                </div>
                <div className="gallery-card__body">
                  <span className="gallery-card__cat">{panel.category}</span>
                  <h3 className="gallery-card__title">{panel.title}</h3>
                  <p className="gallery-card__desc">{panel.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPanel && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPanel.title}
          onClick={() => setSelectedPanel(null)}
        >
          <div className="lightbox__content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              aria-label="Sluiten"
              onClick={() => setSelectedPanel(null)}
            >
              <X size={22} />
            </button>
            <div className="lightbox__img-wrap">
              <img src={selectedPanel.src} alt={selectedPanel.title} />
            </div>
            <div className="lightbox__info">
              <span className="gallery-card__cat">{selectedPanel.category}</span>
              <h3>{selectedPanel.title}</h3>
              <p>{selectedPanel.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
