import { useId } from "react";

export default function FormField({ label, hint, error, id, children, className = "", group = false, ...props }) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const describedBy = [hint && `${fieldId}-hint`, error && `${fieldId}-error`].filter(Boolean).join(" ") || undefined;
  if (group) return <fieldset id={fieldId} aria-invalid={Boolean(error)} aria-describedby={describedBy} className={className} {...props}><legend className="max-w-full px-2 font-semibold [overflow-wrap:anywhere]">{label}</legend>{children}{hint && <p id={`${fieldId}-hint`} className="mt-2 text-sm text-muted">{hint}</p>}{error && <p id={`${fieldId}-error`} role="alert" className="mt-2 text-sm text-red-200">{error}</p>}</fieldset>;
  return <div><label htmlFor={fieldId} className="mb-2 block font-medium text-slate-100">{label}</label><input id={fieldId} className={`form-control ${className}`} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />{children}{hint && <p id={`${fieldId}-hint`} className="mt-1 text-sm text-muted">{hint}</p>}{error && <p id={`${fieldId}-error`} role="alert" className="mt-1 text-sm text-red-200">{error}</p>}</div>;
}
