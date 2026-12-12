import { useRef, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { File, FileText, UploadCloud } from "lucide-react";
import { toast } from "react-toastify";
import { getUploads, uploadFile, deleteUpload } from "../../../services/upload.service.js";
import Card from "../../../components/ui/Card.jsx";
import FormField from "../../../components/ui/FormField.jsx";
import Button from "../../../components/ui/Button.jsx";
import { fileSizeLabel, fileTypeLabel } from "../lib/fileDetails.js";
import SubmitButton from "../../../components/ui/SubmitButton.jsx";
import DeleteAction from "../../../components/ui/DeleteAction.jsx";
import { FILE_ACCEPT, FILE_HINT, validateFile } from "../lib/fileValidation.js";
import useRemoteList from "../../../hooks/useRemoteList.js";
import ListFeedback from "../../../components/ui/ListFeedback.jsx";
import { readRecord, requestError } from "../../../lib/api.js";

const FIELDS = ["_id", "name", "url"];
function safeFileUrl(value) {
  try { const url = new URL(value); return ["http:", "https:"].includes(url.protocol) ? url.href : null; } catch { return null; }
}

function UploadContent({ user }) {
  const list = useRemoteList(getUploads, user?.id, FIELDS);
  const files = list.data;
  const setFiles = list.setData;
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(null);
  const [dragging, setDragging] = useState(false);
  const pending = useRef(false);
  const fileInput = useRef(null);
  const chooseFile = (files, dropped = false) => {
    if (pending.current) return;
    setSaveError("");
    if (files.length > 1) { setError("Choose one file at a time."); return; }
    const file = files[0] || null;
    setSelectedFile(file);
    setError(file ? validateFile(file) : "");
    if (dropped && fileInput.current) {
      try { const transfer = new DataTransfer(); if (file) transfer.items.add(file); fileInput.current.files = transfer.files; }
      catch { fileInput.current.value = ""; }
    }
  };
  const handleUpload = async (event) => {
    event.preventDefault();
    if (pending.current || !user) return;
    const message = validateFile(selectedFile);
    setError(message);
    if (message) { fileInput.current?.focus(); return; }
    pending.current = true;
    setLoading(true);
    setProgress({ percent: null, phase: "uploading" });
    setSaveError("");
    const body = new FormData();
    body.append("file", selectedFile);
    body.append("userId", user.id);
    try {
      const response = await uploadFile(body, { onProgress: setProgress });
      const newFile = await readRecord(response, FIELDS);
      setFiles((previous) => [newFile, ...previous]);
      setSelectedFile(null);
      if (fileInput.current) fileInput.current.value = "";
      toast.success("File uploaded.");
    } catch (error) {
      const message = `${requestError(error, "File could not be uploaded. Try again.")} Your file is still selected.`;
      setSaveError(message);
      toast.error(message);
    } finally { pending.current = false; setLoading(false); setProgress(null); }
  };
  const handleDelete = async (id) => {
    try {
      await deleteUpload(id);
      setFiles((previous) => previous.filter((file) => file._id !== id));
      toast.success("File deleted.");
      return true;
    } catch (error) {
      toast.error(requestError(error, "File could not be deleted. Try again."));
      return false;
    }
  };
  return <div className="space-y-8">
    <Card as="form" noValidate onSubmit={handleUpload} className="mx-auto flex max-w-md flex-col gap-4">
      <div role="group" aria-label="File upload area" aria-disabled={loading} onDragOver={(event) => { event.preventDefault(); if (!pending.current) setDragging(true); }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false); }} onDrop={(event) => { event.preventDefault(); setDragging(false); if (event.dataTransfer.files.length) chooseFile([...event.dataTransfer.files], true); else if (!pending.current) setError("Drop a supported file from your device."); }} className={`space-y-4 rounded-control border-2 border-dashed p-4 ${dragging ? "border-blue-200 bg-blue-950" : "border-slate-500 bg-field"}`}>
        <p className="flex items-center gap-2 font-semibold"><UploadCloud size={22} aria-hidden="true" />Choose or drop a file</p>
        <p className="text-sm text-muted">Drop one study file here, or use Choose file with your mouse or keyboard.</p>
        <Button variant="secondary" disabled={loading} onClick={() => fileInput.current?.click()}>Choose file</Button>
        <FormField label="Study file" name="file" type="file" inputRef={fileInput} accept={FILE_ACCEPT} hint={FILE_HINT} error={error} disabled={loading} onChange={(event) => chooseFile([...event.target.files])} required />
      </div>
      {selectedFile && <p className="text-sm text-muted [overflow-wrap:anywhere]">Selected: {selectedFile.name} · {fileTypeLabel(selectedFile)} · {fileSizeLabel(selectedFile.size)}</p>}
      {progress && <div className="space-y-2"><p role="status">{progress.phase === "processing" || progress.percent === 100 ? "File sent. Waiting for the server to finish saving…" : progress.percent === null ? "Uploading file bytes…" : `Uploading file bytes: ${progress.percent}%`}</p><progress aria-label="File bytes uploaded" max={100} value={progress.percent ?? undefined} className="h-3 w-full" /></div>}
      {saveError && <p role="alert" className="text-red-200">{saveError}</p>}
      <SubmitButton busy={loading} busyLabel={progress?.phase === "processing" ? "Saving file…" : "Uploading file…"}>Upload file</SubmitButton>
    </Card>
    <ListFeedback {...list} empty={!files.length} title="No notes or files yet" description="Choose a supported file above to upload it."><div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">{files.map((file) => <Card key={file._id} className="flex min-w-0 flex-col items-center gap-4">
      <div className="flex h-32 w-full items-center justify-center">{safeFileUrl(file.url) && /\.(jpg|jpeg|png|gif|webp)$/i.test(file.url) ? <img src={safeFileUrl(file.url)} alt={file.name} className="h-full w-full rounded-control object-contain" /> : /\.pdf$/i.test(file.url) ? <FileText size={48} aria-hidden="true" /> : <File size={48} aria-hidden="true" />}</div>
      <p className="w-full text-center text-sm text-muted [overflow-wrap:anywhere]">{file.name}</p>
      <p className="w-full text-center text-sm text-muted [overflow-wrap:anywhere]">{fileTypeLabel(file)}</p>
      <div className="flex flex-wrap gap-2">{safeFileUrl(file.url) ? <a aria-label={`Preview ${file.name} (new tab)`} href={/\.pdf$/i.test(file.url) ? safeFileUrl(file.url) : `https://docs.google.com/viewer?url=${encodeURIComponent(safeFileUrl(file.url))}&embedded=true`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-control bg-primary px-4 font-semibold text-white">Preview</a> : <p className="text-sm text-muted">File preview unavailable.</p>}<DeleteAction name={file.name} actionLabel="Delete file" onDelete={() => handleDelete(file._id)} /></div>
    </Card>)}</div></ListFeedback>
  </div>;
}
export default function UploadComponent() {
  const { user } = useUser();
  return <UploadContent key={user?.id} user={user} />;
}
