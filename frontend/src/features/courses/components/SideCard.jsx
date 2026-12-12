import React from "react";
import Button from "../../../components/ui/Button.jsx";
import Card from "../../../components/ui/Card.jsx";
import Badge from "../../../components/ui/Badge.jsx";
import { BookOpen } from "lucide-react";

function Sidecard({ data }) {
  const thumbnail = data.courseThumbnail || data.img;
  return (
    <Card className="overflow-hidden text-white">
      {/* Course Thumbnail */}
      <div className="w-full h-52">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={data.courseTitle}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="text-gray-500">Course Preview</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mt-6 space-y-4">
        {/* All LearnEase courses are free. */}
        <div className="flex items-baseline gap-2">
          <Badge icon={BookOpen}>Free course</Badge>
        </div>

        {/* Enroll Button */}
        <Button
         disabled title="Enrolment is coming in a later update."
         className="w-full">
          Enrolment coming soon
        </Button>

        {/* Course Includes */}
        <div>
          <h3 className="font-semibold text-white mb-2">
            What’s in the course?
          </h3>
          <ul className="list-disc list-inside text-muted space-y-1 text-sm">
            <li>Lessons hosted on YouTube</li>
            <li>Topics grouped into chapters</li>
            <li>Learn at your own pace</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}

export default Sidecard;
