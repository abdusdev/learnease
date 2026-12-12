import { Link, useLocation, useParams } from "react-router-dom";
import { useCourse } from "../../../hooks/useCourses.js";
import Sidecard from "./SideCard.jsx";
import Breadcrumbs from "../../../components/layout/Breadcrumbs.jsx";
import { useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { rememberCourse } from "../../../lib/learningStore.js";

function CoursePageComponent() {
  const { id } = useParams();
  const location = useLocation();
  const catalogueSearch = typeof location.state?.catalogueSearch === "string" && location.state.catalogueSearch.startsWith("?") ? location.state.catalogueSearch : "";
  const { course: data, loading, error, retry } = useCourse(id);
  const { user } = useUser();
  const courseId = data?.id;
  const userId = user?.id;
  useEffect(() => { if (courseId && userId) rememberCourse(userId, courseId); }, [courseId, userId]);
  if (loading) return <main className="mx-auto min-h-screen max-w-7xl px-4 pt-28"><p role="status" className="text-white">Loading course…</p></main>;
  if (!data) return <main className="mx-auto min-h-screen max-w-7xl px-4 pt-28 text-white"><h1 className="text-3xl font-bold">Course unavailable</h1><p role="alert" className="my-4">{error}</p><button onClick={retry} className="min-h-11 rounded bg-blue-600 px-4">Try again</button><Link to="/courselist" className="ml-4 inline-flex min-h-11 items-center underline">Back to courses</Link></main>;
  return (
    <div className="min-h-screen py-10 px-4 bg-gradient-to-b fr mt-16 overflow-x-hidden text-white">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Courses", to: `/courselist${catalogueSearch}` }, { label: data.courseTitle }]} />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
        
        {/* Left Content */}
        <div className="flex-1 space-y-8">
          {/* Title */}
          <h1 className="text-4xl font-bold text-white">
            {data.courseTitle}
          </h1>

          {/* Short Description */}
          <p className="text-lg text-white/80">{data.shortDescription}</p>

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
