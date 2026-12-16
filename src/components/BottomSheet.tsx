import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { t, tr } from '../i18n';

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  header: React.ReactNode;
  children: React.ReactNode;
};

type Snap = 'mid' | 'full';

/** Sheet heights in px: `full` almost fills the screen, `mid` leaves the calendar visible. */
function useHeights() {
  const get = () => {
    const vh = window.visualViewport?.height ?? window.innerHeight;
    const full = Math.round(vh - 56);
    return { full, mid: Math.min(Math.round(vh * 0.56), 560, full) };
  };
  const [h, setH] = useState(get);
  useEffect(() => {
    const on = () => setH(get());
    addEventListener('resize', on);
    window.visualViewport?.addEventListener('resize', on);
    return () => { removeEventListener('resize', on); window.visualViewport?.removeEventListener('resize', on); };
  }, []);
  return h;
}

/**
 * Non-modal bottom sheet with two snap points: the page behind (day selection)
 * stays usable in the middle position; drag up (or tap the handle) to expand
 * to nearly full screen, drag down to shrink or close. Esc closes.
 */
export function BottomSheet({ open, onClose, labelledBy, header, children }: Props) {
  const { full, mid } = useHeights();
  const [snap, setSnap] = useState<Snap>('mid');
  const [dy, setDy] = useState(0);
  const drag = useRef<{ y: number; t: number; moved: boolean; onHandle: boolean } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => { if (!open) setSnap('mid'); }, [open]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);

  // The sheet is always `full` tall; the snap point is an offset from the bottom.
  const base = snap === 'full' ? 0 : full - mid;
  const offset = Math.max(0, base + dy);

  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button:not(.sheet__handle-btn), a, [role=tab]')) return;
    suppressClick.current = false;
    drag.current = { y: e.clientY, t: performance.now(), moved: false, onHandle: !!(e.target as HTMLElement).closest('.sheet__handle-btn') };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const d = e.clientY - drag.current.y;
    if (Math.abs(d) > 4) drag.current.moved = true;
    // rubber-band above the top snap point
    setDy(base + d < 0 ? -base + (base + d) * 0.2 : d);
  };
  const up = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const d = e.clientY - drag.current.y;
    const v = d / Math.max(1, performance.now() - drag.current.t); // px/ms, + = down
    const { moved, onHandle } = drag.current;
    drag.current = null;
    setDy(0);
    // swallow the click the browser may fire right after this gesture
    suppressClick.current = true;
    setTimeout(() => { suppressClick.current = false; }, 80);
    if (!moved) {
      // pointer capture retargets the click, so a tap on the handle is handled here
      if (onHandle) setSnap((s) => (s === 'full' ? 'mid' : 'full'));
      return;
    }
    const pos = base + d; // offset from fully open
    if (snap === 'full') {
      if (pos > full - mid + 110) onClose();
      else if (v > 0.6 || pos > (full - mid) * 0.5) setSnap('mid');
    } else {
      if (v < -0.4 || d < -60) setSnap('full');
      else if (v > 0.6 || d > 110) onClose();
    }
  };

  const toggle = () => {
    if (suppressClick.current) { suppressClick.current = false; return; }
    setSnap((s) => (s === 'full' ? 'mid' : 'full'));
  };

  return (
    <div
      className={`sheet glass-sheet ${open ? 'is-open' : ''} ${dy ? 'is-drag' : ''} ${snap === 'full' ? 'is-full' : ''}`}
      role="dialog"
      aria-modal="false"
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      inert={!open}
      style={{ height: full, '--off': `${base}px`, transform: open ? `translateY(${offset}px)` : undefined } as React.CSSProperties}
    >
      <div className="sheet__grab" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <button className="sheet__handle-btn" onClick={toggle} aria-label={snap === 'full' ? tr('Paneel verkleinen') : tr('Paneel vergroten')} aria-expanded={snap === 'full'}>
          <span className="sheet__handle" aria-hidden />
        </button>
        <div className="sheet__head">
          {header}
          <button className="icon-btn" onClick={onClose} aria-label={t('common.close')}>
            <X size={20} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
      </div>
      <div className="sheet__body">{children}</div>
    </div>
  );
}
