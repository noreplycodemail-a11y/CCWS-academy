import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Code2,
  Database,
  Layers,
  MapPin,
} from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";
import fullStackImg from "../../../assets/images/full-stack.jpg";

const badgeIcons = {
  Frontend: Code2,
  Backend: Layers,
  Database: Database,
};

const CourseHero = ({ course }) => {
  const heroRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();

  useEffect(() => {
    if (!heroRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.fromTo(
        ".hero-brush-path",
        { strokeDashoffset: 280 },
        {
          strokeDashoffset: 0,
          duration: 0.75,
          delay: 0.25,
          ease: "power2.out",
        }
      );

      gsap.from(".hero-image-reveal", {
        clipPath: "inset(0 0 100% 0)",
        opacity: 0,
        duration: 0.75,
        ease: "power2.out",
        clearProps: "clipPath",
      });

      gsap.from(".hero-float-badge", {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.25,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.to(".hero-code-window", {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-orbit-ring", {
        rotation: 360,
        duration: 36,
        repeat: -1,
        ease: "none",
      });
    }, heroRef);

    return () => ctx.revert();
  }, [course.slug]);

  const handleExploreSyllabus = () => {
    const syllabusEl = document.getElementById("course-syllabus");
    if (syllabusEl) {
      syllabusEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F5F1EC] text-[#141414]"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto pt-6 pb-8 lg:pt-8 lg:pb-10 lg:min-h-[600px] flex flex-col justify-between">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="hero-stagger flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#655F59] mb-6"
        >
          <Link to="/" className="hover:text-[#EA580C] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            to="/offline-program/full-stack-development"
            className="hover:text-[#EA580C] transition-colors"
          >
            Offline Courses
          </Link>
          <span>/</span>
          <span className="text-[#141414] font-semibold">
            {course.displayName}
          </span>
        </nav>

        {/* Main Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-5">
            <p className="hero-stagger text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#EA580C]">
              {course.eyebrow}
            </p>

            <h1 className="hero-stagger text-[clamp(34px,4.2vw,58px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141414]">
              <span className="block">{course.heroTitleLine1}</span>
              <span className="relative inline-block text-[#EA580C] mt-1">
                {course.heroTitleLine2}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 16"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full h-3.5 overflow-visible"
                >
                  <path
                    d="M3 11C65 4 175 3 257 9"
                    stroke="#EA580C"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="280"
                    className="hero-brush-path"
                  />
                </svg>
              </span>
            </h1>

            <p className="hero-stagger text-[17px] lg:text-[18px] font-bold text-[#141414] pt-1">
              {course.subheading}
            </p>

            <p className="hero-stagger text-[15px] lg:text-[16px] text-[#655F59] leading-relaxed max-w-xl">
              {course.description}
            </p>

            {/* Course Meta */}
            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
              <div className="inline-flex items-center gap-2 bg-white border border-[#E5D9CB] rounded-full px-4 py-2 text-[13.5px] font-semibold text-[#141414]">
                <Clock size={15} className="text-[#EA580C]" />
                <span>Duration: {course.duration}</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white border border-[#E5D9CB] rounded-full px-4 py-2 text-[13.5px] font-semibold text-[#141414]">
                <MapPin size={15} className="text-[#EA580C]" />
                <span>Learning Mode: {course.learningMode}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={openEnquiry}
                className="
                  inline-flex items-center gap-2
                  bg-[#141414] text-white
                  px-6 py-3 rounded-full
                  text-[14.5px] font-semibold
                  hover:bg-[#EA580C]
                  transition-all duration-200
                  group cursor-pointer
                "
              >
                <span>Apply for Admission</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>

              <button
                type="button"
                onClick={handleExploreSyllabus}
                className="
                  inline-flex items-center gap-2
                  bg-white text-[#141414]
                  border border-[#E5D9CB]
                  px-6 py-3 rounded-full
                  text-[14.5px] font-semibold
                  hover:border-[#EA580C] hover:text-[#EA580C]
                  transition-all duration-200
                  cursor-pointer
                "
              >
                <BookOpen size={16} />
                <span>Explore Syllabus</span>
              </button>
            </div>
          </div>

          {/* Right Developer Workspace Composition */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-4 lg:py-0">
            {/* Subtle Orange Orbit Ring */}
            <div
              aria-hidden="true"
              className="
                hero-orbit-ring
                absolute w-[310px] h-[310px] sm:w-[390px] sm:h-[390px]
                rounded-full border border-dashed border-[#EA580C]/35
                pointer-events-none
              "
            />

            <div className="relative w-full max-w-[470px]">
              {/* Main Image */}
              <div className="hero-image-reveal rounded-[18px] overflow-hidden border border-[#E5D9CB] shadow-[0_20px_50px_-15px_rgba(20,20,20,0.18)] bg-white">
                <img
                  src={fullStackImg}
                  alt={course.displayName}
                  className="w-full h-[280px] sm:h-[340px] object-cover"
                />
              </div>

              {/* Floating Dark Coding Window */}
              <div
                className="
                  hero-code-window
                  mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-4
                  w-full sm:w-[275px]
                  bg-[#141414] text-[#F5F1EC]
                  rounded-[12px] p-3.5
                  border border-white/10
                  shadow-[0_16px_35px_-10px_rgba(0,0,0,0.35)]
                "
              >
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  <span className="ml-2 text-[10.5px] font-mono text-[#A39E98]">
                    app.js
                  </span>
                </div>
                <pre className="text-[11px] font-mono leading-[1.45] overflow-x-auto">
                  {course.codeSnippet.map((line, index) => (
                    <div key={index} className={line.color}>
                      {line.text}
                    </div>
                  ))}
                </pre>
              </div>

              {/* Minimal Floating Tech Stack Badges */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:-top-4 sm:-right-3 flex flex-wrap sm:flex-col gap-2">
                {course.stackBadges.map((badge) => {
                  const Icon = badgeIcons[badge.label] || Code2;
                  return (
                    <div
                      key={badge.label}
                      className="
                        hero-float-badge
                        flex items-center gap-2
                        bg-white/95 backdrop-blur-sm
                        border border-[#E5D9CB]
                        rounded-[10px] px-3 py-2
                        shadow-[0_8px_20px_-6px_rgba(20,20,20,0.12)]
                      "
                    >
                      <span className="w-6 h-6 rounded-[6px] bg-[#FFF3E8] text-[#EA580C] flex items-center justify-center shrink-0">
                        <Icon size={13.5} />
                      </span>
                      <div>
                        <p className="text-[11.5px] font-bold text-[#141414] leading-none">
                          {badge.label}
                        </p>
                        <p className="text-[10.5px] text-[#655F59] mt-0.5 leading-none">
                          {badge.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Decorative Strip */}
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-2 pt-6 mt-6 border-t border-[#E5D9CB] text-[11px] font-bold uppercase tracking-[0.2em] text-[#655F59]">
          <span>{course.stripLeft}</span>
          <span className="text-[#141414]">{course.stripRight}</span>
        </div>
      </div>
    </section>
  );
};

export default CourseHero;
