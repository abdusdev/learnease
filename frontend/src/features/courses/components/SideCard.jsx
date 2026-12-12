import { useState } from "react";
import { BookOpen } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import { courseLessons, youtubeLessonUrl } from "../lib/courseOverview.js";

export default function SideCard({ data }) {
  const thumbnail = data.courseThumbnail || data.img;
  const [failedImage, setFailedImage] = useState(null);
  const videoCount = courseLessons(data).filter((lesson) => youtubeLessonUrl(lesson.lectureUrl)).length;
  return <Card className="text-white">
    {thumbnail && failedImage !== thumbnail ? <img src={thumbnail} alt={`${data.courseTitle} course`} onError={() => setFailedImage(thumbnail)} className="h-44 w-full rounded-control object-cover" /> : <div role="img" aria-label="Course image unavailable" className="flex h-44 items-center justify-center rounded-control bg-slate-800"><BookOpen size={40} aria-hidden="true" /></div>}
    <div className="mt-6 space-y-4">
      <Badge icon={BookOpen}>Free course</Badge>
      <Button disabled title="Enrolment is being added next." className="w-full">Enrolment coming soon</Button>
      <h2 className="text-lg font-semibold">Included in this course</h2>
      <ul className="list-inside list-disc space-y-2 text-sm text-muted"><li>{videoCount ? `${videoCount} YouTube lessons` : "Course outline"}</li><li>Topics grouped into chapters</li><li>Study at your own pace</li></ul>
      <p className="text-sm text-muted">Videos open on YouTube in a new tab.</p>
    </div>
  </Card>;
}