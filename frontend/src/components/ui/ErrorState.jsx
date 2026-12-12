import { Alert, Stack } from '@mantine/core';
import { AlertCircle } from 'lucide-react';
import Button from './Button.jsx';
export default function ErrorState({ message, onRetry, retryLabel = 'Try again' }) {
  return <Alert color="red" variant="light" icon={<AlertCircle size={20} aria-hidden="true" />} role="alert" my="md"><Stack gap="sm"><span>{message}</span>{onRetry && <div><Button variant="secondary" onClick={onRetry}>{retryLabel}</Button></div>}</Stack></Alert>;
}