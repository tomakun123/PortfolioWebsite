import Hero from "../components/Hero";
import Education from "../components/Education";
import Roadmap from "../components/Roadmap";
import ProjectsBand from "../components/ProjectsBand";
import SkillsSection from "../components/SkillsSection";
import { usePageTitle } from "../hooks/usePageTitle";

export default function HomePage() {
  usePageTitle();

  return (
    <>
      <Hero />
      <Education />
      <Roadmap />
      <ProjectsBand />
      <SkillsSection />
    </>
  );
}
