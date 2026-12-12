export default function Skeleton({ className = "" }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-control bg-slate-700 motion-reduce:animate-none ${className}`} />;
}
