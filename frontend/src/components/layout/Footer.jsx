import React from "react";
import { Link } from "react-router-dom";
import TextSizeControl from '../ui/TextSizeControl.jsx';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-amber-50 py-6 px-6 mt-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Logo / Branding */}
        <div className="flex flex-col items-start">
          <p className="text-xl font-bold mb-1">LearnEase</p>
          <p className="text-gray-400 text-xs">
            Organize your student life, study smarter, and never miss an assignment.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col md:items-end">
          <h2 className="font-semibold mb-2 text-sm">Quick Links</h2>
          <ul className="space-y-1 text-gray-300 text-sm">
            <li>
              <Link to="/" className="inline-flex min-h-11 min-w-11 items-center rounded px-2 hover:text-amber-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="inline-flex min-h-11 min-w-11 items-center rounded px-2 hover:text-amber-400 transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link to="/planner?tab=timetable" className="inline-flex min-h-11 min-w-11 items-center rounded px-2 hover:text-amber-400 transition-colors">
                Timetable
              </Link>
            </li>
            <li>
              <Link to="/courselist" className="inline-flex min-h-11 min-w-11 items-center rounded px-2 hover:text-amber-400 transition-colors">
                Courses
              </Link>
            </li>
            <li>
              <Link to="/planner?tab=files" className="inline-flex min-h-11 min-w-11 items-center rounded px-2 hover:text-amber-400 transition-colors">
                Notes and files
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl"><TextSizeControl /></div>
      {/* Bottom Text */}
      <div className="mt-6 border-t border-gray-700 pt-4 text-center text-muted text-xs">
        &copy; {new Date().getFullYear()} LearnEase. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
