import { useEffect, useState } from 'react';
import { applyTextSize, readTextSize, TEXT_SIZE_KEY } from '../../lib/textSize.js';

export default function TextSizeControl() {
  const [size, setSize] = useState(() => readTextSize());
  const [error, setError] = useState('');
  useEffect(() => {
    function sync(event) { if (event.key === TEXT_SIZE_KEY || event.key === null) { const next = readTextSize(); setSize(next); applyTextSize(next, document.documentElement); } }
    window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync);
  }, []);
  function choose(next) {
    setSize(next); applyTextSize(next, document.documentElement);
    try { localStorage.setItem(TEXT_SIZE_KEY, next); setError(''); }
    catch { setError('Text size changed for this visit. Your browser could not save it.'); }
  }
  return <div><div role="group" aria-label="Text size" className="flex flex-wrap items-center gap-2"><span>Text size</span>{[['small', 'A−', 'Smaller text'], ['normal', 'A', 'Default text size'], ['large', 'A+', 'Larger text']].map(([value, label, name]) => <button key={value} type="button" aria-label={name} aria-pressed={size === value} onClick={() => choose(value)} className={`min-h-11 min-w-11 rounded-control border px-3 font-semibold ${size === value ? 'border-white bg-primary text-white' : 'border-outline bg-surface text-white'}`}>{label}</button>)}</div>{error && <p role="status" className="mt-2">{error}</p>}</div>;
}
