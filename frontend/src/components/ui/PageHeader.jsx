export default function PageHeader({ title, description, action }) {
  return <header className="mb-8 flex flex-wrap items-start justify-between gap-4"><div><h1 className="text-page-title font-bold text-white">{title}</h1>{description && <p className="mt-2 max-w-2xl text-muted">{description}</p>}</div>{action}</header>;
}
