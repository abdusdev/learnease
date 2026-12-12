import HeroSection from "../components/HeroComponent.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import Coursecard from "../../courses/components/CourseCard.jsx";

export default function HomePage() {
  return <main><HeroSection /><HowItWorks /><Coursecard /></main>;
}