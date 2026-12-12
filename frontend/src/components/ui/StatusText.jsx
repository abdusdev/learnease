import { Group, Text } from '@mantine/core';
import { CheckCircle2, CircleDashed, CircleX, LoaderCircle } from 'lucide-react';
const icons = { complete: CheckCircle2, incomplete: CircleDashed, absent: CircleX, loading: LoaderCircle };
export default function StatusText({ state = 'incomplete', children, ...props }) { const Icon = icons[state] || CircleDashed; return <Group component="p" gap="xs" wrap="nowrap" {...props}><Icon size={18} style={{ flexShrink: 0 }} aria-hidden="true" /><Text component="span" size="sm">{children}</Text></Group>; }