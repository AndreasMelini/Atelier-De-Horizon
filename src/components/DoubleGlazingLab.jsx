import React, { useState } from 'react';
import { Layers, Sparkles, Clock } from 'lucide-react';

export default function DoubleGlazingLab() {
  const [patinated, setPatinated] = useState(true);

  return (
    <section id="dubbel-glas" className="section section--atelier">
      <div className="container">
        <div className="double-grid">
          {/* Left: Explanation */}
          <div className="double-copy section-header--light">
            <span className="section-kicker">Dubbel glas / isolatieglas</span>
            <h2 className="section-title">
              Glas in lood behouden én <em>warm isoleren</em>
            </h2>
            <p className="double-copy__p">
              Glas-in-loodpanelen zijn van oorsprong enkele beglazing, en tegenwoordig wordt enkel
              glas steeds vaker vervangen door dubbel glas. Het is heel goed mogelijk om uw
              glas-in-loodpanelen in te bouwen in dubbele beglazing.
            </p>
            <p className="double-copy__p">
              Wij prepareren uw panelen volledig op maat, waarna deze door een gespecialiseerd
              glasbedrijf vakkundig in het isolatieglas worden geplaatst.
            </p>

            <div className="double-callout">
              <div className="double-callout__head">
                <Clock size={18} />
                <strong>Belangrijke keuze vooraf: wel of niet patineren?</strong>
              </div>
              <p>
                Nieuwe of opnieuw gezette panelen hebben glimmende solderingen en nieuw, lichtgrijs
                lood. Buiten wordt lood door vocht, wind en lucht vanzelf donkergrijs en nostalgisch.{' '}
                <strong>In dubbel glas vindt deze natuurlijke verkleuring niet plaats</strong> — het
                lood blijft daar altijd als nieuw glimmen, tenzij wij het vooraf voor u{' '}
                <strong>patineren</strong> (met zuur oud maken).
              </p>
            </div>
          </div>

          {/* Right: Interactive Lead Finish Simulator inside Double Glazing */}
          <div className="patina-sim">
            <div className="patina-sim__header">
              <Layers size={18} />
              <span>Bekijk het verschil in dubbel glas</span>
            </div>

            <div className="patina-sim__toggle" role="group" aria-label="Kies loodafwerking">
              <button
                type="button"
                className={`patina-btn ${!patinated ? 'patina-btn--active' : ''}`}
                onClick={() => setPatinated(false)}
              >
                Nieuw glimmend lood
              </button>
              <button
                type="button"
                className={`patina-btn ${patinated ? 'patina-btn--active' : ''}`}
                onClick={() => setPatinated(true)}
              >
                <Sparkles size={14} />
                Gepatineerd (oud gemaakt)
              </button>
            </div>

            {/* Double-glazed cross-section frame */}
            <div className="patina-frame">
              <div className="patina-frame__glass-layer">
                <span className="patina-frame__tag">HR++ Buitenruit • Luchtspouw • Binnenruit</span>

                <svg viewBox="0 0 320 220" className="patina-svg" aria-hidden="true">
                  <rect x="20" y="20" width="85" height="85" fill="#FDE68A" fillOpacity="0.88" />
                  <rect x="115" y="20" width="90" height="85" fill="#93C5FD" fillOpacity="0.82" />
                  <rect x="215" y="20" width="85" height="85" fill="#FCA5A5" fillOpacity="0.85" />
                  <rect x="20" y="115" width="85" height="85" fill="#86EFAC" fillOpacity="0.82" />
                  <rect x="115" y="115" width="90" height="85" fill="#FDBA74" fillOpacity="0.88" />
                  <rect x="215" y="115" width="85" height="85" fill="#D8B4FE" fillOpacity="0.82" />

                  {/* Lead came lines — color & sheen toggle */}
                  <g
                    stroke={patinated ? '#262320' : '#CBD5E1'}
                    strokeWidth="9"
                    strokeLinecap="square"
                    style={{ transition: 'stroke 0.45s ease' }}
                  >
                    <rect x="18" y="18" width="284" height="184" fill="none" />
                    <line x1="110" y1="18" x2="110" y2="202" />
                    <line x1="210" y1="18" x2="210" y2="202" />
                    <line x1="18" y1="110" x2="302" y2="110" />
                  </g>

                  {/* Solder joints highlight */}
                  <g
                    fill={patinated ? '#332E2A' : '#F8FAFC'}
                    style={{ transition: 'fill 0.45s ease' }}
                  >
                    <circle cx="110" cy="110" r="6" />
                    <circle cx="210" cy="110" r="6" />
                    <circle cx="110" cy="18" r="5" />
                    <circle cx="210" cy="18" r="5" />
                    <circle cx="110" cy="202" r="5" />
                    <circle cx="210" cy="202" r="5" />
                  </g>
                </svg>
              </div>

              <div className="patina-frame__caption">
                {patinated ? (
                  <p>
                    <strong>Gepatineerd lood (meest gekozen):</strong> Met zuur donkergrijs/zwart
                    gemaakt voor een warme, authentieke jaren-30 uitstraling in het dubbel glas.
                  </p>
                ) : (
                  <p>
                    <strong>Ongestreken nieuw lood:</strong> Blijft in de afgesloten spouw van dubbel
                    glas blijvend zilverachtig glimmen zonder natuurlijke veroudering.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
