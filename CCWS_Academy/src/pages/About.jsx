import AboutHero from "../components/about/AboutHero";
import AdmissionCTA from "../components/about/AdmissionCTA";
import LearningEnvironment from "../components/about/LearningEnvironment";
import AcademyTechnologies from "../components/home/AcademyTechnologies";
import LearningPhilosophy from "../components/about/LearningPhilosophy";
import MissionVision from "../components/about/MissionVission";
import OurMentors from "../components/about/OurMentors";
import OurStory from "../components/about/OurStory";
import Footer from "../components/layout/Footer";

const About = () => {
  return (
    <>
      <main>
        <AboutHero />

        <OurStory/>

        <MissionVision/>

        <AcademyTechnologies/>

        <LearningPhilosophy/>

        <OurMentors/>

        {/* Our Mentors */}

          <LearningEnvironment/>

        <AdmissionCTA/>
      </main>

      <Footer />
    </>
  );
};

export default About;