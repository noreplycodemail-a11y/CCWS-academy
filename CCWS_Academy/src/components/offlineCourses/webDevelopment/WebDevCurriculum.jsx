import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { webDevCurriculumPhases } from "../../../data/webDevCurriculumData";

gsap.registerPlugin(ScrollTrigger);

const PhaseIllustration = ({ phaseId }) => {
  if (phaseId === "html") {
    return (
      <svg
        viewBox="0 0 140 140"
        className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
        aria-hidden="true"
      >
        <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
          <line x1="20" y1="30" x2="120" y2="30" />
          <line x1="20" y1="70" x2="120" y2="70" />
          <line x1="20" y1="110" x2="120" y2="110" />
          <line x1="40" y1="15" x2="40" y2="125" />
          <line x1="100" y1="15" x2="100" y2="125" />
        </g>
        {/* Geometric platform */}
        <polygon
          points="30,114 70,126 110,114 70,102"
          fill="#1F1F22"
          stroke="#F97316"
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        {/* Dimensional HTML5-inspired shield */}
        <g className="wd-curr-float">
          <polygon
            points="40,24 100,24 94,86 70,96 46,86"
            fill="#F97316"
          />
          <polygon
            points="70,24 100,24 94,86 70,96"
            fill="#EA580C"
          />
          <path
            d="M54 42 H86 L84 52 H64 L65 62 H83 L81 78 L70 82 L59 78 L58 68 H67 L68 72 L70 73 L74 72 L75 68 H57 Z"
            fill="#FFFFFF"
          />
        </g>
      </svg>
    );
  }

  if (phaseId === "css") {
    return (
      <svg
        viewBox="0 0 140 140"
        className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
        aria-hidden="true"
      >
        <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
          <line x1="20" y1="30" x2="120" y2="30" />
          <line x1="20" y1="70" x2="120" y2="70" />
          <line x1="20" y1="110" x2="120" y2="110" />
          <line x1="40" y1="15" x2="40" y2="125" />
          <line x1="100" y1="15" x2="100" y2="125" />
        </g>
        <polygon
          points="30,114 70,126 110,114 70,102"
          fill="#1F1F22"
          stroke="#FFFFFF"
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />
        {/* Layered CSS-inspired shield */}
        <g className="wd-curr-float">
          <polygon
            points="44,20 104,20 98,82 74,92 50,82"
            fill="none"
            stroke="#F97316"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          <polygon
            points="38,26 98,26 92,88 68,98 44,88"
            fill="#242428"
            stroke="#FFFFFF"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <rect x="52" y="42" width="32" height="7" rx="3.5" fill="#F97316" />
          <rect x="52" y="55" width="24" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="52" y="67" width="28" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
        </g>
      </svg>
    );
  }

  if (phaseId === "javascript") {
    return (
      <svg
        viewBox="0 0 140 140"
        className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
        aria-hidden="true"
      >
        <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
          <line x1="20" y1="30" x2="120" y2="30" />
          <line x1="20" y1="70" x2="120" y2="70" />
          <line x1="20" y1="110" x2="120" y2="110" />
          <line x1="40" y1="15" x2="40" y2="125" />
          <line x1="100" y1="15" x2="100" y2="125" />
        </g>
        <polygon
          points="28,112 70,126 112,112 70,98"
          fill="#1F1F22"
          stroke="#F97316"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        {/* Orange JS tile */}
        <g className="wd-curr-float">
          <rect
            x="38"
            y="28"
            width="64"
            height="64"
            rx="12"
            fill="#F97316"
          />
          <rect
            x="42"
            y="32"
            width="56"
            height="56"
            rx="9"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          <text
            x="70"
            y="73"
            textAnchor="middle"
            fill="#141414"
            fontSize="28"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 140 140"
      className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
      aria-hidden="true"
    >
      <g stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1">
        <line x1="20" y1="30" x2="120" y2="30" />
        <line x1="20" y1="70" x2="120" y2="70" />
        <line x1="20" y1="110" x2="120" y2="110" />
        <line x1="40" y1="15" x2="40" y2="125" />
        <line x1="100" y1="15" x2="100" y2="125" />
      </g>
      <polygon
        points="28,114 70,126 112,114 70,102"
        fill="#1F1F22"
        stroke="#FFFFFF"
        strokeOpacity="0.2"
        strokeWidth="1.2"
      />
      {/* Browser window + upward deployment arrow */}
      <g className="wd-curr-float">
        <rect
          x="28"
          y="34"
          width="84"
          height="58"
          rx="8"
          fill="#222226"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.3"
        />
        <line
          x1="28"
          y1="48"
          x2="112"
          y2="48"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <circle cx="38" cy="41" r="2.2" fill="#F97316" />
        <circle cx="46" cy="41" r="2.2" fill="#FFFFFF" fillOpacity="0.35" />
        <circle cx="54" cy="41" r="2.2" fill="#FFFFFF" fillOpacity="0.35" />
        <path
          d="M70 80 V56 M70 56 L60 66 M70 56 L80 66"
          fill="none"
          stroke="#F97316"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

const WebDevCurriculum = () => {
  const sectionRef = useRef(null);
  const panelContentRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activePhase = webDevCurriculumPhases[activeIndex];
  const progressPercent =
    (activeIndex / (webDevCurriculumPhases.length - 1)) * 100;

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      tl.from(".wd-curr-header", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
      })
        .from(
          ".wd-curr-track-line",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.35"
        )
        .from(
          ".wd-curr-phase-btn",
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.45"
        )
        .from(
          ".wd-curr-panel",
          {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.3"
        )
        .from(
          ".wd-curr-topic",
          {
            y: 12,
            opacity: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.3"
        );

      gsap.to(".wd-curr-float", {
        y: -5,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!panelContentRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".wd-curr-svg-wrap",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
      );

      gsap.fromTo(
        ".wd-curr-dynamic-text",
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: "power2.out" }
      );

      gsap.fromTo(
        ".wd-curr-topic",
        { opacity: 0, x: 8 },
        { opacity: 1, x: 0, duration: 0.35, stagger: 0.06, ease: "power2.out" }
      );
    }, panelContentRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? webDevCurriculumPhases.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === webDevCurriculumPhases.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="web-dev-curriculum"
      ref={sectionRef}
      className="scroll-mt-20 bg-[#F5F1EC] text-[#141414] py-10 lg:py-12"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Editorial Top Row */}
        <div className="wd-curr-header flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[#57524C] pb-3 border-b border-[#141414]/12">
          <span>THE LEARNING EXPERIENCE</span>
          <span>04 / COURSE CURRICULUM</span>
        </div>

        {/* Two-Column Heading Layout */}
        <div className="wd-curr-header mt-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-[1.9rem] sm:text-[2.35rem] lg:text-[2.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141414]">
              From Your First Line
              <span className="block text-[#F97316]">
                to Your First Website.
              </span>
            </h2>
            <p className="mt-2 text-[14.5px] sm:text-[15px] text-[#4A4540]">
              Four progressive phases. One complete learning experience.
            </p>
          </div>

          <div className="flex items-baseline gap-2.5 md:text-right shrink-0">
            <span className="text-[2.75rem] sm:text-[3.25rem] font-extrabold leading-none tracking-tight text-[#141414]">
              45
            </span>
            <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#57524C]">
              DAYS OF LEARNING
            </span>
          </div>
        </div>

        {/* Interactive Learning Track */}
        <div className="mt-7 relative">
          {/* Desktop Connecting Line */}
          <div
            className="wd-curr-track-line hidden md:block absolute top-[18px] left-[12.5%] right-[12.5%] h-[2px] bg-[#141414]/12"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#F97316] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div
            className="flex md:grid md:grid-cols-4 gap-3 md:gap-4 overflow-x-auto pb-2 md:pb-0 snap-x"
            role="tablist"
            aria-label="45-Day Web Development Learning Phases"
          >
            {webDevCurriculumPhases.map((phase, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className="wd-curr-phase-btn group relative flex flex-col items-center text-center min-w-[140px] md:min-w-0 snap-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-xl p-1"
                >
                  {/* Circular Indicator */}
                  <span
                    className={`relative z-10 flex items-center justify-center w-9 h-9 rounded-full text-[12px] font-bold transition-all duration-300 ${
                      isSelected
                        ? "bg-[#F97316] text-white ring-4 ring-[#F97316]/25"
                        : "bg-[#F5F1EC] border border-[#141414]/20 text-[#57524C] group-hover:border-[#F97316]/60 group-hover:text-[#141414]"
                    }`}
                  >
                    {phase.number}
                  </span>

                  {/* Label Pill */}
                  <div
                    className={`mt-2.5 w-full max-w-[165px] rounded-xl px-3 py-2 transition-all duration-300 ${
                      isSelected
                        ? "bg-[#141414] shadow-sm"
                        : "bg-transparent"
                    }`}
                  >
                    <p
                      className={`text-[13.5px] font-bold leading-tight transition-colors ${
                        isSelected ? "text-white" : "text-[#3F3A36]"
                      }`}
                    >
                      {phase.tech}
                    </p>
                    <p
                      className={`mt-0.5 text-[11px] font-semibold tracking-wide transition-colors ${
                        isSelected ? "text-[#F97316]" : "text-[#78716C]"
                      }`}
                    >
                      {phase.dayRange}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Matte-Black Curriculum Panel */}
        <div
          ref={panelContentRef}
          className="wd-curr-panel mt-5 rounded-2xl bg-[#141414] text-white p-6 lg:p-8 shadow-[0_20px_50px_-15px_rgba(20,20,20,0.25)]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
            {/* Left Side (~48%) */}
            <div className="w-full lg:w-[48%] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                  PHASE {activePhase.number} · {activePhase.dayRange}
                </span>
                <span
                  className="text-[2.2rem] font-extrabold leading-none tracking-tight text-transparent select-none"
                  style={{ WebkitTextStroke: "1px rgba(255,255,255,0.22)" }}
                  aria-hidden="true"
                >
                  {activePhase.number}
                </span>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="wd-curr-svg-wrap flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/8 p-3">
                  <PhaseIllustration phaseId={activePhase.id} />
                </div>

                <div className="space-y-2">
                  <h3 className="wd-curr-dynamic-text text-[1.45rem] sm:text-[1.65rem] font-extrabold leading-tight tracking-tight text-white">
                    {activePhase.heading}
                  </h3>
                  <p className="wd-curr-dynamic-text text-[13.5px] leading-[1.6] text-white/70">
                    {activePhase.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side (~52%) */}
            <div className="w-full lg:w-[52%] lg:border-l lg:border-white/10 lg:pl-8 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-white/55">
                  INSIDE THIS MODULE
                </span>
                <span className="text-[12px] font-semibold text-[#F97316]">
                  {activePhase.number} / 04
                </span>
              </div>

              <ul className="divide-y divide-white/10">
                {activePhase.topics.map((topic, idx) => (
                  <li
                    key={topic}
                    className="wd-curr-topic flex items-center gap-3.5 py-2.5 text-[13.5px] sm:text-[14px] font-medium text-white/90"
                  >
                    <span className="text-[11px] font-bold text-[#F97316] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous phase"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#F97316] hover:text-[#F97316] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next phase"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#F97316] hover:text-[#F97316] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-5 pt-3.5 border-t border-[#141414]/12 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#57524C] uppercase">
          <span>LEARN · EXPERIMENT · BUILD · LAUNCH</span>
          <span>04 LEARNING PHASES</span>
        </div>
      </div>
    </section>
  );
};

export default WebDevCurriculum;
