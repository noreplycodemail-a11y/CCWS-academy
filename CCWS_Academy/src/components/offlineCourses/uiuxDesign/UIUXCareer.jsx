import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const careerSteps = [
  {
    id: "visual-designer",
    number: "01",
    title: "Visual Designer",
    label: "Visual Communication",
    skills: ["Color theory", "Typography", "Visual composition"],
    heightPx: 76,
    isFinal: false,
  },
  {
    id: "ui-designer",
    number: "02",
    title: "UI Designer",
    label: "Interface Design",
    skills: ["Interface layouts", "Figma", "UI components"],
    heightPx: 106,
    isFinal: false,
  },
  {
    id: "ux-designer",
    number: "03",
    title: "UX Designer",
    label: "User Experience",
    skills: ["User research", "Wireframing", "Usability"],
    heightPx: 136,
    isFinal: false,
  },
  {
    id: "interaction-designer",
    number: "04",
    title: "Interaction Designer",
    label: "Digital Interactions",
    skills: ["User flows", "Interactive prototypes", "Micro-interactions"],
    heightPx: 166,
    isFinal: false,
  },
  {
    id: "product-designer",
    number: "05",
    title: "Product Designer",
    label: "Product Experiences",
    skills: ["Design thinking", "Design systems", "Product experience design"],
    heightPx: 198,
    isFinal: true,
  },
];

