import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items }) {
  return <nav aria-label="Breadcrumbs" className="mx-auto mb-6 max-w-7xl text-sm text-muted">
    <ol className="flex flex-wrap items-center gap-2">
      {items.map((item, index) => <li key={`${item.label}-${index}`} className="flex min-h-11 items-center gap-2">
        {index > 0 && <ChevronRight size={16} aria-hidden="true" />}
        {item.to && index < items.length - 1
          ? <Link to={item.to} className="inline-flex min-h-11 min-w-11 items-center rounded px-1 underline underline-offset-4">{item.label}</Link>
          : <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>}
      </li>)}
    </ol>
  </nav>;
}
