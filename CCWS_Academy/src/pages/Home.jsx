import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Programs from "../components/home/Programs";
import WhyChooseAcademy from "../components/home/WhyChooseAcademy";
import LearningJourney from "../components/home/LearningJourney";
import ProjectsShowcase from "../components/home/ProjectsShowcase";
import Footer from "../components/layout/Footer";
import AcademyCTA from "../components/home/AcademyCTA";

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <WhyChooseAcademy/>
        <LearningJourney/>
        <ProjectsShowcase/>
        <AcademyCTA/>
      </main>
      <Footer/>
    </>
  );
};

export default Home;