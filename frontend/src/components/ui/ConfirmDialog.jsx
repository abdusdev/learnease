import { useEffect, useId, useRef } from "react";
import Button from "./Button.jsx";

export default function ConfirmDialog({ open, title, description, onConfirm, onCancel, confirmLabel = "Leave quiz", cancelLabel = "Stay on quiz" }) {
  const ref = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!open) { if (dialog.open) dialog.close(); return; }
    const previous = document.activeElement;
    if (!dialog.open) dialog.showModal();
    return () => { if (dialog.open) dialog.close(); if (previous?.isConnected) previous.focus(); };
  }, [open]);
  const containFocus = (event) => {
    if (event.key !== "Tab") return;
    const buttons = [...ref.current.querySelectorAll("button:not([disabled])")];
    const first = buttons[0];
    const last = buttons.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  };
  return <dialog ref={ref} aria-labelledby={titleId} aria-describedby={descriptionId} onKeyDown={containFocus} onCancel={(event) => { event.preventDefault(); onCancel(); }} className="m-auto w-[calc(100%_-_2rem)] max-w-md rounded-panel border border-slate-500 bg-surface p-6 text-white shadow-xl backdrop:bg-black/70">
    <h2 id={titleId} className="mb-3 text-2xl font-bold">{title}</h2><p id={descriptionId} className="mb-6 text-muted">{description}</p>
    <div className="flex flex-wrap gap-3"><Button autoFocus onClick={onCancel}>{cancelLabel}</Button><Button variant="secondary" onClick={onConfirm}>{confirmLabel}</Button></div>
  </dialog>;
}
