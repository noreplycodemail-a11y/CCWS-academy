import UIUXHero from "../../components/offlineCourses/uiuxDesign/UIUXHero";
import UIUXHighlights from "../../components/offlineCourses/uiuxDesign/UIUXHighlights";
import UIUXOverview from "../../components/offlineCourses/uiuxDesign/UIUXOverview";
import UIUXCurriculum from "../../components/offlineCourses/uiuxDesign/UIUXCurriculum";
import UIUXTools from "../../components/offlineCourses/uiuxDesign/UIUXTools";
import UIUXCareer from "../../components/offlineCourses/uiuxDesign/UIUXCareer";
import UIUXFAQ from "../../components/offlineCourses/uiuxDesign/UIUXFAQ";
import Footer from "../../components/layout/Footer";

export default function UIUXDesign() {
  return (
    <>
    <main>
      <UIUXHero />
      <UIUXHighlights />
      <UIUXOverview />
      <UIUXCurriculum />
      <UIUXTools />
      <UIUXCareer />
      <UIUXFAQ />
    </main>
    <Footer/>
    </>
  );
}