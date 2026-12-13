import { useState } from 'react';
import { Box, Divider, Group, Radio, Stack, Text, Title } from '@mantine/core';
import { Plus, CheckCircle2 } from 'lucide-react';
import FormField from '../../../components/ui/FormField.jsx';
import Button from '../../../components/ui/Button.jsx';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
import { newQuestion } from '../lib/courseDraft.js';

export default function QuizEditor({ questions, onChange, errors }) {
  const [removing, setRemoving] = useState(null);
  function update(index, change) { onChange(questions.map((question, i) => i === index ? { ...question, ...change } : question)); }
  function removeOption(index, optionIndex) {
    const question = questions[index];
    const correctIndex = question.correctIndex === optionIndex ? null : question.correctIndex > optionIndex ? question.correctIndex - 1 : question.correctIndex;
    update(index, { options: question.options.filter((_, i) => i !== optionIndex), correctIndex });
  }
  return <Stack gap="lg"><Text size="sm" c="dimmed">Add 1–10 questions. Each needs 2–4 different answers and one correct answer. Students pass at 60%.</Text>{errors.quiz && <Text role="alert" c="red.8">{errors.quiz}</Text>}{questions.map((question, index) => {
    const key = `quiz.${index}`;
    return <Stack component="fieldset" key={question.id} gap="md" p={0} py="lg" style={{ minWidth: 0, border: 0, borderBottom: '1px solid var(--le-border)' }}><Text component="legend" fw={600}>Question {index + 1}</Text><Group justify="flex-end"><Button variant="danger" aria-label={`Remove question ${index + 1}`} onClick={() => setRemoving(question.id)}>Remove question</Button></Group><FormField label="Question text" value={question.question} onChange={event => update(index, { question: event.target.value })} error={errors[`${key}.question`]} maxLength={300} required />{errors[`${key}.id`] && <Text role="alert" c="red.8">Remove this question and add it again.</Text>}{errors[`${key}.options`] && <Text role="alert" c="red.8">{errors[`${key}.options`]}</Text>}
      {question.options.map((option, optionIndex) => <Group key={optionIndex} align="flex-start" wrap="nowrap"><Box style={{ flex: 1, minWidth: 0 }}><FormField label={`Option ${optionIndex + 1}`} value={option} maxLength={200} required error={errors[`${key}.options.${optionIndex}`]} onChange={event => update(index, { options: question.options.map((value, i) => i === optionIndex ? event.target.value : value) })} /></Box><Button variant="subtle" mt={28} disabled={question.options.length <= 2} aria-label={`Remove option ${optionIndex + 1} from question ${index + 1}`} onClick={() => removeOption(index, optionIndex)}>Remove</Button></Group>)}
      <div><Button variant="secondary" disabled={question.options.length >= 4} aria-label={`Add option to question ${index + 1}`} onClick={() => update(index, { options: [...question.options, ''] })}>Add option</Button></div>
      <Radio.Group label="Correct answer" value={Number.isInteger(question.correctIndex) ? String(question.correctIndex) : ''} onChange={value => update(index, { correctIndex: Number(value) })} error={errors[`${key}.correctIndex`]}><Stack gap="sm" mt="sm">{question.options.map((option, optionIndex) => <Radio key={optionIndex} value={String(optionIndex)} label={`Option ${optionIndex + 1}: ${option.trim() || 'Not entered'}`} aria-invalid={Boolean(errors[`${key}.correctIndex`])} styles={{ body: { minHeight: 44, alignItems: 'center' }, label: { cursor: 'pointer', overflowWrap: 'anywhere' } }} />)}</Stack></Radio.Group>
      <FormField as="textarea" rows={2} label="Explanation (optional)" value={question.explanation} onChange={event => update(index, { explanation: event.target.value })} maxLength={500} error={errors[`${key}.explanation`]} hint="Students see this after submitting their answers." />
    </Stack>;
  })}<div><Button variant="secondary" leftSection={<Plus size={18} aria-hidden="true" />} disabled={questions.length >= 10} onClick={() => onChange([...questions, newQuestion()])}>Add question</Button></div><ConfirmDialog open={removing !== null} title="Remove question?" description="This removes the question and its answers from your draft." confirmLabel="Remove question" cancelLabel="Keep question" confirmVariant="danger" onCancel={() => setRemoving(null)} onConfirm={() => { onChange(questions.filter(question => question.id !== removing)); setRemoving(null); }} /></Stack>;
}

export function QuizPreview({ questions }) {
  return <Box component="section"><Title order={3} mb="sm">Course quiz · {questions.length} {questions.length === 1 ? 'question' : 'questions'}</Title><Text size="sm" c="dimmed" mb="md">Students need at least 60% to pass.</Text><Stack gap="lg">{questions.map((question, index) => <Box key={question.id}><Text fw={600}>{index + 1}. {question.question}</Text><Stack gap="xs" my="sm">{question.options.map((option, optionIndex) => <Group key={optionIndex} gap={6} wrap="nowrap">{question.correctIndex === optionIndex && <CheckCircle2 size={16} aria-hidden="true" />}<Text size="sm" style={{ overflowWrap: 'anywhere' }}>{option}{question.correctIndex === optionIndex ? ' — Correct answer' : ''}</Text></Group>)}</Stack>{question.explanation && <Text size="sm" c="dimmed">{question.explanation}</Text>}<Divider mt="md" /></Box>)}</Stack></Box>;
}