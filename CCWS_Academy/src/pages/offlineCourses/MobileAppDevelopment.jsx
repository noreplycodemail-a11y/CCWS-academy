import MobileAppHero from "../../components/offlineCourses/mobileApp/MobileAppHero";
import MobileAppHighlights from "../../components/offlineCourses/mobileApp/MobileAppHighlights";
import Footer from "../../components/layout/Footer";
import MobileAppOverview from "../../components/offlineCourses/mobileApp/MobileAppOverview";
import MobileAppCurriculum from "../../components/offlineCourses/mobileApp/MobileAppCurriculum";
import MobileAppTechnologies from "../../components/offlineCourses/mobileApp/MobileAppTechnologies";
import MobileAppCareer from "../../components/offlineCourses/mobileApp/MobileAppCareer";
import MobileAppFAQ from "../../components/offlineCourses/mobileApp/MobileAppFAQ";
import MobileAppCTA from "../../components/offlineCourses/mobileApp/MobileAppCTA";

export default function MobileAppDevelopment() {
  return (
    <>
      <main>
        <MobileAppHero />
        <MobileAppHighlights />
        <MobileAppOverview />
        <MobileAppCurriculum />
        <MobileAppTechnologies />
        <MobileAppCareer />
        <MobileAppFAQ />
        {/* <MobileAppCTA/> */}
      </main>
      <Footer />
    </>
  );
}
