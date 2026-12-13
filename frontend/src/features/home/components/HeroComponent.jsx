import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { ArrowRight, BookOpen } from "lucide-react";
import Button from "../../../components/ui/Button.jsx";

export default function HeroSection() {
  return <section className="mx-auto max-w-7xl px-4 pb-14 pt-32 text-center sm:px-6 sm:pt-36">
    <BookOpen size={40} className="mx-auto mb-5 text-primary" aria-hidden="true" />
    <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight text-ink sm:text-6xl">Learn to code, one lesson at a time</h1>
    <p className="mx-auto mb-8 mt-6 max-w-2xl text-lg leading-relaxed text-muted">Explore courses published by teachers. Choose a course, see its chapters, and plan your study around your day.</p>
    <div className="flex flex-wrap justify-center gap-4">
      <Button to="/courselist">Browse courses <ArrowRight size={20} aria-hidden="true" /></Button>
      <SignedOut><Button to="/signup" variant="secondary">Sign up</Button></SignedOut>
      <SignedIn><Button to="/my-learning" variant="secondary">My Learning</Button></SignedIn>
    </div>
  </section>;
}
