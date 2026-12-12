import { getCourse } from "../../../services/course.service.js";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Sidecard from "./SideCard.jsx";

function CoursePageComponent() {
  const { id } = useParams();
  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchCourse() {
      const res = await getCourse(id);
      const response = await res.json();
      setData(response);
    }
    fetchCourse();
  }, [id]);

  return (
    <div className="min-h-screen py-10 px-4 bg-gradient-to-b fr mt-16 overflow-x-hidden text-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
        
        {/* Left Content */}
        <div className="flex-1 space-y-8">
          {/* Title */}
          <h1 className="text-4xl font-bold text-white">
            {data.courseTitle}
          </h1>

          {/* Short Description */}
          <div
            className="text-lg text-white/80"
            dangerouslySetInnerHTML={{
              __html:
                (data?.courseDescription?.substring(0, 200) || "") + "...",
            }}
          />

          {/* Ratings + Students + Educator */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="text-white text-sm">
                ({data?.courseRatings?.length || 0} ratings) ·{" "}
                {data?.enrolledStudents?.length || 0} students
              </span>
            </div>

            {/* Instructor */}
            <p className="text-white/80">
              Course by{" "}
              <span className="underline text-blue-400">GreatStack</span>
            </p>
          </div>

          {/* Course Structure */}
          <div>
            <h2 className="text-2xl font-semibold  mb-4">
              Course Structure
            </h2>
            <div className="space-y-2">
              {data?.courseContent?.map((chapter) => (
                <details
                  key={chapter.chapterId}
                  className="border border-white/30 rounded-lg px-4 py-2 text-white"
                >
                  <summary className="cursor-pointer font-medium text-yellow-300">
                    {chapter.chapterTitle}{" "}
                    <span className="ml-2 text-sm text-green-600">
                      {chapter.chapterContent.length} lectures
                    </span>
                  </summary>
                  <ul className="list-disc list-inside text-white/70 mt-2">
                    {chapter.chapterContent.map((lecture) => (
                      <li key={lecture.lectureId}>
                        {lecture.lectureOrder}. {lecture.lectureTitle}{" "}
                        {lecture.isPreviewFree && (
                          <span className="ml-2 text-green-400 text-xs underline">
                            Preview
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>

          {/* Full Description */}
          <div>
            <h2 className="text-2xl font-semibold text-white mb-4">
              Course Description
            </h2>
            <div
              className="prose max-w-none text-white/80 [&_ul]:list-disc [&_ul]:list-inside flex flex-col gap-2"
              dangerouslySetInnerHTML={{ __html: data?.courseDescription }}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="order-first lg:order-last w-full sm:w-[400px] lg:w-[450px] mx-auto lg:mx-0 shrink-0 p-6">
          <div className="bg-amber-50 shadow-lg shadow-gray-600 overflow-hidden lg:top-20 text-black">
            <Sidecard data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoursePageComponent;
