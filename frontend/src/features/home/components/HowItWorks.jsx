import { Search, BookOpen, Award } from "lucide-react";
import Card from "../../../components/ui/Card.jsx";

const steps = [
  { title: "Choose a course", description: "Explore coding subjects and preview the topics before you start.", icon: Search },
  { title: "Learn at your pace", description: "Use the chapter plan to work through a course one topic at a time.", icon: BookOpen },
  { title: "Get certified", description: "Certificates will become available when lesson completion and course quizzes are added.", icon: Award },
];

export default function HowItWorks() {
  return <section aria-labelledby="how-it-works" className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <h2 id="how-it-works" className="mb-6 text-2xl font-bold">Your learning path</h2>
    <ol className="grid gap-4 md:grid-cols-3">{steps.map((step, index) => {
      const Icon = step.icon;
      return <li key={step.title}><Card className="h-full"><Icon className="mb-4 text-blue-300" aria-hidden="true" /><h3 className="mb-2 text-lg font-semibold">{index + 1}. {step.title}</h3><p className="text-muted">{step.description}</p></Card></li>;
    })}</ol>
  </section>;
}
