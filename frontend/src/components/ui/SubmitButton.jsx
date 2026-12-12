import { LoaderCircle } from "lucide-react";
import Button from "./Button.jsx";

export default function SubmitButton({ busy, children, busyLabel = "Saving…", ...props }) {
  return <Button type="submit" {...props} disabled={busy || props.disabled} aria-busy={busy}>{busy ? <><LoaderCircle aria-hidden="true" size={20} className="animate-spin motion-reduce:animate-none" /><span role="status">{busyLabel}</span></> : children}</Button>;
}
