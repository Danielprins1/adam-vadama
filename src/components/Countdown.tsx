import { useEffect, useState } from 'react';
import { Plane } from 'lucide-react';
import { TRIP } from '../data/trip';
import { FLIGHTS } from '../data/prep';
import { now, tripPhase } from '../lib/time';
import { tr } from '../i18n';

const pad = (n: number) => String(n).padStart(2, '0');
const WINDOW_DAYS = 60; // the little plane starts its journey 60 days before departure

/** Split-flap card: remounts on every new value, which plays the flip. */
function Flap({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div className={`flap ${accent ? 'flap--accent' : ''}`}>
      <span className="flap__card" aria-hidden>
        <span key={value} className="flap__num num">{value}</span>
        <span className="flap__seam" />
      </span>
      <span className="flap__lab">{label}</span>
    </div>
  );
}

/**
 * Departure countdown: big typographic date, split-flap counters that flip
 * as they change, and a plane that creeps from AMS to TLV as the day nears.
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
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  const progress = phase === 'before' ? Math.min(1, Math.max(0, 1 - diff / (WINDOW_DAYS * 864e5))) : 1;
  const out = FLIGHTS.out;

  return (
    <section className="cd2" aria-labelledby="cd-label">
      <p id="cd-label" className="cd2__eyebrow">
        {phase === 'before' ? tr('Vertrek over') : phase === 'during' ? tr('De reis is begonnen') : tr('De reis is afgelopen')}
      </p>

      <div className="cd2__row">
        <p className="cd2__date" aria-label={tr('27 december')}>
          <span className="cd2__day num">27</span>
          <span className="cd2__mon">DEC</span>
        </p>
        {phase === 'before' ? (
          <div className="cd2__flaps" aria-hidden>
            <Flap value={String(d)} label={d === 1 ? tr('dag') : tr('dagen')} accent />
            <Flap value={pad(h)} label={tr('uur')} />
            <Flap value={pad(m)} label={tr('min')} />
            <Flap value={pad(s)} label={tr('sec')} />
          </div>
        ) : (
          <p className="cd2__state">{phase === 'during' ? tr('Veel plezier! Volg het programma in de agenda.') : tr('Bedankt voor het meereizen.')}</p>
        )}
      </div>

      <div className="route" style={{ '--prog': progress } as React.CSSProperties}>
        <span className="route__end"><strong>{out.from}</strong><span className="num">{out.dep}</span></span>
        <span className="route__track" aria-hidden>
          <span className="route__done" />
          <span className="route__plane"><Plane size={20} strokeWidth={2} /></span>
        </span>
        <span className="route__end route__end--to"><strong>{out.to}</strong><span>{out.no}</span></span>
      </div>

      <p className="sr-only" aria-live="polite">
        {phase === 'before' ? tr('Nog {d} dagen en {h} uur tot vertrek van vlucht {no} om {dep}', { d, h, no: out.no, dep: out.dep }) : ''}
      </p>
    </section>
  );
}
