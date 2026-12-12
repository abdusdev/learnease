import { useEffect, useRef, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { File, FileText } from "lucide-react";
import { toast } from "react-toastify";
import { getUploads, uploadFile, deleteUpload } from "../../../services/upload.service.js";
import Card from "../../../components/ui/Card.jsx";
import FormField from "../../../components/ui/FormField.jsx";
import SubmitButton from "../../../components/ui/SubmitButton.jsx";
import DeleteAction from "../../../components/ui/DeleteAction.jsx";
import { FILE_ACCEPT, FILE_HINT, validateFile } from "../lib/fileValidation.js";

function UploadContent({ user }) {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [loading, setLoading] = useState(false);
  const pending = useRef(false);
  const fileInput = useRef(null);
  useEffect(() => {
    if (!user) return;
    let active = true;
    getUploads(user.id).then((response) => response.json()).then((data) => { if (active) setFiles(data); }).catch(() => {});
    return () => { active = false; };
  }, [user]);
  const handleUpload = async (event) => {
    event.preventDefault();
    if (pending.current || !user) return;
    const message = validateFile(selectedFile);
    setError(message);
    if (message) { fileInput.current?.focus(); return; }
    pending.current = true;
    setLoading(true);
    setSaveError("");
    const body = new FormData();
    body.append("file", selectedFile);
    body.append("userId", user.id);
    try {
      const response = await uploadFile(body);
      if (!response.ok) throw new Error("Upload failed");
      const newFile = await response.json();
      setFiles((previous) => [newFile, ...previous]);
      setSelectedFile(null);
      fileInput.current.value = "";
      toast.success("File uploaded.");
    } catch {
      const message = "File could not be uploaded. Check your connection and try again; your file is still selected.";
      setSaveError(message);
      toast.error(message);
    } finally { pending.current = false; setLoading(false); }
  };
  const handleDelete = async (id) => {
    try {
      const response = await deleteUpload(id);
      if (!response.ok) throw new Error("Delete failed");
      setFiles((previous) => previous.filter((file) => file._id !== id));
      toast.success("File deleted.");
      return true;
    } catch {
      toast.error("File could not be deleted. Try again.");
      return false;
    }
  };
  return <div className="space-y-8">
    <Card as="form" noValidate onSubmit={handleUpload} className="mx-auto flex max-w-md flex-col gap-4">
      <FormField label="Study file" name="file" type="file" inputRef={fileInput} accept={FILE_ACCEPT} hint={FILE_HINT} error={error} disabled={loading} onChange={(event) => { const file = event.target.files?.[0] || null; setSelectedFile(file); setError(file ? validateFile(file) : ""); }} required />
      {saveError && <p role="alert" className="text-red-200">{saveError}</p>}
      <SubmitButton busy={loading} busyLabel="Uploading file…">Upload file</SubmitButton>
    </Card>
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">{files.map((file) => <Card key={file._id} className="flex min-w-0 flex-col items-center gap-4">
      <div className="flex h-32 w-full items-center justify-center">{/\.(jpg|jpeg|png|gif|webp)$/i.test(file.url) ? <img src={file.url} alt={file.name} className="h-full w-full rounded-control object-contain" /> : /\.pdf$/i.test(file.url) ? <FileText size={48} aria-hidden="true" /> : <File size={48} aria-hidden="true" />}</div>
      <p className="w-full text-center text-sm text-muted [overflow-wrap:anywhere]">{file.name}</p>
      <div className="flex flex-wrap gap-2"><a href={/\.pdf$/i.test(file.url) ? file.url : `https://docs.google.com/viewer?url=${encodeURIComponent(file.url)}&embedded=true`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-control bg-primary px-4 font-semibold text-white">Preview</a><DeleteAction name={file.name} actionLabel="Delete file" onDelete={() => handleDelete(file._id)} /></div>
    </Card>)}</div>
  </div>;
}
export default function UploadComponent() {
  const { user } = useUser();
  return <UploadContent key={user?.id} user={user} />;
}
