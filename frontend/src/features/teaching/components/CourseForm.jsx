import { useRef, useState } from 'react';
import FormField from '../../../components/ui/FormField.jsx';
import Button from '../../../components/ui/Button.jsx';
import ConfirmDialog from '../../../components/ui/ConfirmDialog.jsx';
import SyllabusList from '../../courses/components/SyllabusList.jsx';
import useUnsavedChanges from '../../../hooks/useUnsavedChanges.js';
import { draftToCourse, moveLesson, newCourseDraft, newLesson, validateCourseDraft } from '../lib/courseDraft.js';

export default function CourseForm({ user, onPublish }) {
  const [draft, setDraft] = useState(newCourseDraft);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [preview, setPreview] = useState(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [removeIndex, setRemoveIndex] = useState(null);
  const pending = useRef(false);
  const formRef = useRef(null);
  const previewRef = useRef(null);
  const dirty = Boolean(draft.title || draft.description || draft.image || draft.lessons.some(lesson => lesson.chapter || lesson.title || lesson.url || lesson.minutes));
  const leave = useUnsavedChanges(dirty && !busy);
  function update(next) { setDraft(next); setPreview(null); if (attempted) setErrors(validateCourseDraft(next)); }
  function change(field, value) { update({ ...draft, [field]: value }); }
  function changeLesson(index, field, value) { change('lessons', draft.lessons.map((lesson, i) => i === index ? { ...lesson, [field]: value } : lesson)); }
  function showPreview(event) {
    event.preventDefault();
    const next = validateCourseDraft(draft); setErrors(next); setAttempted(true);
    if (Object.keys(next).length) { requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus()); return; }
    setImageFailed(false); setPreview(draftToCourse(draft, user));
    requestAnimationFrame(() => previewRef.current?.focus());
  }
  async function publish() {
    if (pending.current || !preview || Object.keys(validateCourseDraft(draft)).length) return;
    pending.current = true; setBusy(true); setError('');
    try { await onPublish(preview); setDraft(newCourseDraft()); setPreview(null); setAttempted(false); setErrors({}); }
    catch { setError('Your course was not published. Check your connection and try again. Your entries are still here.'); }
    finally { pending.current = false; setBusy(false); }
  }
  const field = (name, label, props = {}) => <FormField label={label} value={draft[name]} onChange={event => change(name, event.target.value)} error={errors[name]} disabled={busy} {...props} />;
  return <section aria-labelledby="course-form-title" className="mt-8">
    <h2 id="course-form-title" className="mb-4 text-2xl font-bold">Create a course</h2>
    {preview ? <section ref={previewRef} tabIndex={-1} aria-label="Course preview" className="space-y-4 rounded-panel border border-slate-600 p-page">
      <h3 className="text-xl font-bold">Preview: {preview.courseTitle}</h3>
      {imageFailed ? <p role="status" className="text-muted">The image could not be loaded. Go back to editing to check its link.</p> : <img src={preview.img} alt={`${preview.courseTitle} course`} className="h-44 w-full rounded object-cover" onError={() => setImageFailed(true)} />}
      <p className="text-muted">{preview.category} · {preview.level} · {preview.instructor}</p><p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{preview.courseDescription}</p>
      <SyllabusList course={preview} />
      {error && <p role="alert" className="text-red-200">{error}</p>}
      <div className="flex flex-wrap gap-3"><Button variant="secondary" disabled={busy} onClick={() => { setPreview(null); requestAnimationFrame(() => formRef.current?.querySelector('input')?.focus()); }}>Back to editing</Button>{onPublish && <Button disabled={busy} onClick={publish}>{busy ? 'Publishing…' : 'Publish course'}</Button>}</div>
      {!onPublish && <p className="text-muted">This is a preview. Your course has not been published.</p>}
    </section> : <form ref={formRef} onSubmit={showPreview} noValidate className="max-w-3xl space-y-5" aria-busy={busy}>
      {field('title', 'Course title', { maxLength: 120, required: true })}
      {field('description', 'Description', { as: 'textarea', rows: 4, maxLength: 3000, required: true })}
      {field('category', 'Category', { maxLength: 60, required: true })}
      {field('level', 'Level', { as: 'select', children: ['Beginner', 'Intermediate', 'Advanced'].map(level => <option key={level}>{level}</option>) })}
      {field('image', 'Image link', { type: 'url', hint: 'Use a full https link to an image you have permission to use.', required: true })}
      <h3 className="text-xl font-semibold">Lessons</h3><p className="text-muted">Lessons play in this order. Consecutive lessons with the same chapter name appear together.</p>
      {errors.lessons && <p role="alert">{errors.lessons}</p>}
      {draft.lessons.map((lesson, index) => <fieldset key={lesson.id} className="space-y-4 rounded-panel border border-slate-600 p-4"><legend className="px-2 font-bold">Lesson {index + 1}</legend>
        {[[ 'chapter', 'Chapter name', { hint: 'Use the same name for lessons that belong together.' } ], ['title', 'Lesson title', {}], ['url', 'YouTube link', { type: 'url', hint: 'Copy the video link from YouTube. Use a watch or youtu.be link.' }], ['minutes', 'Duration in minutes', { type: 'number', min: 0.01, max: 1440, step: 'any', hint: 'For 1 minute 30 seconds, enter 1.5.' }]].map(([name, label, props]) => <FormField key={name} label={label} value={lesson[name]} onChange={event => changeLesson(index, name, event.target.value)} error={errors[`${index}.${name}`]} required {...props} />)}
        <div className="flex flex-wrap gap-3"><Button variant="secondary" disabled={index === 0} onClick={() => change('lessons', moveLesson(draft.lessons, index, -1))} aria-label={`Move lesson ${index + 1} up`}>Move up</Button><Button variant="secondary" disabled={index === draft.lessons.length - 1} onClick={() => change('lessons', moveLesson(draft.lessons, index, 1))} aria-label={`Move lesson ${index + 1} down`}>Move down</Button><Button variant="danger" onClick={() => setRemoveIndex(index)} aria-label={`Remove lesson ${index + 1}`}>Remove</Button></div>
      </fieldset>)}
      <div className="flex flex-wrap gap-3"><Button variant="secondary" disabled={draft.lessons.length >= 50} onClick={() => change('lessons', [...draft.lessons, newLesson()])}>Add lesson</Button><Button type="submit">Preview course</Button></div>
    </form>}
    <ConfirmDialog open={removeIndex !== null} title="Remove lesson?" description="This removes this lesson from your draft." confirmLabel="Remove lesson" cancelLabel="Keep lesson" confirmVariant="danger" onCancel={() => setRemoveIndex(null)} onConfirm={() => { change('lessons', draft.lessons.filter((_, i) => i !== removeIndex)); setRemoveIndex(null); }} />
    <ConfirmDialog open={leave.blocked} title="Leave your course draft?" description="Your unsaved entries will be lost." confirmLabel="Leave draft" cancelLabel="Keep editing" onCancel={leave.stay} onConfirm={leave.leave} />
  </section>;
}
