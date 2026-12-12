import { useEffect, useId, useRef } from 'react';
import { Group, Modal, Stack, Text } from '@mantine/core';
import Button from './Button.jsx';
export default function ConfirmDialog({ open, title, description, onConfirm, onCancel, confirmLabel = 'Leave quiz', cancelLabel = 'Stay on quiz', confirmVariant = 'secondary', busy = false, busyLabel = 'Working… Please wait.', error = '', children, confirmForm }) {
  const descriptionId = useId(); const previous = useRef(null); const content = useRef(null);
  useEffect(() => { if (open) previous.current = document.activeElement; }, [open]);
  useEffect(() => { if (open && busy) content.current?.focus(); }, [open, busy]);
  function recoverFocus() { if (!previous.current?.isConnected || previous.current === document.body) document.getElementById('main-content')?.focus({ preventScroll: true }); }
  return <Modal opened={open} onClose={() => { if (!busy) onCancel(); }} title={title} withCloseButton={false} closeOnClickOutside={!busy} closeOnEscape={!busy} aria-describedby={descriptionId} onExitTransitionEnd={recoverFocus} size="md">
    <Stack ref={content} tabIndex={-1} gap="lg" aria-busy={busy}><Text id={descriptionId} c="dimmed">{description}</Text>{children}{error && <Text c="red.8" role="alert">{error}</Text>}{busy && <Text role="status">{busyLabel}</Text>}<Group gap="sm">{cancelLabel !== null && <Button data-autofocus={!children || undefined} disabled={busy} onClick={onCancel} variant="secondary">{cancelLabel}</Button>}<Button variant={confirmVariant} disabled={busy} type={confirmForm ? 'submit' : 'button'} form={confirmForm} onClick={confirmForm ? undefined : onConfirm}>{confirmLabel}</Button></Group></Stack>
  </Modal>;
}