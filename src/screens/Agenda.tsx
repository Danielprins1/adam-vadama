import { useEffect, useMemo, useRef, useState } from 'react';
import { PartyPopper, Sparkles } from 'lucide-react';
import { AGENDA, type AgendaDay } from '../data/agenda';
import { TRIP, TRIP_DAYS } from '../data/trip';
import { AGENDA_ICONS } from '../components/Icons';
import { BottomSheet } from '../components/BottomSheet';
import { layoutDay, fmtDuration } from '../lib/timeline';
import { dayKey, fmtDate, now, tripPhase } from '../lib/time';
import { useMedia } from '../lib/useMedia';
import { tr, intlLocale, getLocale } from '../i18n';

const WEEKDAYS = () => (getLocale() === 'en' ? ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] : ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za']); // week begint op zondag
const MONTHS = [{ y: 2026, m: 12 }, { y: 2027, m: 1 }];
const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

function initialDay() {
  if (tripPhase() === 'during') {
    const k = dayKey(now(), TRIP.destZone);
    if (TRIP_DAYS.includes(k)) return k;
  }
  return TRIP.firstDay;
}

function Month({ y, m, selected, today, onPick }: { y: number; m: number; selected: string; today: string; onPick: (d: string) => void }) {
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const title = new Intl.DateTimeFormat(intlLocale(), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, 1)));
  return (
    <section className="month" aria-label={title}>
      <h2 className="month__title">{title}</h2>
      <div className="month__grid" role="grid">
        <div role="row" className="month__row month__row--head">
          {WEEKDAYS().map((w) => <span key={w} role="columnheader" className="month__wd">{w}</span>)}
        </div>
        {Array.from({ length: Math.ceil(cells.length / 7) }, (_, r) => (
          <div role="row" className="month__row" key={r}>
            {cells.slice(r * 7, r * 7 + 7).concat(Array(Math.max(0, 7 - cells.slice(r * 7, r * 7 + 7).length)).fill(null)).map((d, c) => {
              if (d == null) return <span key={c} role="gridcell" className="day day--empty" />;
              const k = iso(y, m, d);
              const inTrip = TRIP_DAYS.includes(k);
              const fest = AGENDA.find((a) => a.date === k)?.festive;
              const label = fmtDate(k, { weekday: 'long', day: 'numeric', month: 'long' });
              if (!inTrip) return <span key={c} role="gridcell" aria-disabled="true" className="day day--off">{d}</span>;
              const on = k === selected;
              return (
                <span role="gridcell" key={c} className="day-cell">
                  <button className={`day ${on ? 'is-on' : ''} ${k === today ? 'is-today' : ''}`} aria-pressed={on} aria-label={label + (fest ? (fest === 'oud' ? tr(', oudejaarsavond') : tr(', nieuwjaarsdag')) : '')} onClick={() => onPick(k)}>
                    {d}
                    {fest && <span className="day__fest" aria-hidden>{fest === 'oud' ? <PartyPopper size={11} strokeWidth={2} /> : <Sparkles size={11} strokeWidth={2} />}</span>}
                  </button>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

function DayStrip({ selected, onPick }: { selected: string; onPick: (d: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current, b = el?.querySelector<HTMLElement>('.is-on');
    if (el && b) el.scrollTo({ left: b.offsetLeft - el.clientWidth / 2 + b.offsetWidth / 2 });
  }, [selected]);
  return (
    <div className="strip" ref={ref} role="tablist" aria-label={tr('Reisdagen')}>
      {TRIP_DAYS.map((d, i) => (
        <button key={d} role="tab" aria-selected={d === selected} className={`strip__day ${d === selected ? 'is-on' : ''}`} onClick={() => onPick(d)}>
          <span className="strip__wd">{fmtDate(d, { weekday: 'short' })}</span>
          <span className="strip__n num">{Number(d.slice(8))}</span>
          <span className="sr-only">{tr('Dag {n}', { n: i + 1 })}</span>
        </button>
      ))}
    </div>
  );
}

function Timeline({ day }: { day: AgendaDay }) {
  const blocks = useMemo(() => layoutDay(day.items), [day]);
  return (
    <>
      <ol className="tl" aria-label={tr('Programma')}>
        {blocks.map((b, i) => {
          const Icon = AGENDA_ICONS[b.item.icon];
          if (b.type === 'span') {
            return (
              <li key={i} className="tl__row tl__row--span" style={{ height: b.h }}>
                <span className="tl__time tl__time--span num"><time>{b.item.start}</time><time>{b.item.end}</time></span>
                <span className="tl__rail"><span className="tl__cap"><Icon size={18} strokeWidth={1.75} aria-hidden /></span></span>
                <span className="tl__body">
                  <strong>{tr(b.item.title)}</strong>
                  <span className="muted small">{tr(b.item.label)} · {fmtDuration(b.minutes!)}</span>
                </span>
              </li>
            );
          }
          return (
            <li key={i} className={`tl__row ${b.type === 'open' ? 'tl__row--part' : ''}`} style={{ minHeight: b.h }}>
              <span className={`tl__time ${b.type === 'open' ? 'tl__time--part' : 'num'}`}>{tr(b.item.label)}</span>
              <span className="tl__rail"><span className={`tl__dot ${b.type === 'open' ? 'tl__dot--open' : ''}`}><Icon size={18} strokeWidth={1.75} aria-hidden /></span></span>
              <span className="tl__body"><strong>{tr(b.item.title)}</strong></span>
            </li>
          );
        })}
      </ol>
    </>
  );
}

export function Agenda() {
  const wide = useMedia('(min-width: 960px)');
  const [sel, setSel] = useState(initialDay);
  const [open, setOpen] = useState(true);
  const today = dayKey(now(), TRIP.destZone);
  const day = AGENDA.find((d) => d.date === sel)!;
  const idx = TRIP_DAYS.indexOf(sel);
  const pick = (d: string) => { setSel(d); setOpen(true); };

  const header = (
    <div className="dayhead">
      <p className="eyebrow">{tr('Dag {n}', { n: idx + 1 })} · {fmtDate(sel, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h2 id="day-title" className="h2">{tr(day.title)}</h2>
    </div>
  );
  const body = (<><DayStrip selected={sel} onPick={pick} /><Timeline day={day} /></>);

  return (
    <div className="page page--agenda">
      <header className="pagehead">
        <p className="eyebrow">{tr('27 dec - 3 jan')}</p>
        <h1 className="h1">{tr('Agenda')}</h1>
      </header>
      <div className="agenda">
        <div className="agenda__cal">
          {MONTHS.map((mm) => <Month key={mm.m} {...mm} selected={sel} today={today} onPick={pick} />)}
          {!wide && !open && <button className="btn btn--primary" onClick={() => setOpen(true)}>{tr('Toon planning van dag {n}', { n: idx + 1 })}</button>}
        </div>
        {wide ? (
          <section className="daypanel" aria-labelledby="day-title">{header}{body}</section>
        ) : (
          <BottomSheet open={open} onClose={() => setOpen(false)} labelledBy="day-title" header={header}>{body}</BottomSheet>
        )}
      </div>
    </div>
  );
}
