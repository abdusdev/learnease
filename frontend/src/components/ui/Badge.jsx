export default function Badge({ icon, children }) {
  const Icon = icon;
  return <span className="inline-flex items-center gap-2 rounded-full border border-slate-500 bg-slate-800 px-3 py-1 text-sm text-slate-100">{Icon && <Icon size={16} aria-hidden="true" />}{children}</span>;
}
