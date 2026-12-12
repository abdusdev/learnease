import { Group } from '@mantine/core';
import { Pencil } from 'lucide-react';
import Button from './Button.jsx';
import DeleteAction from './DeleteAction.jsx';
export default function RowActions({ name, actionLabel, onEdit, onDelete }) {
  return <Group gap="xs" wrap="nowrap">{onEdit && <Button variant="subtle" onClick={onEdit} aria-label={`Edit ${name}`} leftSection={<Pencil size={15} aria-hidden="true" />}>Edit</Button>}<DeleteAction undoable name={name} actionLabel={actionLabel} onDelete={onDelete} /></Group>;
}