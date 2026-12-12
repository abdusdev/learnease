import { useEffect, useId, useRef } from "react";
import Button from "./Button.jsx";

export default function ConfirmDialog({ open, title, description, onConfirm, onCancel, confirmLabel = "Leave quiz", cancelLabel = "Stay on quiz", confirmVariant = "secondary", busy = false, busyLabel = "Working… Please wait.", error = "", children, confirmForm }) {
  const ref = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!open) { if (dialog.open) dialog.close(); return; }
    const previous = document.activeElement;
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); if (previous?.isConnected && previous !== document.body) previous.focus(); else document.getElementById('main-content')?.focus({ preventScroll: true }); };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    if (busy) ref.current.focus();
    else if (document.activeElement === ref.current) ref.current.querySelector("button:not([disabled])")?.focus();
  }, [open, busy]);
  const containFocus = (event) => {
    if (event.key !== "Tab") return;
    const buttons = [...ref.current.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]')].filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);
    const first = buttons[0];
    const last = buttons.at(-1);
    if (!first) { event.preventDefault(); ref.current.focus(); return; }
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  };
  return <dialog ref={ref} tabIndex={-1} aria-busy={busy} aria-labelledby={titleId} aria-describedby={descriptionId} onKeyDown={containFocus} onCancel={(event) => { event.preventDefault(); if (!busy) onCancel(); }} className="m-auto w-[calc(100%_-_2rem)] max-w-md rounded-panel border border-slate-500 bg-surface p-6 text-white shadow-xl backdrop:bg-black/70">
    <h2 id={titleId} className="mb-3 text-2xl font-bold">{title}</h2><p id={descriptionId} className="mb-6 text-muted">{description}</p>
    {children}
    {error && <p role="alert" className="mb-4 text-red-200">{error}</p>}
    {busy && <p role="status" className="mb-4 text-muted">{busyLabel}</p>}
    <div className="flex flex-wrap gap-3">{cancelLabel !== null && <Button autoFocus={!children} disabled={busy} onClick={onCancel}>{cancelLabel}</Button>}<Button variant={confirmVariant} disabled={busy} type={confirmForm ? "submit" : "button"} form={confirmForm} onClick={confirmForm ? undefined : onConfirm}>{confirmLabel}</Button></div>
  </dialog>;
}
