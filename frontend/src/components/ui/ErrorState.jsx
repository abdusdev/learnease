import { AlertCircle } from "lucide-react";
import Button from "./Button.jsx";

export default function ErrorState({ message, onRetry, retryLabel = "Try again" }) {
  return <div role="alert" className="my-4 rounded-panel border border-red-300 bg-surface p-page"><div className="flex items-start gap-3"><AlertCircle className="shrink-0 text-red-200" aria-hidden="true" /><p className="text-slate-100">{message}</p></div>{onRetry && <Button variant="secondary" className="mt-4" onClick={onRetry}>{retryLabel}</Button>}</div>;
}
