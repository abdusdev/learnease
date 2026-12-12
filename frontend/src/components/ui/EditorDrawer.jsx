import { Drawer } from '@mantine/core';
export default function EditorDrawer({ opened, onClose, title, children }) {
  return <Drawer opened={opened} onClose={onClose} title={title} position="right" size="md" keepMounted styles={{ body: { padding: 'var(--mantine-spacing-lg)' }, title: { fontWeight: 650 } }}>{children}</Drawer>;
}