import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { mernProjectsData } from "../../../data/mernProjectsData";

gsap.registerPlugin(ScrollTrigger);

const MERNProjects = () => {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const pillsRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeProject = mernProjectsData[activeIndex];

  // Section entry animations
  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".mp-header-reveal", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".mp-nav-row", {
        y: 14,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.15,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".mp-preview-reveal", {
        clipPath: "inset(0 100% 0 0)",
        opacity: 0,
        duration: 0.75,
        delay: 0.2,
        ease: "power2.out",
        clearProps: "clipPath",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Project selection transitions
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.7,
            ease: "power2.out",
            clearProps: "clipPath",
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      if (pillsRef.current) {
        gsap.fromTo(
          pillsRef.current.children,
          { y: 8, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? mernProjectsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === mernProjectsData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F5F1EC] text-[#141414] py-10 lg:py-12 overflow-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Top Eyebrow Row */}
        <div className="mp-header-reveal flex items-center justify-between gap-4 pb-3 border-b border-[#D9CFC2]">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#655F59]">
            THE MERN PROJECT LAB
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#141414]">
            05 / LEARN BY BUILDING
          </span>
        </div>

        {/* Two-Column Heading Layout */}
        <div className="mp-header-reveal grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-end mt-4 mb-5">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#141414]">
              <span className="block">Beyond the Classroom.</span>
              <span className="block text-[#F97316]">Into the Real World.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[14px] text-[#655F59] leading-relaxed">
              Transform your technical knowledge into meaningful digital
              experiences by building practical applications.
            </p>
          </div>
        </div>

        {/* Main Project Showcase: ~42% Left (5 cols) / ~58% Right (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left Project Navigation + Functionalities (~42%) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#655F59] mb-2.5">
                EXPLORE THE PROJECTS
              </p>

              <div className="divide-y divide-[#D9CFC2] border-t border-b border-[#D9CFC2]">
                {mernProjectsData.map((project, idx) => {
                  const isActive = idx === activeIndex;

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-current={isActive ? "true" : undefined}
                      className={`mp-nav-row w-full text-left px-4 py-3 transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        isActive
                          ? "bg-[#141414] text-white"
                          : "bg-transparent text-[#141414] hover:bg-[#EDE6DD]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-mono text-[12px] font-bold shrink-0 ${
                              isActive ? "text-[#F97316]" : "text-[#655F59]"
                            }`}
                          >
                            {project.number}
                          </span>
                          <span className="text-[14.5px] font-bold truncate">
                            {project.name}
                          </span>
                        </div>

                        <ArrowUpRight
                          size={15}
                          className={`shrink-0 transition-transform duration-300 ${
                            isActive
                              ? "text-[#F97316] translate-x-0.5 -translate-y-0.5"
                              : "text-[#655F59]"
                          }`}
                        />
                      </div>

                      {isActive && (
                        <div className="mt-2 pl-7 space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                            {project.category}
                          </p>
                          <p className="text-[12px] text-[#D1D5DB] leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Functionalities (moved to left column) */}
            <div className="pt-1">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#655F59] mb-2">
                PROJECT FUNCTIONALITIES
              </p>
              <div ref={pillsRef} className="flex flex-wrap gap-2">
                {activeProject.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 rounded-full border border-[#D4C5B3] bg-transparent text-[12px] font-medium text-[#141414]"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Application Preview (~58%) */}
          <div className="lg:col-span-7 min-w-0 flex flex-col">
            <div className="mp-preview-reveal bg-[#E7DDD2] rounded-xl p-4 lg:p-5 h-full flex flex-col justify-between">
              {/* Top Canvas Header */}
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#141414]">
                  {activeProject.category}
                </span>
                <span className="font-mono text-[22px] sm:text-[24px] font-extrabold leading-none text-[#141414]/25 select-none">
                  {activeProject.number}
                </span>
              </div>

              {/* Minimal Browser Frame */}
              <div className="rounded-lg overflow-hidden border border-[#141414]/15 bg-[#141414]">
                {/* Thin Dark Title Bar */}
                <div className="flex items-center justify-between px-3.5 py-2 bg-[#1C1C1C] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#9CA3AF] truncate">
                    ccws-lab / {activeProject.id}
                  </span>
                  <span className="w-6" />
                </div>

                {/* Controlled Responsive Screenshot Container */}
                <div
                  ref={imageWrapRef}
                  className="h-[210px] sm:h-[250px] lg:h-[280px] w-full overflow-hidden bg-[#141414] flex items-center justify-center"
                >
                  <img
                    ref={imageRef}
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Bottom Canvas Controls */}
              <div className="mt-3 flex items-center justify-between gap-4">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#655F59]">
                  APPLICATION PREVIEW
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="w-8 h-8 rounded-full border border-[#141414]/20 bg-white/70 hover:bg-[#141414] hover:text-white flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="w-8 h-8 rounded-full border border-[#141414]/20 bg-white/70 hover:bg-[#141414] hover:text-white flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Decorative Strip */}
        <div className="mt-5 pt-3 border-t border-[#D9CFC2] flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#655F59]">
            DESIGN · DEVELOP · TEST · DEPLOY
          </span>

          {/* Clickable Project Progress Indicators */}
          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Project selector"
          >
            {mernProjectsData.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${project.name}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                    isActive
                      ? "w-7 bg-[#F97316]"
                      : "w-3 bg-[#D4C5B3] hover:bg-[#9CA3AF]"
                  }`}
                />
              );
            })}
          </div>

          <span className="font-mono text-[11px] font-bold text-[#141414]">
            {activeProject.number} / 0{mernProjectsData.length}
          </span>
        </div>
      </div>
    </section>
  );
};

export default MERNProjects;
