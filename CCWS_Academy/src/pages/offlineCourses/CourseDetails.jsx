import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import CourseHero from "../../components/offlineCourses/fullStack/CourseHero";
import CourseHighlights from "../../components/offlineCourses/fullStack/CourseHighlights";
import CourseOverview from "../../components/offlineCourses/fullStack/CourseOverview";
import CourseCurriculum from "../../components/offlineCourses/fullStack/CourseCurriculum";
import CourseProjects from "../../components/offlineCourses/fullStack/CourseProjects";
import CourseCareer from "../../components/offlineCourses/fullStack/CourseCareer";
import CourseFAQ from "../../components/offlineCourses/fullStack/CourseFAQ";
import Footer from "../../components/layout/Footer";
import { getOfflineCourseBySlug } from "../../data/offlineCoursesData";
import { getCurriculumBySlug } from "../../data/courseCurriculumData";

const CourseDetails = () => {
  const { courseSlug } = useParams();
  const course = getOfflineCourseBySlug(courseSlug);
  const curriculum = getCurriculumBySlug(courseSlug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [courseSlug]);

  if (!course) {
    return <Navigate to="/offline-program/full-stack-development" replace />;
  }

  return (
    <>
      <main>
        <CourseHero course={course} />
        <CourseHighlights highlights={course.highlights} />
        <CourseOverview overview={course.overview} />
        <CourseCurriculum curriculum={curriculum} />
        <CourseProjects />
        <CourseCareer />
        <CourseFAQ />
      </main>
      <Footer />
    </>
  );
};

export default CourseDetails;
