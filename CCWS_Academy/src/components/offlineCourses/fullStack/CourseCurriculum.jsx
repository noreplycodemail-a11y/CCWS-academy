import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CourseCurriculum = ({ curriculum }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const progressLineRef = useRef(null);
  const roadmapFillRef = useRef(null);
  const tabRefs = useRef([]);

  const phases = curriculum?.phases || [];
  const activePhase = phases[activeIndex] || phases[0];

  // Initial entrance animation (runs once, never touches active tab opacity)
  useEffect(() => {
    if (!sectionRef.current || !phases.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cc-heading-reveal",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".cc-panel-entrance",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [phases.length]);

  // Synchronized module switching, code typing, and progress bar
  useEffect(() => {
    if (!panelRef.current || !phases.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const progressPct = ((activeIndex + 1) / phases.length) * 100;
    const roadmapPct =
      phases.length > 1 ? (activeIndex / (phases.length - 1)) * 100 : 0;

    // Bring active tab into view on horizontally scrollable mobile viewports
    const activeTabEl = tabRefs.current[activeIndex];
    if (activeTabEl) {
      activeTabEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }

    if (prefersReducedMotion) {
      if (progressLineRef.current) {
        progressLineRef.current.style.width = `${progressPct}%`;
      }
      if (roadmapFillRef.current) {
        roadmapFillRef.current.style.width = `${roadmapPct}%`;
      }
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cc-switch-content",
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "all",
        }
      );

      gsap.fromTo(
        ".cc-code-line",
        { opacity: 0, x: -5 },
        {
          opacity: 1,
          x: 0,
          duration: 0.22,
          stagger: 0.05,
          ease: "power1.out",
          clearProps: "all",
        }
      );

      if (progressLineRef.current) {
        gsap.to(progressLineRef.current, {
          width: `${progressPct}%`,
          duration: 0.35,
          ease: "power2.out",
        });
      }

      if (roadmapFillRef.current) {
        gsap.to(roadmapFillRef.current, {
          width: `${roadmapPct}%`,
          duration: 0.35,
          ease: "power2.out",
        });
      }
    }, panelRef);

    return () => ctx.revert();
  }, [activeIndex, phases.length]);

  if (!curriculum || !phases.length || !activePhase) return null;

  const formatTwoDigits = (num) => String(num).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="course-syllabus"
      aria-label="Course Curriculum"
      className="bg-[#F5F1E9] text-[#141414] py-14 lg:py-16 overflow-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="cc-heading-reveal text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#EA580C]">
              {curriculum.eyebrow}
            </p>
            <h2 className="cc-heading-reveal text-[clamp(30px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.03em] mt-2">
              <span className="text-[#141414]">{curriculum.headingBlack} </span>
              <span className="text-[#EA580C]">{curriculum.headingOrange}</span>
            </h2>
            <p className="cc-heading-reveal text-[15px] lg:text-[16px] text-[#756F68] mt-2 max-w-2xl">
              {curriculum.description}
            </p>
          </div>

          <span className="cc-heading-reveal text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#756F68]">
            {curriculum.topRightLabel}
          </span>
        </div>

        {/* Two-Row Aligned Roadmap (Horizontally scrollable on mobile, 6-col on desktop) */}
        <div className="overflow-x-auto pb-2 mb-5 -mx-1 px-1">
          <div className="min-w-[760px] lg:min-w-0">
            {/* Top Row: Circular Indicators + Connecting Line */}
            <div className="relative grid grid-cols-6 gap-3 mb-3">
              {/* Background Dashed Track */}
              <div
                aria-hidden="true"
                className="absolute top-1/2 -translate-y-1/2 left-[8.33%] right-[8.33%] h-[2px] border-t border-dashed border-[#D6CBC0] z-0 pointer-events-none"
              >
                <div
                  ref={roadmapFillRef}
                  className="h-[2px] -mt-[1px] bg-[#EA580C]"
                  style={{
                    width: `${
                      phases.length > 1
                        ? (activeIndex / (phases.length - 1)) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

              {phases.map((phase, index) => {
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;

                return (
                  <div
                    key={`indicator-${phase.id}`}
                    className="relative z-10 flex justify-center"
                  >
                    <button
                      type="button"
                      aria-label={`Select ${phase.stepLabel}: ${phase.moduleName}`}
                      onClick={() => setActiveIndex(index)}
                      className={`
                        w-4 h-4 rounded-full border-2 transition-all duration-200 cursor-pointer
                        ${
                          isActive
                            ? "bg-[#EA580C] border-[#EA580C] ring-4 ring-[#EA580C]/20 scale-110"
                            : isCompleted
                            ? "bg-[#EA580C] border-[#EA580C]"
                            : "bg-[#FFFDFA] border-[#D6CBC0] hover:border-[#EA580C]"
                        }
                      `}
                    />
                  </div>
                );
              })}
            </div>

            {/* Bottom Row: 6 Equally Spaced Clickable Month Tabs */}
            <div
              role="tablist"
              aria-label="Curriculum Phases"
              className="grid grid-cols-6 gap-3"
            >
              {phases.map((phase, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={phase.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`
                      h-[60px] px-3.5 rounded-[10px]
                      border text-left transition-colors duration-200 cursor-pointer
                      flex flex-col justify-center
                      ${
                        isActive
                          ? "bg-[#141414] border-[#141414] text-white shadow-sm"
                          : "bg-[#FFFDFA] border-[#E5D9CB] text-[#141414] hover:border-[#EA580C]"
                      }
                    `}
                  >
                    <span
                      className={`text-[10.5px] font-bold uppercase tracking-[0.14em] leading-none ${
                        isActive ? "text-[#EA580C]" : "text-[#756F68]"
                      }`}
                    >
                      {phase.stepLabel}
                    </span>
                    <span className="text-[13.5px] font-bold truncate mt-1 leading-tight">
                      {phase.moduleName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Curriculum Content Panel */}
        <div
          ref={panelRef}
          className="cc-panel-entrance bg-white rounded-[12px] border border-[#E5D9CB] p-5 sm:p-6 lg:p-7 shadow-[0_8px_24px_-12px_rgba(20,20,20,0.06)]"
        >
          <div className="cc-switch-content grid grid-cols-1 lg:grid-cols-12 gap-7 items-center lg:min-h-[320px]">
            {/* Left Side: Module Details */}
            <div className="lg:col-span-6 space-y-3.5">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em]">
                <span className="text-[#EA580C]">
                  PHASE {activePhase.phaseNumber}
                </span>
                <span className="text-[#D6CBC0]">•</span>
                <span className="text-[#756F68]">{activePhase.category}</span>
              </div>

              <h3 className="text-[24px] sm:text-[27px] font-extrabold text-[#141414] leading-tight tracking-[-0.02em]">
                {activePhase.heading}
              </h3>

              <p className="text-[14.5px] text-[#756F68] leading-relaxed">
                {activePhase.description}
              </p>

              <ul className="space-y-2 pt-1">
                {activePhase.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-2.5 text-[14px] font-medium text-[#141414]"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#FFF3E8] text-[#EA580C] flex items-center justify-center shrink-0">
                      <Check size={12.5} strokeWidth={2.5} />
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Side: Dark Code Editor Visual */}
            <div className="lg:col-span-6">
              <div className="rounded-[12px] bg-[#141414] text-[#F5F1EC] border border-white/10 overflow-hidden shadow-[0_8px_20px_-8px_rgba(20,20,20,0.2)]">
                {/* Editor Header */}
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#1B1B1B]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                  </div>
                  <span className="text-[11.5px] font-mono text-[#9CA3AF]">
                    {activePhase.editorFilename}
                  </span>
                  <span className="w-8" />
                </div>

                {/* Code Lines with Line Numbers */}
                <div className="p-4 sm:p-5 font-mono text-[12.5px] leading-[1.65] overflow-x-auto">
                  {activePhase.codeLines.map((line, idx) => (
                    <div
                      key={`${activePhase.id}-${idx}`}
                      className="cc-code-line flex items-start gap-4"
                    >
                      <span className="text-[#52525B] select-none w-4 text-right shrink-0">
                        {idx + 1}
                      </span>
                      <span className={`${line.color} whitespace-pre`}>
                        {line.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Relevant Technology Logos */}
              <div className="flex flex-wrap items-center gap-2.5 mt-3">
                {activePhase.technologies.map((tech) => (
                  <div
                    key={tech.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F5F1E9] border border-[#E5D9CB] text-[12px] font-semibold text-[#141414]"
                  >
                    <i
                      className={`${tech.iconClass} text-[15px]`}
                      aria-hidden="true"
                    />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 mt-5 border-t border-[#E5D9CB]">
            <div className="flex items-center gap-4 flex-1 min-w-[200px]">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#141414] whitespace-nowrap">
                PHASE {formatTwoDigits(activeIndex + 1)} OF{" "}
                {formatTwoDigits(phases.length)}
              </span>

              <div className="flex-1 max-w-[240px] h-[3px] rounded-full bg-[#E5D9CB] overflow-hidden">
                <div
                  ref={progressLineRef}
                  className="h-full bg-[#EA580C] rounded-full"
                  style={{
                    width: `${((activeIndex + 1) / phases.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous phase"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                className="
                  w-9 h-9 rounded-full border border-[#E5D9CB]
                  flex items-center justify-center
                  text-[#141414] bg-white
                  hover:border-[#EA580C] hover:text-[#EA580C]
                  disabled:opacity-40 disabled:pointer-events-none
                  transition-colors cursor-pointer
                "
              >
                <ChevronLeft size={17} />
              </button>

              <button
                type="button"
                aria-label="Next phase"
                disabled={activeIndex === phases.length - 1}
                onClick={() =>
                  setActiveIndex((prev) =>
                    Math.min(phases.length - 1, prev + 1)
                  )
                }
                className="
                  w-9 h-9 rounded-full border border-[#E5D9CB]
                  flex items-center justify-center
                  text-[#141414] bg-white
                  hover:border-[#EA580C] hover:text-[#EA580C]
                  disabled:opacity-40 disabled:pointer-events-none
                  transition-colors cursor-pointer
                "
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseCurriculum;
