import { useRef, useState } from "react";

export default function useValidatedForm(initialValues, validate, onSave) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState("");
  const pending = useRef(false);
  const reset = () => { setValues(initialValues); setErrors({}); setAttempted(false); setSaveError(""); };
  const change = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };
  const submit = async (event) => {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const nextErrors = validate(values);
    setAttempted(true);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { requestAnimationFrame(() => form.querySelector('[aria-invalid="true"]')?.focus()); return; }
    pending.current = true;
    setBusy(true);
    setSaveError("");
    try {
      const clean = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, typeof value === "string" ? value.trim() : value]));
      if (await onSave(clean) === false) setSaveError("Your changes were not saved. Check your connection and try again; your entries are still here.");
      else reset();
    } catch {
      setSaveError("Your changes were not saved. Check your connection and try again; your entries are still here.");
    } finally { pending.current = false; setBusy(false); }
  };
  return { values, errors, busy, saveError, change, submit, reset };
}
