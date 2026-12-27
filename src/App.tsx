import { Opening } from "./components/Opening";
import { ScrollProgress } from "./components/ScrollProgress";
import { Header } from "./components/Header";
import { ProjectDetail } from "./components/ProjectDetail";
import { Footer } from "./components/Footer";
import { Dialog } from "./components/Dialog";
import { Hero } from "./components/Hero";
import { HomeIntro } from "./components/HomeIntro";
import { AboutPage } from "./components/AboutPage";
import { ProjectsPage } from "./components/ProjectsPage";
import { SkillsPage } from "./components/SkillsPage";
import { JourneyPage } from "./components/JourneyPage";
import { CredentialsPage } from "./components/CredentialsPage";
import { ContactPage } from "./components/ContactPage";

export function App() {
  return (
    <>
      <Opening />
      <ScrollProgress />
      <Header />
      <main id="home-view">
        <Hero />
        <HomeIntro />
        <AboutPage />
        <ProjectsPage />
        <SkillsPage />
        <JourneyPage />
        <CredentialsPage />
        <ContactPage />
      </main>
      <ProjectDetail />
      <Footer />
      <Dialog />
    </>
  );
}
