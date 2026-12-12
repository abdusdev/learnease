import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import ErrorState from "../../../components/ui/ErrorState.jsx";
import { lessonVideo } from "../lib/lessonVideo.js";

export default function LessonVideo({ lesson, courseTitle }) {
  const video = lessonVideo(lesson, courseTitle);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!video.embed || status !== "loading") return;
    const timeout = setTimeout(() => setStatus("failed"), 12000);
    return () => clearTimeout(timeout);
  }, [video.embed, status, attempt]);

  return <section aria-label="Lesson video" className="min-w-0 space-y-4">
    {video.embed && status !== "failed" ? <div className="relative aspect-video overflow-hidden rounded-panel border border-slate-600 bg-black">
      {status === "loading" && <p role="status" className="absolute inset-0 flex items-center justify-center bg-surface p-4 text-center">Loading lesson video…</p>}
      <iframe key={attempt} src={video.embed} title={`${lesson.lectureTitle} — YouTube video`} allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" onLoad={() => setStatus("ready")} onError={() => setStatus("failed")} className="absolute inset-0 h-full w-full" />
    </div> : video.embed ? <ErrorState message="The video could not be loaded. Check your connection, retry, or open it on YouTube." retryLabel="Retry video" onRetry={() => { setAttempt(attempt + 1); setStatus("loading"); }} />
      : <div role="status" className="rounded-panel border border-slate-600 bg-surface p-6"><h2 className="mb-2 text-xl font-semibold">Video link unavailable</h2><p className="text-muted">This lesson has no usable video link. Open on YouTube to search for this lesson, or choose another lesson.</p></div>}
    <div className="space-y-2"><a href={video.external} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded text-blue-200 underline">Open on YouTube <ExternalLink size={18} aria-hidden="true" /><span className="sr-only">{video.isSearch ? ": search for this lesson" : `: ${lesson.lectureTitle}`} (new tab)</span></a><p className="text-sm text-muted">{video.isSearch ? "Opens YouTube search; the original lesson link needs to be corrected." : "If the video is unavailable or cannot play here, open it on YouTube. Playback starts only when you choose Play."}</p></div>
    {video.embed && status === "ready" && <Button variant="secondary" onClick={() => { setAttempt(attempt + 1); setStatus("loading"); }}>Reload video</Button>}
  </section>;
}
