import React from "react";
import { Lightbulb, BookOpen, Sparkles, Users } from "lucide-react";

const AboutPage = () => {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen py-20 px-6 text-amber-50">
      
      {/* Hero Section */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <div className="mt-10 flex items-center justify-center gap-3 mb-4 text-blue-500">
          <Lightbulb aria-hidden="true" size={30} />
          <BookOpen aria-hidden="true" size={30} />
          <Sparkles aria-hidden="true" size={30} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          About LearnEase
        </h1>
        <p className="text-lg md:text-xl text-amber-50/90 leading-relaxed">
          LearnEase helps you learn coding at your own pace. Browse coding courses and organise your timetable, assignments, reminders and study files.
        </p>
      </div>

      {/* Mission / Story Section */}
      <div className="max-w-4xl mx-auto mb-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-amber-400">
          Our Mission
        </h2>
        <p className="text-amber-50/90 text-lg md:text-lg leading-relaxed">
          Choose a course and enrol. Open My Learning to watch lessons and mark them complete. Pass the course quiz and finish all lessons to unlock a certificate. Print it or save it as a PDF from your browser.
        </p>
      </div>

      {/* Features Section */}
      <h2 className="sr-only">Learning support</h2>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        
        <div className="flex items-start gap-4 bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <Lightbulb aria-hidden="true" size={32} className="text-yellow-400" />
          <div>
            <h3 className="text-xl font-semibold mb-2 text-amber-50">Start learning</h3>
            <p className="text-amber-50/80">
              Courses shows the available courses. My Learning keeps your place and lesson progress. Use Continue to return to your lesson or quiz.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <BookOpen aria-hidden="true" size={32} className="text-blue-400" />
          <div>
            <h3 className="text-xl font-semibold mb-2 text-amber-50">Plan your week</h3>
            <p className="text-amber-50/80">
              My Planner keeps study slots, assignments, quiz reminders, notes and files together. Quiz reminders are your own deadlines; course quizzes are inside each course.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <Sparkles aria-hidden="true" size={32} className="text-pink-400" />
          <div>
            <h3 className="text-xl font-semibold mb-2 text-amber-50">Keep your progress</h3>
            <p className="text-amber-50/80">
              Learning progress is saved in this browser for your account. It does not move between devices. Clearing browser data can remove it. Keep using the same browser for your course.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <Users aria-hidden="true" size={32} className="text-green-400" />
          <div>
            <h3 className="text-xl font-semibold mb-2 text-amber-50">Create a course</h3>
            <p className="text-amber-50/80">
              Open your account menu, choose Your role and select Teacher. Teach lets you create, preview and publish a course. Teacher courses may not include a quiz or certificate.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-amber-400">
          Join the Learnease Create a course
        </h2>
        <p className="text-amber-50/90 mb-6">
          Reopen Quick guide from your account menu. Turn on study reminders in My Planner → Timetable. They work while LearnEase is open. Use the footer to change text size.
        </p>
        <a
          href="/courselist"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-md hover:shadow-lg"
        >
          Browse courses
        </a>
      </div>

    </main>
  );
};

export default AboutPage;
