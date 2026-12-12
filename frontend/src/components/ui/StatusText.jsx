import { CheckCircle2, CircleDashed, CircleX, LoaderCircle } from "lucide-react";

const icons = { complete: CheckCircle2, incomplete: CircleDashed, absent: CircleX, loading: LoaderCircle };

// The authored text conveys the state even when colour or the decorative icon is unavailable.
export default function StatusText({ state = "incomplete", children, className = "", ...props }) {
  const Icon = icons[state] || CircleDashed;
  return <p className={`flex items-center gap-2 ${className}`} {...props}><Icon size={20} className="shrink-0" aria-hidden="true" />{children}</p>;
}
