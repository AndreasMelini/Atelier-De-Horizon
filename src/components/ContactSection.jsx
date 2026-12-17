import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, Send, Compass } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    naam: '',
    telefoon: '',
    email: '',
    dienst: 'Restauratie / herzetting',
    bericht: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section section--atelier">
      <div className="container">
        <div className="contact-grid">
          {/* Left: Authentic contact info */}
          <div className="contact-info section-header--light">
            <span className="section-kicker">Contact &amp; Werkgebied</span>
            <h2 className="section-title">
              Vrijblijvend <em>kennismaken</em> of een offerte aanvragen?
            </h2>
            <p className="contact-info__lead">
              Meer weten? Bel vrijblijvend voor een afspraak of informatie.{' '}
              <strong>Een offerte voor het werk is kosteloos en wij berekenen ook geen voorrijkosten.</strong>
            </p>

            <div className="contact-cards">
              <a href={SITE_INFO.phoneHref} className="contact-item">
                <div className="contact-item__icon">
                  <Phone size={19} />
                </div>
                <div>
                  <span className="contact-item__label">Telefoon</span>
                  <strong className="contact-item__val">{SITE_INFO.phone}</strong>
                </div>
              </a>

              <a href={SITE_INFO.emailHref} className="contact-item">
                <div className="contact-item__icon">
                  <Mail size={19} />
                </div>
                <div>
                  <span className="contact-item__label">E-mail</span>
                  <strong className="contact-item__val">{SITE_INFO.email}</strong>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-item__icon">
                  <MapPin size={19} />
                </div>
                <div>
                  <span className="contact-item__label">Atelieradres</span>
                  <strong className="contact-item__val">
                    {SITE_INFO.address}, {SITE_INFO.postalCity}
                  </strong>
                  <span className="contact-item__sub">Wijk Tuindorp — Utrecht</span>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-item__icon">
                  <Compass size={19} />
                </div>
                <div>
                  <span className="contact-item__label">Werkterrein</span>
                  <strong className="contact-item__val">{SITE_INFO.serviceArea}</strong>
                  <span className="contact-item__sub">Vriendelijke groet, {SITE_INFO.owner}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Quote Request Form */}
          <div className="contact-form-card">
            {submitted ? (
              <div className="form-success">
                <div className="form-success__icon">
                  <CheckCircle2 size={36} />
                </div>
                <h3>Aanvraag klaar voor verzending</h3>
                <p>
                  Bedankt, <strong>{formState.naam || 'bezoeker'}</strong>! In deze interactieve demo
                  is uw aanvraag voor <em>{formState.dienst}</em> verwerkt. Neem voor direct contact
                  gerust telefonisch contact op via{' '}
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phone}</a>.
                </p>
                <button
                  type="button"
                  className="btn btn--amber"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({
                      naam: '',
                      telefoon: '',
                      email: '',
                      dienst: 'Restauratie / herzetting',
                      bericht: '',
                    });
                  }}
                >
                  Nieuw bericht opstellen
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <h3 className="contact-form__title">Kosteloze offerte aanvragen</h3>
                <p className="contact-form__sub">
                  Geen voorrijkosten • Utrecht &amp; omliggende gemeenten
                </p>

                <div className="form-group">
                  <label htmlFor="naam">Naam</label>
                  <input
                    id="naam"
                    type="text"
                    required
                    placeholder="Uw naam"
                    value={formState.naam}
                    onChange={(e) => setFormState({ ...formState, naam: e.target.value })}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="telefoon">Telefoonnummer</label>
                    <input
                      id="telefoon"
                      type="tel"
                      placeholder="06-12345678"
                      value={formState.telefoon}
                      onChange={(e) => setFormState({ ...formState, telefoon: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">E-mailadres</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="naam@voorbeeld.nl"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="dienst">Waar kunnen wij u mee helpen?</label>
                  <select
                    id="dienst"
                    value={formState.dienst}
                    onChange={(e) => setFormState({ ...formState, dienst: e.target.value })}
                  >
                    <option>Restauratie / herzetting</option>
                    <option>Inbouw in dubbel glas</option>
                    <option>Patineren van lood</option>
                    <option>Nieuw ontwerp op maat</option>
                    <option>Algemene vraag / afspraak</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="bericht">Korte omschrijving (bijv. bovenlicht, voordeur, afmeting)</label>
                  <textarea
                    id="bericht"
                    rows={4}
                    required
                    placeholder="Vertel iets over uw ramen of wensen..."
                    value={formState.bericht}
                    onChange={(e) => setFormState({ ...formState, bericht: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn--amber btn--lg" style={{ width: '100%', justifyContent: 'center' }}>
                  <Send size={17} />
                  <span>Vrijblijvende offerte aanvragen</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
