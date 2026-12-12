import React from "react";

function Sidecard({ data }) {
  return (
    <div className="shadow-lg overflow-hidden">
      {/* Course Thumbnail */}
      <div className="w-full h-52">
        {data.courseThumbnail ? (
          <img
            src={data.courseThumbnail}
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
      <div className="p-6 space-y-4">
        {/* All LearnEase courses are free. */}
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-bold text-gray-900">Free</p>
        </div>

        {/* Enroll Button */}
        <button
         disabled title="Enrolment is coming in a later update."
         className="w-full bg-blue-600 hover:bg-black  text-white py-3 rounded-xl font-semibold transition-all active:scale-95 duration-200 ease-in">
          Enrolment coming soon
        </button>

        {/* Course Includes */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">
            What’s in the course?
          </h3>
          <ul className="list-disc list-inside text-gray-500 space-y-1 text-sm">
            <li>Lessons hosted on YouTube</li>
            <li>Topics grouped into chapters</li>
            <li>Learn at your own pace</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Sidecard;
