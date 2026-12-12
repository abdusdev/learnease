import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { Menu, X, ChevronDown } from "lucide-react";
import { getSafeReturnTo } from "../../lib/authRedirect.js";

const links = [{ title: "Home", path: "/" }, { title: "Courses", path: "/courselist" }, { title: "My Learning", path: "/my-learning" }];
const plannerLinks = [
  { title: "Timetable", path: "/timetable" },
  { title: "Assignments", path: "/assignments" },
  { title: "Files", path: "/uploads" },
  { title: "Reminders", path: "/quizzes" },
  { title: "Activity", path: "/attendance" },
];
const linkClass = ({ isActive }) => `inline-flex min-h-11 items-center rounded px-3 ${isActive ? "font-bold underline decoration-2 underline-offset-8 text-blue-800" : "text-slate-700 hover:text-blue-800"}`;

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);
  const navRef = useRef(null);

  // Menus close after any navigation, including the logo and the browser's Back button.
  useEffect(() => {
    setIsOpen(false);
    navRef.current?.querySelectorAll("details[open]").forEach((details) => details.removeAttribute("open"));
  }, [location.key]);

  // The planner list also closes when the user clicks or taps outside it.
  useEffect(() => {
    const closeOutside = (event) => {
      navRef.current?.querySelectorAll("details[open]").forEach((details) => {
        if (!details.contains(event.target)) details.removeAttribute("open");
      });
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);
  const returnTo = getSafeReturnTo(`${location.pathname}${location.search}${location.hash}`);
  const signInUrl = `/signin?redirect_url=${encodeURIComponent(returnTo)}`;
  const plannerActive = plannerLinks.some((link) => location.pathname === link.path);
  const closeOnChoice = (event) => {
    setIsOpen(false);
    event.currentTarget.closest("details")?.removeAttribute("open");
  };
  const navigationLinks = () => <>
    {links.map((link) => <NavLink key={link.path} to={link.path} end={link.path === "/"} onClick={closeOnChoice} className={linkClass}>{link.title}</NavLink>)}
    <details className="relative">
      <summary className={`flex min-h-11 cursor-pointer list-none items-center gap-2 rounded px-3 text-slate-700 ${plannerActive ? "font-bold underline decoration-2 underline-offset-8" : ""}`}>My Planner <ChevronDown size={16} aria-hidden="true" /></summary>
      <div className="z-30 flex min-w-48 flex-col rounded-control border border-slate-200 bg-white p-2 shadow-lg lg:absolute lg:left-0 lg:top-full">
        {plannerLinks.map((link) => <NavLink key={link.path} to={link.path} onClick={closeOnChoice} className={linkClass}>{link.title}</NavLink>)}
      </div>
    </details>
    <NavLink to="/about" onClick={closeOnChoice} className={linkClass}>About</NavLink>
  </>;
  const authControls = () => <>
    <SignedOut><Link to={signInUrl} onClick={closeOnChoice} className="inline-flex min-h-11 items-center rounded-control bg-primary px-4 font-semibold text-white hover:bg-blue-700">Sign in</Link></SignedOut>
    <SignedIn><UserButton afterSignOutUrl="/" appearance={{ elements: { userButtonTrigger: "min-h-11 min-w-11" } }} /></SignedIn>
  </>;
  const handleEscape = (event) => {
    if (event.key !== "Escape") return;
    const openDetails = [...event.currentTarget.querySelectorAll("details[open]")];
    openDetails.forEach((details) => details.removeAttribute("open"));
    if (isOpen) {
      setIsOpen(false);
      menuButton.current?.focus();
    } else {
      openDetails[0]?.querySelector("summary")?.focus();
    }
  };
  return <nav ref={navRef} aria-label="Main navigation" onKeyDown={handleEscape} className="fixed left-0 top-0 z-20 w-full bg-white shadow-md">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
      <Link to="/" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-xl font-semibold text-slate-800"><img src="/design-education-learning-svgrepo-com.svg" alt="" className="h-7 w-9" />LearnEase</Link>
      <div className="hidden items-center gap-2 lg:flex">{navigationLinks()}{authControls()}</div>
      <button ref={menuButton} aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen(!isOpen)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded text-slate-800 lg:hidden">{isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
    </div>
    {isOpen && <div id="mobile-navigation" className="max-h-[calc(100dvh-68px)] overflow-y-auto flex flex-col gap-2 border-t border-slate-200 bg-white p-4 lg:hidden">{navigationLinks()}{authControls()}</div>}
  </nav>;
}
