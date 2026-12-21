
import { useLayoutEffect, useRef, useState } from "react";
import { useEnquiryModal } from "../../context/EnquiryModalContext";
import {
  Compass,
  MessagesSquare,
  ClipboardCheck,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@fontsource-variable/plus-jakarta-sans";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Discover.",
    description: "Choose the program that aligns with your career goals.",
    icon: Compass,
    background: "#EDE3D7",
    height: 220,
  },
  {
    number: "02",
    title: "Connect.",
    description: "Discuss your ambitions with our academy team.",
    icon: MessagesSquare,
    background: "#E5D7C7",
    height: 250,
  },
  {
    number: "03",
    title: "Enroll.",
    description: "Complete admission for your selected program.",
    icon: ClipboardCheck,
    background: "#D9C7B4",
    height: 280,
  },
  {
    number: "04",
    title: "Begin.",
    description: "Start learning and building your future.",
    icon: GraduationCap,
    background: "#252525",
    height: 310,
  },
];

const AdmissionProcess = () => {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(3);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "bottom top",
            once: true,
          },
        });

        tl.from(select(".ap-eyebrow"), {
          y: 15,
          opacity: 0,
          duration: 0.5,
        })
          .from(
            select(".ap-heading"),
            {
              yPercent: 110,
              stagger: 0.12,
              duration: 0.8,
            },
            0.1
          )
          .from(
            select(".ap-brush"),
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.7,
            },
            0.5
          )
          .from(
            select(".ap-description"),
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
            },
            0.3
          )
          .from(
            select(".ap-step"),
            {
              y: 45,
              opacity: 0,
              clipPath: "inset(100% 0 0 0)",
              stagger: 0.12,
              duration: 0.85,
            },
            0.5
          )
          .from(
            select(".ap-number"),
            {
              y: 20,
              opacity: 0,
              stagger: 0.1,
              duration: 0.5,
            },
            0.9
          )
          .from(
            select(".ap-bottom"),
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
            },
            1.1
          );
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="admission-process"
      className="relative w-full overflow-hidden bg-[#F8F4EE] py-9 sm:py-11 lg:py-12"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      <div className="mx-auto w-[90%] max-w-[1440px]">

        {/* ================= EYEBROW ================= */}

        <div className="ap-eyebrow flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#EA580C]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#EA580C]">
              The Admission Journey
            </span>
          </div>

          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.15em] text-[#978777] sm:block">
            Your Next Chapter / 04
          </span>
        </div>

        {/* ================= HEADING ================= */}

        <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <h2 className="font-extrabold leading-[1.08] tracking-[-0.06em]">

            <span className="block overflow-hidden pb-1">
              <span className="ap-heading block text-[clamp(35px,4.6vw,66px)] text-[#141414]">
                Great Futures
              </span>
            </span>

            <span className="relative inline-block">

              <span className="block overflow-hidden pb-3">
                <span className="ap-heading block text-[clamp(38px,5vw,70px)] text-[#EA580C]">
                  Start Here.
                </span>
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 350 18"
                preserveAspectRatio="none"
                className="ap-brush absolute -bottom-1 left-0 h-[9px] w-[95%]"
              >
                <path
                  d="M2 12 Q145 -5 348 8 Q180 4 2 17 Z"
                  fill="#EA580C"
                />
              </svg>

            </span>
          </h2>

          <div className="ap-description max-w-[410px]">

            <ArrowUpRight
              size={62}
              strokeWidth={0.8}
              className="mb-3 ml-auto hidden text-[#CDB7A2] lg:block"
            />

            <p className="text-sm leading-[1.85] text-[#77716B] sm:text-[15px]">
              Every ambition deserves a beginning. Take four
              simple steps towards a future built on skills,
              confidence and possibilities.
            </p>

            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#EA580C]">
              Four Steps. One New Beginning.
            </p>
          </div>
        </div>

        {/* ================= STAIRCASE STEPS ================= */}

        <div className="mt-8 grid grid-cols-1 items-end gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">

          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeStep === index;
            const isDark = isActive || index === 3;

            return (
              <button
                key={step.number}
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => setActiveStep(index)}
                onClick={() => setActiveStep(index)}
                style={{
                  "--step-height": `${step.height}px`,
                  backgroundColor: isActive
                    ? "#141414"
                    : step.background,
                }}
                className="ap-step group relative isolate flex min-h-[220px] w-full cursor-pointer flex-col justify-between overflow-hidden border-t-2 border-[#EA580C] p-5 text-left transition-colors duration-500 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-[#EA580C] lg:min-h-[var(--step-height)] lg:p-5 motion-reduce:transition-none"
              >

                {/* Decorative geometry */}

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 -z-10 h-44 w-44 rotate-45 border opacity-10 transition-transform duration-700 motion-safe:group-hover:rotate-[65deg] ${
                    isDark ? "border-white" : "border-black"
                  }`}
                />

                {/* Icons */}

                <div className="flex items-center justify-between">

                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#EA580C] transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
                  />

                  <ArrowUpRight
                    size={21}
                    strokeWidth={1.4}
                    className="text-[#EA580C] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  />

                </div>

                {/* Outline number */}

                <span
                  className="ap-number my-2 block select-none text-[clamp(54px,5.5vw,76px)] font-extrabold leading-none tracking-[-0.08em] transition-colors duration-500"
                  style={{
                    color: isActive
                      ? "rgba(234,88,12,0.15)"
                      : "transparent",
                    WebkitTextStroke: `1px ${
                      isDark ? "#F97316" : "#A88D73"
                    }`,
                  }}
                >
                  {step.number}
                </span>

                {/* Content */}

                <div>
                  <h3
                    className={`text-[clamp(23px,2.2vw,32px)] font-extrabold tracking-[-0.045em] transition-colors duration-500 ${
                      isDark ? "text-white" : "text-[#141414]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`mt-2 max-w-[240px] text-[13px] leading-relaxed transition-colors duration-500 ${
                      isDark
                        ? "text-[#C5C5C5]"
                        : "text-[#6D6258]"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Active bottom border */}

                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#EA580C] transition-transform duration-500 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* ================= PROGRESS LINE ================= */}

        <div
          aria-hidden="true"
          className="relative mt-5 hidden h-3 items-center lg:flex"
        >
          <div className="absolute inset-x-0 h-px bg-[#D7C5B3]" />

          <div
            className="absolute left-0 h-[2px] bg-[#EA580C] transition-[width] duration-700 motion-reduce:transition-none"
            style={{
              width: `${((activeStep + 1) / steps.length) * 100}%`,
            }}
          />

          <div className="relative grid w-full grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex justify-center">
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                    index <= activeStep
                      ? "bg-[#EA580C]"
                      : "bg-[#BFA994]"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div className="ap-bottom mt-6 flex flex-col justify-between gap-4 border-t border-[#DED1C4] pt-5 sm:flex-row sm:items-center">

          <div>
            <h3 className="text-lg font-bold tracking-tight text-[#141414]">
              Your future is one step closer.
            </h3>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#927D6B]">
              Explore. Connect. Learn. Grow.
            </p>
          </div>

          <button
            type="button"
            onClick={useEnquiryModal().openEnquiry}
            className="group relative isolate inline-flex w-fit shrink-0 cursor-pointer items-center gap-5 overflow-hidden rounded-full bg-[#141414] px-6 py-3.5 text-[13px] font-semibold text-white"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-[#EA580C] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
            />

            Start Your Journey

            <ArrowUpRight
              size={18}
              className="text-[#F97316] transition-all duration-300 group-hover:text-white motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </button>
        </div>

      </div>
    </section>
  );
};

export default AdmissionProcess;
