import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LOGO_PATHS, LOGO_VIEWBOX, STAR } from '../assets/logo';
import { ease, prefersReducedMotion, tween } from '../lib/motion';
import { t } from '../i18n';

/**
 * Splash: the original JNF logo on white. The Star of David is negative space in
 * the logo; we turn that exact star (reconstructed from the logo's own edges)
 * into a hole in an SVG mask, then scale everything from the star's exact
 * centre until the hole covers the viewport - you travel through the star into
 * the welcome screen that sits underneath.
 */
export function Splash({ onDone }: { onDone: () => void }) {
  const [vp, setVp] = useState({ w: innerWidth, h: innerHeight });
  const group = useRef<SVGGElement>(null);
  const hole = useRef<SVGGElement>(null);
  const star = useRef<SVGPathElement>(null);
  const root = useRef<SVGSVGElement>(null);
  const finished = useRef(false);

  useLayoutEffect(() => {
    const on = () => setVp({ w: innerWidth, h: innerHeight });
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);

  // geometry
  const logoH = Math.min(vp.h * 0.34, 280);
  const s0 = logoH / LOGO_VIEWBOX.h;
  const L = { x: vp.w / 2 - (LOGO_VIEWBOX.w / 2) * s0, y: vp.h / 2 - (LOGO_VIEWBOX.h / 2) * s0 };
  const C = { x: L.x + STAR.cx * s0, y: L.y + STAR.cy * s0 };
  const far = Math.max(...[[0, 0], [vp.w, 0], [0, vp.h], [vp.w, vp.h]].map(([x, y]) => Math.hypot(x - C.x, y - C.y)));
  const inner = (STAR.r / Math.sqrt(3)) * s0; // inradius of the hexagram (to its inner vertices)
  const kMax = (far / inner) * 1.08;
  const tf = (k: number) => `translate(${C.x} ${C.y}) scale(${k}) translate(${-C.x} ${-C.y}) translate(${L.x} ${L.y}) scale(${s0})`;

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  useEffect(() => {
    let cancelled = false;
    const g = group.current!, h = hole.current!, st = star.current!, svg = root.current!;
    const set = (k: number) => { const v = tf(k); g.setAttribute('transform', v); h.setAttribute('transform', v); };
    (async () => {
      if (prefersReducedMotion()) {
        await tween(260, (p) => { svg.style.opacity = String(1 - p); });
        if (!cancelled) finish();
        return;
      }
      // 1 · logo settles in
      await tween(420, (p) => { const e = ease.outCubic(p); svg.style.setProperty('--logo-o', String(e)); set(0.94 + 0.06 * e); });
      if (cancelled) return;
      // 2 · the white star turns transparent: first glimpse of the welcome screen
      await tween(320, (p) => { const v = Math.round(255 * (1 - ease.outCubic(p))); st.setAttribute('fill', `rgb(${v},${v},${v})`); });
      if (cancelled) return;
      // 3 · travel through the star (log-scale zoom feels like constant speed)
      const lk = Math.log(kMax);
      await tween(1150, (p) => set(Math.exp(lk * ease.inOutCubic(p))));
      if (!cancelled) finish();
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="splash" aria-label="Adam v’Adama wordt geladen">
      <svg ref={root} className="splash__svg" width={vp.w} height={vp.h} viewBox={`0 0 ${vp.w} ${vp.h}`} aria-hidden>
        <defs>
          <mask id="starhole" maskUnits="userSpaceOnUse" x="0" y="0" width={vp.w} height={vp.h}>
            <rect width={vp.w} height={vp.h} fill="#fff" />
            <g ref={hole} transform={tf(0.94)}>
              <path ref={star} d={STAR.d} fill="#fff" />
            </g>
          </mask>
        </defs>
        <g mask="url(#starhole)">
          <rect width={vp.w} height={vp.h} fill="var(--bg)" />
          <g ref={group} transform={tf(0.94)} fill="var(--brand)" style={{ opacity: 'var(--logo-o, 0)' }}>
            {Object.entries(LOGO_PATHS).map(([k, d]) => <path key={k} d={d} />)}
          </g>
        </g>
      </svg>
      <button className="splash__skip glass" onClick={finish}>{t('splash.skip')}</button>
    </div>
  );
}
