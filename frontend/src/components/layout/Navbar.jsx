import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/clerk-react";
import { Menu, X, Users, CircleHelp } from "lucide-react";
import { getSafeReturnTo } from "../../lib/authRedirect.js";
import { userRole } from '../../lib/userRole.js';

const links = [{ title: "Home", path: "/" }, { title: "Courses", path: "/courselist" }, { title: "My Learning", path: "/my-learning" }];
const linkClass = ({ isActive }) => `inline-flex min-h-11 items-center rounded px-3 ${isActive ? "font-bold underline decoration-2 underline-offset-8 text-blue-800" : "text-slate-700 hover:text-blue-800"}`;

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);

  // Menus close after any navigation, including the logo and the browser's Back button.
  useEffect(() => {
    setIsOpen(false);
  }, [location.key]);

  const returnTo = getSafeReturnTo(`${location.pathname}${location.search}${location.hash}`);
  const signInUrl = `/signin?redirect_url=${encodeURIComponent(returnTo)}`;
  const closeOnChoice = () => {
    setIsOpen(false);
  };
  const navigationLinks = () => <>
    {links.map((link) => <NavLink key={link.path} to={link.path} end={link.path === "/"} onClick={closeOnChoice} className={linkClass}>{link.title}</NavLink>)}
    <NavLink to="/planner" onClick={closeOnChoice} className={linkClass}>My Planner</NavLink>
    {userRole(user) === 'teacher' && <NavLink to="/teacher" onClick={closeOnChoice} className={linkClass}>Teach</NavLink>}
    <NavLink to="/about" onClick={closeOnChoice} className={linkClass}>About</NavLink>
  </>;
  const authControls = () => <>
    <SignedOut><Link to={signInUrl} onClick={closeOnChoice} className="inline-flex min-h-11 items-center rounded-control bg-primary px-4 font-semibold text-white hover:bg-blue-700">Sign in</Link></SignedOut>
    <SignedIn><UserButton afterSignOutUrl="/"><UserButton.MenuItems><UserButton.Action label="Your role" labelIcon={<Users size={18} />} onClick={() => { closeOnChoice(); navigate('/role'); }} /><UserButton.Action label="Quick guide" labelIcon={<CircleHelp size={18} />} onClick={() => { closeOnChoice(); window.dispatchEvent(new Event("learnease:open-guide")); }} /></UserButton.MenuItems></UserButton></SignedIn>
  </>;
  const handleEscape = (event) => {
    if (event.key !== "Escape") return;
    if (isOpen) {
      setIsOpen(false);
      menuButton.current?.focus();
    }
  };
  return <nav aria-label="Main navigation" onKeyDown={handleEscape} className="fixed left-0 top-0 z-20 w-full bg-white shadow-md">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
      <Link to="/" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-xl font-semibold text-slate-800"><img src="/design-education-learning-svgrepo-com.svg" alt="" className="h-7 w-9" />LearnEase</Link>
      <div className="hidden items-center gap-2 lg:flex">{navigationLinks()}{authControls()}</div>
      <button ref={menuButton} aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" onClick={() => setIsOpen(!isOpen)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded text-slate-800 lg:hidden">{isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
    </div>
    {isOpen && <div id="mobile-navigation" className="max-h-[calc(100dvh-68px)] overflow-y-auto flex flex-col gap-2 border-t border-slate-200 bg-white p-4 lg:hidden">{navigationLinks()}{authControls()}</div>}
  </nav>;
}
