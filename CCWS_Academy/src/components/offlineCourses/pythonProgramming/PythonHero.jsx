import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Clock3, Code2, Sparkles } from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

const HIGHLIGHTS = [
  { icon: Clock3, title: "45 Days", subtitle: "Course Duration" },
  { icon: Code2, title: "Practical", subtitle: "Coding Experience" },
  { icon: Sparkles, title: "Beginner", subtitle: "Friendly Course" },
];

export default function PythonHero() {
  const heroRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();

  const handleExploreSyllabus = () => {
    const target = document.getElementById("python-curriculum");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useLayoutEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const contentEls = root.querySelectorAll(".py-content");
      const podium = root.querySelector(".py-podium");
      const blueHalf = root.querySelector(".py-blue-half");
      const yellowHalf = root.querySelector(".py-yellow-half");
      const sculptureFloat = root.querySelector(".py-sculpture-float");
      const archElements = root.querySelectorAll(".py-arch");
      const annotations = root.querySelectorAll(".py-annotation");
      const podiumBrand = root.querySelector(".py-podium-brand");

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // Stage 01 — Content Reveal (0 - 1.0s)
      if (contentEls.length) {
        tl.fromTo(
          contentEls,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          0
        );
      }

      // Stage 02 — Foundation (0.7 - 1.5s)
      if (podium) {
        tl.from(
          podium,
          { y: 28, scale: 0.9, opacity: 0, duration: 0.75 },
          0.7
        );
      }

      // Stage 03 & 04 — Sculpture Arrival & Assembly (1.3 - 3.3s)
      if (blueHalf) {
        tl.fromTo(
          blueHalf,
          { x: -48, y: -44, rotation: -10, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power3.inOut",
            clearProps: "transform,opacity",
          },
          1.3
        );
      }
      if (yellowHalf) {
        tl.fromTo(
          yellowHalf,
          { x: 48, y: 44, rotation: 10, opacity: 0 },
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power3.inOut",
            clearProps: "transform,opacity",
          },
          1.3
        );
      }

      // Stage 05 — Final Reveal (2.9 - 4.2s)
      if (archElements.length) {
        tl.from(
          archElements,
          { opacity: 0, scale: 0.94, duration: 0.7, stagger: 0.12 },
          2.9
        );
      }
      if (annotations.length) {
        tl.from(
          annotations,
          { y: 8, opacity: 0, duration: 0.55, stagger: 0.15 },
          3.15
        );
      }
      if (podiumBrand) {
        tl.from(podiumBrand, { opacity: 0, y: 6, duration: 0.45 }, 3.4);
      }

      // Subtle 6px floating motion after assembly
      if (sculptureFloat) {
        tl.to(
          sculptureFloat,
          {
            y: -6,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          4.0
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F5F1EC] pt-10 pb-8 text-[#141414] lg:pt-12 lg:pb-9"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Top Editorial Header */}
        <div className="py-content flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F97316]">THE ART OF LOGICAL THINKING</span>
          <span className="text-[#666666]">PYTHON PROGRAMMING / 45 DAYS</span>
        </div>
        <div className="py-content mt-3 h-px w-full bg-[#D1C4B4]" />

        {/* 48% Content / 52% Sculpture */}
        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.48fr_0.52fr] lg:gap-10">
          {/* Left Content */}
          <div>
            <h1 className="py-content text-4xl font-extrabold leading-[1.06] tracking-tight text-[#141414] sm:text-5xl lg:text-[54px]">
              <span className="block">Build Logic.</span>
              <span className="block">Break Limits.</span>
              <span className="block text-[#F97316]">Code Python.</span>
            </h1>

            <p className="py-content mt-4 max-w-lg text-sm leading-relaxed text-[#666666] sm:text-base">
              Master the art of programming, develop logical thinking and turn
              everyday problems into meaningful solutions with CCWS Academy.
            </p>

            <div className="py-content mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openEnquiry("Python Programming")}
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#F97316]"
              >
                <span>Apply for Admission</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleExploreSyllabus}
                className="inline-flex items-center gap-2 rounded-full border border-[#D1C4B4] bg-transparent px-6 py-3 text-sm font-semibold text-[#141414] transition-colors duration-300 hover:border-[#141414] hover:bg-white/60"
              >
                <span>Explore Syllabus</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="py-content mt-6 h-px w-full max-w-md bg-[#D1C4B4]" />

            <div className="py-content mt-4 grid max-w-md grid-cols-3 gap-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-2">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                    <div>
                      <p className="text-sm font-bold text-[#141414]">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#666666]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Premium Python Sculpture */}
          <div className="relative flex flex-col items-center justify-center py-4">
            {/* Soft radial background */}
            <div
              aria-hidden="true"
              className="py-arch pointer-events-none absolute h-80 w-80 rounded-full bg-white/60 blur-2xl"
            />

            {/* Concentric architectural circles & dashed lines */}
            <svg
              viewBox="0 0 420 380"
              className="py-arch pointer-events-none absolute inset-0 mx-auto h-full w-full max-w-[440px]"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="210"
                cy="170"
                r="142"
                stroke="#D1C4B4"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx="210"
                cy="170"
                r="108"
                stroke="#D1C4B4"
                strokeWidth="1"
              />
              {/* Thin orange dashed annotation connectors */}
              <path
                d="M72 78 H115 L140 105"
                stroke="#F97316"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                d="M348 232 H305 L280 205"
                stroke="#F97316"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Technical Annotations */}
            <div className="py-annotation absolute left-2 top-6 z-20 sm:left-6">
              <span className="rounded-full border border-[#D1C4B4] bg-[#FAF7F2] px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#141414] uppercase">
                01 / LOGIC
              </span>
            </div>
            <div className="py-annotation absolute bottom-20 right-2 z-20 sm:right-6">
              <span className="rounded-full border border-[#D1C4B4] bg-[#FAF7F2] px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#F97316] uppercase">
                02 / CREATION
              </span>
            </div>

            {/* 3D Python Sculpture */}
            <div className="py-sculpture-float relative z-20">
              <svg
                viewBox="0 0 256 256"
                className="h-[240px] w-[240px] drop-shadow-[0_18px_28px_rgba(20,20,20,0.16)] sm:h-[280px] sm:w-[280px] lg:h-[300px] lg:w-[300px]"
                role="img"
                aria-label="3D Python Programming Sculpture"
              >
                <defs>
                  <linearGradient id="pyBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#5A9FD4" />
                    <stop offset="100%" stopColor="#306998" />
                  </linearGradient>
                  <linearGradient id="pyYellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE873" />
                    <stop offset="100%" stopColor="#FFD43B" />
                  </linearGradient>
                </defs>

                {/* Blue Python Half */}
                <g className="py-blue-half">
                  {/* Subtle 3D extrusion depth */}
                  <path
                    d="M126.9 14c-57.8 0-54.2 25.1-54.2 25.1l.1 26h55.1v7.8H51.1S14 68.7 14 127.2s32.3 56.4 32.3 56.4h19.3v-27.1s-1-32.3 31.8-32.3h54.7s30.8.5 30.8-29.8V44.3S187.5 14 126.9 14z"
                    fill="#234E70"
                    transform="translate(4, 6)"
                  />
                  <path
                    d="M126.9 14c-57.8 0-54.2 25.1-54.2 25.1l.1 26h55.1v7.8H51.1S14 68.7 14 127.2s32.3 56.4 32.3 56.4h19.3v-27.1s-1-32.3 31.8-32.3h54.7s30.8.5 30.8-29.8V44.3S187.5 14 126.9 14zm-30.5 17.5a9.9 9.9 0 1 1 0 19.8 9.9 9.9 0 0 1 0-19.8z"
                    fill="url(#pyBlueGrad)"
                  />
                </g>

                {/* Yellow Python Half */}
                <g className="py-yellow-half">
                  {/* Subtle 3D extrusion depth */}
                  <path
                    d="M129.1 242c57.8 0 54.2-25.1 54.2-25.1l-.1-26h-55.1v-7.8h76.8s37.1 4.2 37.1-54.3-32.3-56.4-32.3-56.4h-19.3v27.1s1 32.3-31.8 32.3h-54.7s-30.8-.5-30.8 29.8v50.1S68.5 242 129.1 242z"
                    fill="#C9A21B"
                    transform="translate(4, 6)"
                  />
                  <path
                    d="M129.1 242c57.8 0 54.2-25.1 54.2-25.1l-.1-26h-55.1v-7.8h76.8s37.1 4.2 37.1-54.3-32.3-56.4-32.3-56.4h-19.3v27.1s1 32.3-31.8 32.3h-54.7s-30.8-.5-30.8 29.8v50.1S68.5 242 129.1 242zm30.5-17.5a9.9 9.9 0 1 1 0-19.8 9.9 9.9 0 0 1 0 19.8z"
                    fill="url(#pyYellowGrad)"
                  />
                </g>
              </svg>
            </div>

            {/* Circular Architectural Podium */}
            <div className="py-podium relative z-10 -mt-3 flex w-[230px] flex-col items-center sm:w-[260px]">
              <div className="h-7 w-full rounded-[50%] border-2 border-[#F97316]/75 bg-[#FAF7F2] shadow-inner" />
              <div
                className="-mt-3.5 flex h-12 w-full items-center justify-center rounded-b-[28px] border-x border-b border-[#D1C4B4] pt-2 shadow-md"
                style={{
                  background:
                    "linear-gradient(90deg, #D5C4B0 0%, #EFE6D9 50%, #C7B49C 100%)",
                }}
              >
                <span className="py-podium-brand text-[10px] font-bold tracking-[0.18em] text-[#141414] uppercase">
                  CCWS / PYTHON STUDIO
                </span>
              </div>
              <div
                aria-hidden="true"
                className="-mt-1.5 h-3.5 w-[88%] rounded-[50%] bg-[#141414]/20 blur-md"
              />
            </div>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-6">
          <div className="h-px w-full bg-[#D1C4B4]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#666666]">
              THINK &middot; CODE &middot; SOLVE &middot; CREATE
            </p>
            <p className="text-[#F97316]">BUILT WITH LOGIC</p>
          </div>
        </div>
      </div>
    </section>
  );
}
