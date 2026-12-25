import { useEffect } from "react";
import MERNHero from "../../components/offlineCourses/mernStack/MERNHero";
import MERNHighlights from "../../components/offlineCourses/mernStack/MERNHighlights";
import Footer from "../../components/layout/Footer";
import MERNOverview from "../../components/offlineCourses/mernStack/MERNOverview";
import MERNCurriculum from "../../components/offlineCourses/mernStack/MERNCurriculum";
import MERNProjects from "../../components/offlineCourses/mernStack/MERNProjects";
import MERNCareer from "../../components/offlineCourses/mernStack/MERNCareer";
import MERNFAQ from "../../components/offlineCourses/mernStack/MERNFAQ";

const MERNStackDevelopment = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <>
      <main>
        <MERNHero />
        <MERNHighlights />
        <MERNOverview/>
        <MERNCurriculum />
        <MERNProjects />
        <MERNCareer/>
        <MERNFAQ/>
      </main>
      <Footer />
    </>
  );
};

export default MERNStackDevelopment;
