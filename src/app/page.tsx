import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { EducationSection } from "./components/EducationSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <p>© {new Date().getFullYear()} Gosego Sebaetse</p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
