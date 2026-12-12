import HeroSection from "../components/HeroComponent.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import FeaturedCourses from "../../courses/components/FeaturedCourses.jsx";
import { SignedIn } from "@clerk/clerk-react";
import UpcomingCard from "../components/UpcomingCard.jsx";

export default function HomePage() {
  return <main id="main-content" tabIndex={-1}><HeroSection /><SignedIn><UpcomingCard /></SignedIn><HowItWorks /><FeaturedCourses /></main>;
}
