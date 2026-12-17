import React from 'react';
import { Hammer, Droplets, Layers, PenTool } from 'lucide-react';
import { SERVICES } from '../data/siteContent';

const ICONS = {
  restauratie: Hammer,
  patineren: Droplets,
  'dubbel-glas': Layers,
  ontwerp: PenTool,
};

export default function ServicesGrid() {
  return (
    <section id="mogelijkheden" className="section section--atelier section--atelier-alt">
      <div className="container">
        <div className="section-header section-header--light">
          <span className="section-kicker">Mogelijkheden</span>
          <h2 className="section-title">
            Van zorgvuldige <em>restauratie</em> tot maatwerk ontwerp
          </h2>
          <p className="section-lead">
            Elk paneel krijgt bij ons de aandacht van een ambachtelijk atelier: duurzaam gezet,
            strak gesoldeerd en perfect passend bij uw woning.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id] || Hammer;
            return (
              <article
                key={service.id}
                className="service-card lead-frame"
                style={{
                  '--card-accent': service.accent,
                  '--card-glow': service.glow,
                }}
              >
                <div className="service-card__media">
                  <img
                    src={service.image}
                    alt={`${service.title} — Atelier De Horizon`}
                    loading="lazy"
                  />
                </div>

                <div className="service-card__body">
                  <div className="service-card__head">
                    <div className="service-card__title-row">
                      <Icon size={19} className="service-card__icon-inline" />
                      <h3 className="service-card__title">{service.title}</h3>
                    </div>
                    <span className="service-card__lead-dot" />
                  </div>

                  <p className="service-card__summary">{service.summary}</p>

                  <ul className="service-card__list">
                    {service.details.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
