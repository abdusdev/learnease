import HeroSection from "../components/HeroComponent.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import Coursecard from "../../courses/components/CourseCard.jsx";
import { SignedIn } from "@clerk/clerk-react";
import UpcomingCard from "../components/UpcomingCard.jsx";

export default function HomePage() {
  return <main><HeroSection /><SignedIn><UpcomingCard /></SignedIn><HowItWorks /><Coursecard /></main>;
}
