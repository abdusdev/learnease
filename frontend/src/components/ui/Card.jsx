export default function Card({ as = "section", className = "", children, ...props }) {
  const Element = as;
  return <Element className={`rounded-panel border border-slate-700 bg-surface p-page shadow-lg ${className}`} {...props}>{children}</Element>;
}
