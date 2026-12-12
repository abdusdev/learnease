import { useId } from 'react';
import { Box, Input, NativeSelect, Text, Textarea, TextInput } from '@mantine/core';
export default function FormField({ label, hint, error, id, children, className, group = false, as = 'input', inputRef, ...props }) {
  const generatedId = useId(); const fieldId = id || generatedId;
  if (group) return <Box component="fieldset" id={fieldId} aria-invalid={Boolean(error)} aria-describedby={error ? `${fieldId}-error` : undefined} className={className} p="lg" style={{ border: '1px solid var(--le-border)', borderRadius: 'var(--mantine-radius-md)', minWidth: 0 }} {...props}><Box component="legend" px="xs" fw={600}>{label}</Box>{children}{hint && <Text size="sm" c="dimmed" mt="xs">{hint}</Text>}{error && <Text id={`${fieldId}-error`} role="alert" c="red.8" size="sm" mt="xs">{error}</Text>}</Box>;
  const shared = { id: fieldId, label, description: hint, error, className, ref: inputRef, inputWrapperOrder: ['label', 'input', 'description', 'error'], ...props };
  if (props.type === 'file') return <Input.Wrapper id={fieldId} label={label} description={hint} error={error} required={props.required}><input id={fieldId} ref={inputRef} className="file-control" aria-invalid={Boolean(error)} aria-describedby={[hint && `${fieldId}-description`, error && `${fieldId}-error`].filter(Boolean).join(' ') || undefined} {...props} /></Input.Wrapper>;
  if (as === 'select') return <NativeSelect {...shared}>{children}</NativeSelect>;
  if (as === 'textarea') return <Textarea {...shared}>{children}</Textarea>;
  return <TextInput {...shared}>{children}</TextInput>;
}