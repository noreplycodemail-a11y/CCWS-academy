import InternshipHero from "../../components/offlineCourses/internshipProgram/InternshipHero";
import Footer from "../../components/layout/Footer";
import InternshipHighlights from "../../components/offlineCourses/internshipProgram/InternshipHighlights";
import InternshipOverview from "../../components/offlineCourses/internshipProgram/InternshipOverview";
import InternshipDuration from "../../components/offlineCourses/internshipProgram/InternshipDuration";
import InternshipDomains from "../../components/offlineCourses/internshipProgram/InternshipDomains";
import InternshipJourney from "../../components/offlineCourses/internshipProgram/InternshipJourney";
import InternshipProjects from "../../components/offlineCourses/internshipProgram/InternshipProjects";
import InternshipBenefits from "../../components/offlineCourses/internshipProgram/InternshipBenefits";
import InternshipFAQ from "../../components/offlineCourses/internshipProgram/InternshipFAQ";

export default function InternshipProgram() {
  return (
    <>
      <main>
        <InternshipHero />
        <InternshipHighlights/>
        <InternshipOverview/>
        <InternshipDuration />
        <InternshipDomains/>
        <InternshipJourney/>
        <InternshipProjects />
        <InternshipBenefits />
        <InternshipFAQ />
      </main>
      <Footer />
    </>
  );
}
