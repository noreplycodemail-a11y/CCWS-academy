import Navbar from "../components/layout/Navbar";
import About from "../components/home/About";
import Programs from "../components/home/Programs";
import WhyChooseAcademy from "../components/home/WhyChooseAcademy";
import LearningJourney from "../components/home/LearningJourney";
import ProjectsShowcase from "../components/home/ProjectsShowcase";
import Footer from "../components/layout/Footer";
import AcademyCTA from "../components/home/AcademyCTA";
import TechnologyStack from "../components/home/TechnologyStack";
import HeroSlider from "../components/home/HeroSlider";
import AcademyTechnologies from "../components/home/AcademyTechnologies";
import AcademyWhyChoose from "../components/home/AcademyWhyChoose";

const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlider/>
        <About />
        <Programs />
        <AcademyTechnologies/>
        <WhyChooseAcademy/>
        <LearningJourney/>
        <ProjectsShowcase/>
        <TechnologyStack/>
        <AcademyWhyChoose/>
        <AcademyCTA/>
      </main>
      <Footer/>
    </>
  );
};

export default Home;