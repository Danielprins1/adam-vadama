import { useEffect, useState } from 'react';
import { TRIP } from '../data/trip';
import { now, tripPhase } from '../lib/time';

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Big typographic date + live countdown. Tabular figures and fixed-width
 * slots so nothing shifts as the seconds tick.
 */
export function Countdown() {
  const [t, setT] = useState(now);
  useEffect(() => {
    let id = 0;
    const tick = () => { setT(now()); id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5); };
    tick();
    return () => clearTimeout(id);
  }, []);
  const phase = tripPhase(t);
  const diff = Math.max(0, TRIP.departure() - t);
  const parts = [
    { v: Math.floor(diff / 864e5), l: 'dagen' },
    { v: Math.floor(diff / 36e5) % 24, l: 'uren' },
    { v: Math.floor(diff / 6e4) % 60, l: 'minuten' },
    { v: Math.floor(diff / 1e3) % 60, l: 'seconden' },
  ];
  const label = phase === 'before' ? (TRIP.departureKnown ? 'Vertrek' : 'Vertrekdag') : phase === 'during' ? 'De reis is begonnen' : 'De reis is afgelopen';

  return (
    <section className="cd" aria-labelledby="cd-label">
      <p id="cd-label" className="eyebrow">{label}</p>
      <div className="cd__row">
        <p className="cd__date" aria-label="27 december">
          <span className="cd__day">27</span>
          <span className="cd__mon">DEC</span>
        </p>
        <span className="cd__rule" aria-hidden />
        {phase === 'before' ? (
          <dl className="cd__units" aria-live="off">
            {parts.map((p) => (
              <div key={p.l} className="cd__unit">
                <dt className="sr-only">{p.l}</dt>
                <dd><span className="cd__num">{p.l === 'dagen' ? p.v : pad(p.v)}</span><span className="cd__lab">{p.l}</span></dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="cd__state">{phase === 'during' ? 'Veel plezier — volg het programma in de agenda.' : 'Bedankt voor het meereizen.'}</p>
        )}
      </div>
      {phase === 'before' && !TRIP.departureKnown && (
        <p className="cd__note">Vertrektijd volgt — we tellen af tot het begin van 27 december (Nederlandse tijd).</p>
      )}
      <p className="sr-only" aria-live="polite">{phase === 'before' ? `Nog ${parts[0].v} dagen tot vertrek` : label}</p>
    </section>
  );
}
