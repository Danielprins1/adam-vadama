import { useEffect, useRef } from 'react';

type Props = { open: boolean; title: string; body: string; confirm: string; cancel: string; onConfirm: () => void; onClose: () => void };

/** In-page confirmation dialog (native confirm() is blocked in some frames). */
export function ConfirmDialog({ open, title, body, confirm, cancel, onConfirm, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="dialog" onClose={onClose} onCancel={onClose} aria-labelledby="dlg-t">
      <h2 id="dlg-t" className="h3">{title}</h2>
      <p className="muted">{body}</p>
      <div className="dialog__row">
        <button className="btn btn--ghost" onClick={onClose}>{cancel}</button>
        <button className="btn btn--danger" onClick={() => { onConfirm(); onClose(); }}>{confirm}</button>
      </div>
    </dialog>
  );
}
