import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { t } from '../i18n';

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  header: React.ReactNode;
  children: React.ReactNode;
};

/**
 * Non-modal bottom sheet: the page behind (day selection) stays usable.
 * Drag the handle/header down to close, Esc closes, close button for everyone.
 */
export function BottomSheet({ open, onClose, labelledBy, header, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [dy, setDy] = useState(0);
  const drag = useRef<{ y: number; t: number; id: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);

  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button, a, [role=tab]')) return;
    drag.current = { y: e.clientY, t: performance.now(), id: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    setDy(Math.max(0, e.clientY - drag.current.y) * 1 + Math.min(0, e.clientY - drag.current.y) * 0.15);
  };
  const up = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const d = e.clientY - drag.current.y;
    const v = d / (performance.now() - drag.current.t);
    drag.current = null;
    setDy(0);
    if (d > 110 || v > 0.6) onClose();
  };

  return (
    <div
      ref={ref}
      className={`sheet ${open ? 'is-open' : ''} ${dy ? 'is-drag' : ''}`}
      role="dialog"
      aria-modal="false"
      aria-labelledby={labelledBy}
      aria-hidden={!open}
      inert={!open}
      style={dy ? { transform: `translateY(${dy}px)` } : undefined}
    >
      <div className="sheet__grab" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <span className="sheet__handle" aria-hidden />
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
