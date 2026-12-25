import { useEffect } from "react";
import About from "../components/home/About";
import Programs from "../components/home/Programs";
import WhyChooseAcademy from "../components/home/WhyChooseAcademy";
import LearningJourney from "../components/home/LearningJourney";
// import ProjectsShowcase from "../components/home/ProjectsShowcase";
import Footer from "../components/layout/Footer";
import AcademyCTA from "../components/home/AcademyCTA";
import TechnologyStack from "../components/home/TechnologyStack";
import HeroSlider from "../components/home/HeroSlider";
import AcademyWhyChoose from "../components/home/AcademyWhyChoose";
import Gallery from "../components/home/Gallery";
import AcademyTestimonials from "../components/home/AcademyTestimonials";
import FAQ from "../components/home/FAQ";
import AcademyHighlights from "../components/home/AcademyHighlights";
import { useEnquiryModal } from "../context/EnquiryModalContext";
import AcademyLocation from "../components/home/AcademyLocation";

const Home = () => {
  const { openEnquiry } = useEnquiryModal();

  // Automatically open enquiry modal after 1.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      openEnquiry();
    }, 1500);

    return () => clearTimeout(timer);
  }, [openEnquiry]);

  return (
    <>
      <main>
        <HeroSlider />
        <AcademyHighlights/>
        <About />
        <Programs />
        <WhyChooseAcademy />
        <LearningJourney />
        {/* <ProjectsShowcase /> */}
        <TechnologyStack />
        <AcademyWhyChoose />
        <Gallery />
        <AcademyTestimonials />
        <FAQ />
        <AcademyLocation/>
        <AcademyCTA />
      </main>

      <Footer />
    </>
  );
};

export default Home;