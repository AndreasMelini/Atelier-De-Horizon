import React, { useState } from 'react';
import { Sparkles, Home, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function CraftStory() {
  const [glassType, setGlassType] = useState('antiek');

  return (
    <section id="het-ambacht" className="section section--atelier">
      <div className="section__ambient-light" aria-hidden="true" />
      <div className="container">
        <div className="section-header section-header--light">
          <span className="section-kicker">Wie zijn wij &amp; wat doen wij</span>
          <h2 className="section-title">
            Originele details van uw woning <em>vakkundig behouden</em>
          </h2>
          <p className="section-lead">
            Atelier De Horizon houdt zich al meer dan 15 jaar vakbekwaam bezig met het maken en
            restaureren van glas-in-loodpanelen voor particuliere woonhuizen in Utrecht en omstreken.
          </p>
        </div>

        <div className="story-grid">
          {/* Left column: Dark lead-framed story cards */}
          <div className="story-cards">
            <article className="story-card lead-box">
              <div className="story-card__icon story-card__icon--amber">
                <Home size={20} />
              </div>
              <div>
                <h3>Waarom glas in lood ramen?</h3>
                <p>
                  Een groot deel van de woonhuizen die gebouwd zijn voor de Tweede Wereldoorlog zijn
                  voorzien van glas in lood — met name in bovenlichten, voordeuren, schuifdeuren en
                  kamerdeuren. Deze originele details bepalen de ziel én de waarde van uw woning.
                </p>
              </div>
            </article>

            <article className="story-card lead-box">
              <div className="story-card__icon story-card__icon--ruby">
                <AlertTriangle size={20} />
              </div>
              <div>
                <h3>Na 60 tot 70 jaar raakt het lood vermoeid</h3>
                <p>
                  Originele panelen zitten vaak al tientallen jaren op hun plek zonder onderhoud. Het
                  lood raakt versleten, solderingen breken en de waterafdichting droogt uit, waardoor
                  het paneel gammel en slap wordt. Ook eerdere noodreparaties doen het raam vaak geen
                  goed.
                </p>
              </div>
            </article>

            <article className="story-card lead-box">
              <div className="story-card__icon story-card__icon--emerald">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <h3>Volledig herzet, net zo mooi als vroeger</h3>
                <p>
                  Wij verwijderen oude gammele panelen zorgvuldig, halen ze uit elkaar en zetten ze
                  vakkundig opnieuw in het lood. Ontbrekende panelen maken wij exact bij, zodat uw
                  ramen weer generaties lang meegaan.
                </p>
              </div>
            </article>
          </div>

          {/* Right column: Double-framed Interactive Cathedral Glass Showcase */}
          <div className="glass-lab lead-frame">
            <div className="glass-lab__header">
              <Sparkles size={17} />
              <span>Het Glas — Interactieve Vergelijking</span>
            </div>

            <div className="glass-lab__tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={glassType === 'antiek'}
                className={`glass-tab ${glassType === 'antiek' ? 'glass-tab--active' : ''}`}
                onClick={() => setGlassType('antiek')}
              >
                Mondgeblazen Antiek Kathedraalglas
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={glassType === 'machinaal'}
                className={`glass-tab ${glassType === 'machinaal' ? 'glass-tab--active' : ''}`}
                onClick={() => setGlassType('machinaal')}
              >
                Machinaal Glas
              </button>
            </div>

            <div
              className={`glass-lab__preview ${
                glassType === 'antiek' ? 'glass-lab__preview--antiek' : 'glass-lab__preview--machinaal'
              }`}
            >
              {/* SVG turbulence filter for authentic rippled cathedral glass */}
              <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
                <defs>
                  <filter id="cathedralRipple">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.035 0.055"
                      numOctaves="3"
                      seed="7"
                      result="noise"
                    />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" />
                  </filter>
                </defs>
              </svg>

              <div className="glass-lab__panes">
                <div className="pane pane--1" />
                <div className="pane pane--2" />
                <div className="pane pane--3" />
                <div className="pane pane--4" />
              </div>
              <div className="glass-lab__badge">
                {glassType === 'antiek' ? 'Authentiek & Levendig' : 'Beperkte uitstraling'}
              </div>
            </div>

            <div className="glass-lab__copy">
              {glassType === 'antiek' ? (
                <>
                  <h4>Levendig licht, luchtbelletjes &amp; tientallen kleuren</h4>
                  <p>
                    Dit glas is aan één zijde licht gebobbeld, wel lichtdoorlatend maar niet
                    doorzichtig. Omdat het nog steeds op ambachtelijke wijze wordt mondgeblazen — met
                    kleine luchtbelletjes, streepjes en subtiele onregelmatigheden — heeft nieuw
                    kathedraalglas exact dezelfde unieke uitstraling als het originele oude glas.
                  </p>
                </>
              ) : (
                <>
                  <h4>Vlak en uniform, maar mist het historische karakter</h4>
                  <p>
                    Kathedraalglas wordt ook machinaal vervaardigd in een beperkt aantal kleuren. Dit
                    machinale glas is echter te vlak en mist de diepte, helderheid en authentieke
                    lichtbreking van oud vooroorlogs glas. Daarom werken wij vrijwel uitsluitend met
                    mondgeblazen antiek kathedraalglas.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
