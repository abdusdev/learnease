import { Search } from "lucide-react";
import Card from "./Card.jsx";

export default function EmptyState({ title, description, action }) {
  return <Card role="status" className="my-6 text-center"><Search className="mx-auto mb-4 text-blue-300" size={32} aria-hidden="true" /><h2 className="text-xl font-semibold">{title}</h2><p className="mx-auto mt-2 max-w-xl text-muted">{description}</p>{action && <div className="mt-4">{action}</div>}</Card>;
}
