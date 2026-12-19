import AboutHero from "../components/about/AboutHero";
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

        <LearningPhilosophy/>

        <OurMentors/>

        {/* Our Mentors */}

        {/* Learning Environment */}

        {/* Admission CTA */}
      </main>

      <Footer />
    </>
  );
};

export default About;