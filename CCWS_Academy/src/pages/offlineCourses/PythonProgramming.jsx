import PythonHero from "../../components/offlineCourses/pythonProgramming/PythonHero";
import PythonHighlights from "../../components/offlineCourses/pythonProgramming/PythonHighlights";
import Footer from "../../components/layout/Footer";
import PythonOverview from "../../components/offlineCourses/pythonProgramming/PythonOverview";
import PythonCurriculum from "../../components/offlineCourses/pythonProgramming/PythonCurriculum";
import PythonTools from "../../components/offlineCourses/pythonProgramming/PythonTools";
import PythonCareer from "../../components/offlineCourses/pythonProgramming/PythonCareer";
import PythonFAQ from "../../components/offlineCourses/pythonProgramming/PythonFAQ";

export default function PythonProgramming() {
  return (
    <>
      <main>
        <PythonHero />
        <PythonHighlights />
        <PythonOverview/>
        <PythonCurriculum />
        <PythonTools />
        <PythonCareer />
        <PythonFAQ />
      </main>
      <Footer />
    </>
  );
}
