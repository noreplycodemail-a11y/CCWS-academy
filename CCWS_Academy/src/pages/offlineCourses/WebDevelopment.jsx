import { useEffect } from "react";
import WebDevHero from "../../components/offlineCourses/webDevelopment/WebDevHero";
import Footer from "../../components/layout/Footer";
import WebDevHighlights from "../../components/offlineCourses/webDevelopment/WebDevHighlights";
import WebDevOverview from "../../components/offlineCourses/webDevelopment/WebDevOverview";
import WebDevCurriculum from "../../components/offlineCourses/webDevelopment/WebDevCurriculum";
import WebDevProjects from "../../components/offlineCourses/webDevelopment/WebDevProjects";
import WebDevCareer from "../../components/offlineCourses/webDevelopment/WebDevCareer";
import WebDevFAQ from "../../components/offlineCourses/webDevelopment/WebDevFAQ";

const WebDevelopment = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <>
      <main>
        <WebDevHero />
        <WebDevHighlights/>
        <WebDevOverview/>
        <WebDevCurriculum />
        <WebDevProjects />
        <WebDevCareer />
        <WebDevFAQ />
      </main>
      <Footer />
    </>
  );
};

export default WebDevelopment;
