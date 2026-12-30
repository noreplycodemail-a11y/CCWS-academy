import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowUpRight, BookOpen, Clock, FolderKanban, Users } from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";
import mernStackImg from "../../../assets/images/mern-stack.webp";

const infoCards = [
  {
    icon: Clock,
    title: "6 Months",
    subtitle: "Duration",
  },
  {
    icon: FolderKanban,
    title: "Live Projects",
    subtitle: "Hands-on Builds",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    subtitle: "1-on-1 Guidance",
  },
];

const MERNHero = () => {
  const heroRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();

  useEffect(() => {
    if (!heroRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".mern-hero-line", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(".mern-hero-fade", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        delay: 0.25,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(".mern-hero-visual", {
        y: 18,
        opacity: 0,
        duration: 0.75,
        delay: 0.15,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.to(".mern-hero-float", {
        y: -7,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleExploreSyllabus = () => {
    const syllabusEl = document.getElementById("mern-curriculum");
    if (syllabusEl) {
      syllabusEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F5F1EC] text-[#141414]"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto pt-6 pb-8 lg:pt-8 lg:pb-10 flex flex-col justify-between">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mern-hero-fade flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#655F59] mb-6"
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
            MERN Stack Development
          </span>
        </nav>

        {/* Main Two-Column Content: 46% Left / 54% Right */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8 my-auto">
          {/* Left Content (46%) */}
          <div className="w-full lg:w-[46%] space-y-5">
            <p className="mern-hero-line text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#EA580C]">
              MASTER THE MERN STACK
            </p>

            <h1 className="text-[clamp(32px,4vw,54px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141414]">
              <span className="mern-hero-line block">Build Powerful</span>
              <span className="mern-hero-line block">Web Applications</span>
              <span className="mern-hero-line block">
                with{" "}
                <span className="text-[#EA580C]">MERN Stack.</span>
              </span>
            </h1>

            <p className="mern-hero-fade text-[15px] lg:text-[16px] text-[#655F59] leading-relaxed max-w-xl">
              Master MongoDB, Express.js, React and Node.js to build modern,
              scalable and real-world web applications.
            </p>

            {/* Three Compact Information Cards */}
            <div className="mern-hero-fade grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {infoCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 bg-white border border-[#E5D9CB] rounded-xl px-3.5 py-2.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#FFF4ED] flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-[#EA580C]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold text-[#141414] leading-tight truncate">
                        {item.title}
                      </p>
                      <p className="text-[11.5px] text-[#655F59] leading-tight mt-0.5 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="mern-hero-fade flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={openEnquiry}
                className="inline-flex items-center gap-2 bg-[#141414] hover:bg-[#2A2A2A] text-white text-[14px] font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                <span>Apply for Admission</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                type="button"
                onClick={handleExploreSyllabus}
                className="inline-flex items-center gap-2 bg-transparent hover:bg-white text-[#141414] border border-[#D4C5B3] hover:border-[#141414] text-[14px] font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                <BookOpen size={15} className="text-[#EA580C]" />
                <span>Explore Syllabus</span>
              </button>
            </div>
          </div>

          {/* Right Visual (54%) */}
          <div className="w-full lg:w-[54%] flex items-center justify-center">
            <div className="mern-hero-visual w-full max-w-[680px]">
              <img
                src={mernStackImg}
                alt="MERN Stack Development — MongoDB, Express.js, React and Node.js"
                className="mern-hero-float w-full h-auto object-contain select-none"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Bottom Decorative Strip */}
        <div className="mt-8 pt-4 border-t border-[#E5D9CB] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#655F59]">
          <span>CODE · CONNECT · BUILD · DEPLOY</span>
          <span>THE MERN DEVELOPER JOURNEY</span>
        </div>
      </div>
    </section>
  );
};

export default MERNHero;
