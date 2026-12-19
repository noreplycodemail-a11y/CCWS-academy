import { useState, useEffect, useCallback } from "react";
import About from "../components/home/About";
import Programs from "../components/home/Programs";
import WhyChooseAcademy from "../components/home/WhyChooseAcademy";
import LearningJourney from "../components/home/LearningJourney";
// import ProjectsShowcase from "../components/home/ProjectsShowcase";
import Footer from "../components/layout/Footer";
import AcademyCTA from "../components/home/AcademyCTA";
import TechnologyStack from "../components/home/TechnologyStack";
import HeroSlider from "../components/home/HeroSlider";
import AcademyTechnologies from "../components/home/AcademyTechnologies";
import AcademyWhyChoose from "../components/home/AcademyWhyChoose";
import Gallery from "../components/home/Gallery";
import AcademyTestimonials from "../components/home/AcademyTestimonials";
import FAQ from "../components/home/FAQ";
import AcademyEnquiryModal from "../components/common/AcademyEnquiryModal";
import AcademyHighlights from "../components/home/AcademyHighlights";

const Home = () => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  // Automatically open enquiry modal after 1.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsEnquiryOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Close enquiry modal
  const handleCloseEnquiry = useCallback(() => {
    setIsEnquiryOpen(false);
  }, []);

  return (
    <>
      <main>
        <HeroSlider />
        <About />
        <Programs />
        <AcademyTechnologies />
        <WhyChooseAcademy />
        <LearningJourney />
        {/* <ProjectsShowcase /> */}
        <TechnologyStack />
        <AcademyWhyChoose />
        <AcademyHighlights/>
        <Gallery />
        <AcademyTestimonials />
        <FAQ />
        <AcademyCTA />
      </main>

      <Footer />

      <AcademyEnquiryModal
        isOpen={isEnquiryOpen}
        onClose={handleCloseEnquiry}
      />
    </>
  );
};

export default Home;