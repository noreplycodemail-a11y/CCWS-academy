import DSAHero from "../../components/offlineCourses/dataStructuresAlgorithms/DSAHero";
import DSAHighlights from "../../components/offlineCourses/dataStructuresAlgorithms/DSAHighlights";
import Footer from "../../components/layout/Footer";
import DSAOverview from "../../components/offlineCourses/dataStructuresAlgorithms/DSAOverview";
import DSACurriculum from "../../components/offlineCourses/dataStructuresAlgorithms/DSACurriculum";
import DSATools from "../../components/offlineCourses/dataStructuresAlgorithms/DSATools";
import DSACareer from "../../components/offlineCourses/dataStructuresAlgorithms/DSACareer";
import DSAFAQ from "../../components/offlineCourses/dataStructuresAlgorithms/DSAFAQ";

export default function DataStructuresAlgorithms() {
  return (
    <>
      <main>
        <DSAHero />
        <DSAHighlights />
        <DSAOverview/>
        <DSACurriculum />
        <DSATools />
        <DSACareer />
        <DSAFAQ />
      </main>
      <Footer />
    </>
  );
}
