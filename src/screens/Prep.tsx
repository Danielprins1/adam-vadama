import { useMemo, useState } from 'react';
import { FileText, Plane, RotateCcw, Check, Share, SquarePlus, MoreVertical, MapPin, Phone, Globe } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { Photo } from '../components/Photo';
import { ConfirmDialog } from '../components/Dialog';
import { FORMS, PACKING, PRACTICAL, FLIGHTS, LUGGAGE, STAYS } from '../data/prep';
import { fmtDate } from '../lib/time';
import { useStored } from '../lib/storage';
import { useToast } from '../components/Toast';

export function Forms() {
  const toast = useToast();
  return (
    <div className="page page--sub">
      <PageHeader title="Formulieren" parent="home" eyebrow="Voorbereiding" />
      <p className="lede">Deze formulieren moeten vóór vertrek ingevuld zijn.</p>
      <ul className="list">
        {FORMS.map((f) => (
          <li key={f.id} className="row">
            <span className="row__icon" aria-hidden><FileText size={20} strokeWidth={1.75} /></span>
            <span className="row__main">
              <strong>{f.title}</strong>
              <span className="muted">{f.body}</span>
            </span>
            <button className="status" onClick={() => toast(`${f.title}: de link volgt nog`)}>Link volgt</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TBC = 'Nog te bevestigen';
type Leg = { no: string; from: string; to: string; date: string; dep: string | null; arr: string | null };
function Pass({ dir, leg }: { dir: 'Heenreis' | 'Terugreis'; leg: Leg }) {
  const date = fmtDate(leg.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  return (
    <article className="pass" aria-label={`${dir}, vlucht ${leg.no}, ${date}`}>
      <header className="pass__head">
        <span className="pass__dir"><Plane size={18} strokeWidth={1.75} aria-hidden style={dir === 'Terugreis' ? { transform: 'scaleX(-1)' } : undefined} />{dir}</span>
        <span className="pass__date">{date}</span>
      </header>
      <div className="pass__route">
        <div><span className="pass__code pass__code--on">{leg.from}</span><span className="pass__lab">{leg.from === 'AMS' ? 'Amsterdam' : 'Tel Aviv'}</span></div>
        <span className="pass__line" aria-hidden><Plane size={16} strokeWidth={1.75} /></span>
        <div className="ta-end"><span className="pass__code pass__code--on">{leg.to}</span><span className="pass__lab">{leg.to === 'AMS' ? 'Amsterdam' : 'Tel Aviv'}</span></div>
      </div>
      <div className="pass__tear" aria-hidden />
      <dl className="pass__grid">
        <div><dt>Vlucht</dt><dd className="num">{leg.no} · El Al</dd></div>
        <div><dt>Vertrek</dt><dd className="num">{leg.dep ?? TBC}</dd></div>
        <div><dt>Aankomst</dt><dd className="num">{leg.arr ?? TBC}</dd></div>
        <div><dt>Tijden</dt><dd>Lokale tijd</dd></div>
      </dl>
    </article>
  );
}

export function Flights() {
  const g = FLIGHTS.gather;
  return (
    <div className="page page--sub">
      <PageHeader title="Vluchtgegevens" parent="home" eyebrow="Voorbereiding" />
      <div className="gather">
        <span className="gather__time num">{g.time}</span>
        <span className="gather__txt"><strong>Verzamelen op Schiphol</strong><span className="muted">{g.where}, {fmtDate(g.date, { weekday: 'long', day: 'numeric', month: 'long' })}</span></span>
      </div>
      <div className="passes">
        <Pass dir="Heenreis" leg={FLIGHTS.out} />
        <Pass dir="Terugreis" leg={FLIGHTS.back} />
      </div>
    </div>
  );
}

export function Stays() {
  const d = (x: string) => fmtDate(x, { day: 'numeric', month: 'long' });
  return (
    <div className="page page--sub">
      <PageHeader title="Slaapplekken" parent="home" eyebrow="Voorbereiding" />
      <ul className="stays">
        {STAYS.map((st) => (
          <li key={st.id} className="stay">
            <span className="eyebrow">{d(st.from)} t/m {d(st.to)}</span>
            <h2 className="h3">{st.name}</h2>
            <p className="muted">{st.place}</p>
            <p className="small">{st.address}</p>
            <div className="stay__btns">
              <a className="btn btn--primary" href={st.maps} target="_blank" rel="noopener noreferrer"><MapPin size={18} strokeWidth={1.75} aria-hidden /> Route</a>
              <a className="btn btn--ghost" href={`tel:${st.phone.replace(/[^+\d]/g, '')}`}><Phone size={18} strokeWidth={1.75} aria-hidden /> Bellen</a>
              <a className="btn btn--ghost" href={st.web} target="_blank" rel="noopener noreferrer"><Globe size={18} strokeWidth={1.75} aria-hidden /> Website</a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ALL = PACKING.flatMap((c) => c.items.map((i) => i.id));
export function Packing() {
  const [checked, setChecked] = useStored<string[]>('adama.paklijst.v1', []);
  const [confirm, setConfirm] = useState(false);
  const done = useMemo(() => ALL.filter((id) => checked.includes(id)).length, [checked]);
  const pct = Math.round((done / ALL.length) * 100);
  const toggle = (id: string) => setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div className="page page--sub">
      <PageHeader title="Paklijst" parent="home" eyebrow="Voorbereiding" />
      <div className="pack-hero">
        <Photo k="verrekijkers" className="pack-hero__img" sizes="(min-width: 900px) 640px, 100vw" alt="" eager />
        <div className="pack-hero__meter glass">
          <div className="ring" style={{ '--p': pct } as React.CSSProperties} role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={ALL.length} aria-label="Ingepakt">
            <span className="num">{done}<small>/{ALL.length}</small></span>
          </div>
          <div>
            <strong>{pct === 100 ? 'Alles ingepakt' : 'Ingepakt'}</strong>
            <span className="muted small">{LUGGAGE.text}</span>
          </div>
        </div>
      </div>

      {PACKING.map((cat) => {
        const n = cat.items.filter((i) => checked.includes(i.id)).length;
        return (
          <fieldset key={cat.id} className="pack">
            <legend className="pack__legend"><span className="h3">{cat.title}</span><span className="muted num">{n}/{cat.items.length}</span></legend>
            {cat.items.map((it) => {
              const on = checked.includes(it.id);
              return (
                <label key={it.id} className={`check ${on ? 'is-on' : ''}`}>
                  <input type="checkbox" checked={on} onChange={() => toggle(it.id)} />
                  <span className="check__box" aria-hidden><Check size={16} strokeWidth={2.5} /></span>
                  <span className="check__label">{it.label}{it.note && <span className="check__note">{it.note}</span>}</span>
                </label>
              );
            })}
          </fieldset>
        );
      })}

      <aside className="note">
        <h2 className="h3">Praktisch</h2>
        <ul className="ticks">{PRACTICAL.map((p) => <li key={p}><Check size={18} strokeWidth={2} aria-hidden />{p}</li>)}</ul>
      </aside>

      <button className="btn btn--ghost btn--block" onClick={() => setConfirm(true)} disabled={done === 0}>
        <RotateCcw size={18} strokeWidth={1.75} aria-hidden /> Paklijst resetten
      </button>
      <ConfirmDialog open={confirm} title="Paklijst resetten?" body="Alle vinkjes op dit apparaat worden gewist."
        confirm="Resetten" cancel="Annuleren" onConfirm={() => setChecked([])} onClose={() => setConfirm(false)} />
    </div>
  );
}

export function Install() {
  return (
    <div className="page page--sub">
      <PageHeader title="Op je beginscherm" parent="home" eyebrow="App installeren" />
      <p className="lede">Adam v’Adama werkt als gewone website, maar je kunt hem ook als app op je telefoon zetten.</p>
      <div className="steps2">
        <section className="howto">
          <h2 className="h3">iPhone (Safari)</h2>
          <ol>
            <li><Share size={18} strokeWidth={1.75} aria-hidden /> Tik op <strong>Deel</strong> onderin.</li>
            <li><SquarePlus size={18} strokeWidth={1.75} aria-hidden /> Kies <strong>Zet op beginscherm</strong>.</li>
            <li><Check size={18} strokeWidth={1.75} aria-hidden /> Tik op <strong>Voeg toe</strong>.</li>
          </ol>
        </section>
        <section className="howto">
          <h2 className="h3">Android (Chrome)</h2>
          <ol>
            <li><MoreVertical size={18} strokeWidth={1.75} aria-hidden /> Open het <strong>menu</strong> rechtsboven.</li>
            <li><SquarePlus size={18} strokeWidth={1.75} aria-hidden /> Kies <strong>App installeren</strong> of <strong>Toevoegen aan startscherm</strong>.</li>
            <li><Check size={18} strokeWidth={1.75} aria-hidden /> Bevestig met <strong>Installeren</strong>.</li>
          </ol>
        </section>
      </div>
      <p className="muted small">Installeren werkt alleen via de gepubliceerde HTTPS-versie, niet in een voorbeeldweergave.</p>
    </div>
  );
}
