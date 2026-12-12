import { useEffect, useState } from 'react';
import { Button, Group, Text, Stack } from '@mantine/core';
import { applyTextSize, readTextSize, TEXT_SIZE_KEY } from '../../lib/textSize.js';
export default function TextSizeControl() {
  const [size, setSize] = useState(() => readTextSize()); const [error, setError] = useState('');
  useEffect(() => { function sync(event) { if (event.key === TEXT_SIZE_KEY || event.key === null) { const next = readTextSize(); setSize(next); applyTextSize(next, document.documentElement); } } window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync); }, []);
  function choose(next) { setSize(next); applyTextSize(next, document.documentElement); try { localStorage.setItem(TEXT_SIZE_KEY, next); setError(''); } catch { setError('Changed for this visit. Your browser could not save it.'); } }
  return <Stack gap={4}><Text size="xs" c="dimmed">Text size</Text><Group gap={4} role="group" aria-label="Text size">{[['small', 'A−', 'Smaller text'], ['normal', 'A', 'Default text size'], ['large', 'A+', 'Larger text']].map(([value, label, name]) => <Button key={value} variant={size === value ? 'light' : 'default'} px="sm" aria-label={name} aria-pressed={size === value} onClick={() => choose(value)}>{label}</Button>)}</Group>{error && <Text role="status" size="xs">{error}</Text>}</Stack>;
}