function CareerIllustration({ id, isActive }) {
  const strokeColor = isActive ? "#F97316" : "#A3A3A3";

  if (id === "visual-designer") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7" aria-hidden="true">
        <circle cx="14" cy="18" r="8" stroke={strokeColor} strokeWidth="1.5" />
        <circle cx="22" cy="18" r="8" stroke="#F97316" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id === "ui-designer") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7" aria-hidden="true">
        <rect
          x="5"
          y="7"
          width="26"
          height="22"
          rx="3"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <line x1="5" y1="13" x2="31" y2="13" stroke={strokeColor} strokeWidth="1.2" />
        <rect x="9" y="17" width="10" height="7" rx="1.5" stroke="#F97316" strokeWidth="1.4" />
      </svg>
    );
  }

  if (id === "ux-designer") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7" aria-hidden="true">
        <circle cx="9" cy="18" r="3.5" stroke={strokeColor} strokeWidth="1.5" />
        <circle cx="27" cy="11" r="3.5" stroke="#F97316" strokeWidth="1.5" />
        <circle cx="27" cy="25" r="3.5" stroke={strokeColor} strokeWidth="1.5" />
        <path
          d="M12.5 18 H19 V11 H23.5 M19 18 V25 H23.5"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "interaction-designer") {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7" aria-hidden="true">
        <rect x="5" y="9" width="11" height="18" rx="2" stroke={strokeColor} strokeWidth="1.4" />
        <rect x="20" y="9" width="11" height="18" rx="2" stroke={strokeColor} strokeWidth="1.4" />
        <path
          d="M13 18 C16 14, 19 22, 23 18"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // product-designer
  return (
    <svg viewBox="0 0 36 36" fill="none" className="h-7 w-7" aria-hidden="true">
      <path d="M18 7 L30 12 L18 17 L6 12 Z" stroke="#F97316" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M6 18 L18 23 L30 18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 24 L18 29 L30 24" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function UIUXCareer() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCareer = careerSteps[activeIndex];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !section.isConnected) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(section);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      // Stage 01 — Section Entrance
      const headerItems = select("[data-car-header]");
      if (headerItems.length) {
        tl.fromTo(
          headerItems,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, immediateRender: false, clearProps: "transform,opacity" },
          0
        );
      }

      const topDivider = select("[data-car-divider-top]");
      if (topDivider.length) {
        tl.fromTo(
          topDivider,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.65,
            immediateRender: false,
            clearProps: "transform",
          },
          0.08
        );
      }

      const heading = select("[data-car-heading]");
      if (heading.length) {
        tl.fromTo(
          heading,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, immediateRender: false, clearProps: "transform,opacity" },
          0.16
        );
      }

      // Stage 02 & 03 — Build the Staircase from ground baseline
      const steps = select("[data-car-step]");
      if (steps.length) {
        tl.fromTo(
          steps,
          { scaleY: 0.25, opacity: 0.6 },
          {
            scaleY: 1,
            opacity: 1,
            transformOrigin: "bottom center",
            duration: 0.9,
            stagger: 0.35,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.45
        );
      }

      // Stage 04 — Career Content Reveal
      const contents = select("[data-car-content]");
      if (contents.length) {
        tl.fromTo(
          contents,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.35,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.85
        );
      }

      // Stage 06 — Bottom Editorial Strip
      const footer = select("[data-car-footer]");
      if (footer.length) {
        tl.fromTo(
          footer,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, immediateRender: false, clearProps: "transform,opacity" },
          2.2
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Career Opportunities"
      className="bg-[#141414] py-10 text-white sm:py-12"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span
            data-car-header
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F97316]"
          >
            TAKE YOUR CREATIVITY FURTHER
          </span>
          <span
            data-car-header
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A3A3A3]"
          >
            06 / CAREER OPPORTUNITIES
          </span>
        </div>

        <div
          data-car-divider-top
          className="h-px w-full bg-[#363636]"
          aria-hidden="true"
        />

        {/* Left-aligned Two-Line Heading */}
        <div data-car-heading className="max-w-xl pt-6 pb-6">
          <h2 className="text-[36px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[42px] lg:text-[46px]">
            <span className="block text-white">Step Into Your</span>
            <span className="block text-[#F97316]">Creative Future.</span>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#A3A3A3] sm:text-[15px]">
            Turn your creative skills into professional possibilities.
          </p>
        </div>

        {/* Desktop & Tablet Architectural 3D Staircase */}
        <div className="hidden md:block">
          <div className="relative mx-auto w-full max-w-[1440px]">
            <div className="grid grid-cols-5 items-end gap-0">
              {careerSteps.map((step, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className="group flex cursor-pointer flex-col items-stretch text-left focus-visible:outline-none"
                  >
                    {/* Career Content Above Platform */}
                    <div
                      data-car-content
                      className="mb-3 pr-3 transition-transform duration-300"
                    >
                      <div className="mb-2 transition-transform duration-300 group-hover:-translate-y-1">
                        <CareerIllustration id={step.id} isActive={isActive} />
                      </div>
                      <h3
                        className={`text-[15px] font-bold leading-snug tracking-tight transition-colors duration-300 lg:text-[17px] ${
                          isActive || step.isFinal
                            ? "text-[#F97316]"
                            : "text-white group-hover:text-[#F97316]"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] text-[#A3A3A3] lg:text-[12px]">
                        {step.label}
                      </p>
                    </div>

                    {/* 3D Architectural Step */}
                    <div
                      data-car-step
                      className="relative flex w-full flex-col"
                      style={{ height: `${step.heightPx}px` }}
                    >
                      {/* Visible Top Platform */}
                      <div
                        className={`h-3 w-full border-t transition-colors duration-300 ${
                          step.isFinal
                            ? "border-[#FB923C] bg-[#FB923C]"
                            : isActive
                            ? "border-[#F97316] bg-[#45413D]"
                            : "border-white/15 bg-[#45413D] group-hover:border-[#F97316]"
                        }`}
                        style={{
                          clipPath: "polygon(4% 0%, 100% 0%, 96% 100%, 0% 100%)",
                        }}
                      />

                      {/* Front Surface + Side Surface */}
                      <div className="relative flex flex-1">
                        <div
                          className={`flex flex-1 items-end justify-between border-r px-3.5 pb-3 transition-colors duration-300 ${
                            step.isFinal
                              ? "border-[#C2410C] bg-[#F97316]"
                              : "border-[#1C1C1C] bg-[#292929]"
                          }`}
                        >
                          <span
                            className={`text-[22px] font-extrabold leading-none tracking-tight lg:text-[26px] ${
                              step.isFinal ? "text-white/90" : "text-white/20"
                            }`}
                          >
                            {step.number}
                          </span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                              step.isFinal
                                ? "bg-white"
                                : isActive
                                ? "bg-[#F97316]"
                                : "bg-white/20 group-hover:bg-[#F97316]"
                            }`}
                          />
                        </div>
                        {/* Darker Side Surface */}
                        <div
                          className={`w-2.5 ${
                            step.isFinal ? "bg-[#C2410C]" : "bg-[#1C1C1C]"
                          }`}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Shared Ground Baseline & Subtle Floor Shadow */}
            <div className="h-px w-full bg-[#363636]" aria-hidden="true" />
            <div
              className="mx-auto h-3 w-[96%] rounded-b-full bg-black/40 blur-sm"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Mobile Vertical Ascending Career Journey */}
        <div className="space-y-3 md:hidden">
          {careerSteps.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-colors duration-300 ${
                  step.isFinal
                    ? "border-[#F97316] bg-[#F97316]/15"
                    : isActive
                    ? "border-[#F97316]/70 bg-[#292929]"
                    : "border-[#363636] bg-[#1C1C1C]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`text-[18px] font-extrabold ${
                      step.isFinal || isActive ? "text-[#F97316]" : "text-white/30"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-[12px] text-[#A3A3A3]">{step.label}</p>
                  </div>
                </div>
                <CareerIllustration id={step.id} isActive={isActive || step.isFinal} />
              </button>
            );
          })}
        </div>

        {/* Compact Shared Skills Information Bar */}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-[#363636] bg-[#1C1C1C] px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
              {activeCareer.number} / {activeCareer.title}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {activeCareer.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[#363636] bg-[#292929] px-3 py-1 text-[11px] font-medium text-[#E5E5E5]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div
          data-car-footer
          className="mt-7 h-px w-full bg-[#363636]"
          aria-hidden="true"
        />
        <div
          data-car-footer
          className="flex flex-wrap items-center justify-between gap-2 pt-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3A3A3] sm:text-[11px]">
            LEARN · PRACTICE · CREATE · GROW
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316] sm:text-[11px]">
            YOUR NEXT CHAPTER
          </span>
        </div>
      </div>
    </section>
  );
}
