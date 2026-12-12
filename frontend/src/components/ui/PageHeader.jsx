export default function PageHeader({ title, description, action, level = 1 }) {
  const Heading = level === 2 ? "h2" : "h1";
  return <header className="mb-8 flex flex-wrap items-start justify-between gap-4"><div><Heading className={`${level === 2 ? "text-2xl" : "text-page-title"} font-bold text-white`}>{title}</Heading>{description && <p className="mt-2 max-w-2xl text-muted">{description}</p>}</div>{action}</header>;
}
