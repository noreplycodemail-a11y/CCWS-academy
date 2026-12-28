import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DESTINATIONS = [
  {
    id: "python-dev",
    number: "DESTINATION 01",
    title: "Python Developer",
    subtitle: "Software & Application Development",
    pathway:
      "Potential pathway into desktop tools, CLI utilities, and full-cycle software engineering with Python.",
    pathD: "M 0 180 C 90 180, 110 34, 240 34",
  },
  {
    id: "backend-dev",
    number: "DESTINATION 02",
    title: "Backend Developer",
    subtitle: "APIs & Server-Side Development",
    pathway:
      "Build server-side logic, REST APIs, and database-driven backends (pair with Django/FastAPI & SQL).",
    pathD: "M 0 180 C 95 180, 115 107, 240 107",
  },
  {
    id: "data-analyst",
    number: "DESTINATION 03",
    title: "Data Analyst",
    subtitle: "Data Visualization & Insights",
    pathway:
      "Explore datasets, automate reporting, and uncover trends (pair with Pandas, NumPy & visualization).",
    pathD: "M 0 180 L 240 180",
  },
  {
    id: "automation-eng",
    number: "DESTINATION 04",
    title: "Automation Engineer",
    subtitle: "Scripting & Process Automation",
    pathway:
      "Streamline repetitive workflows, file pipelines, and testing scripts across modern engineering teams.",
    pathD: "M 0 180 C 95 180, 115 253, 240 253",
  },
  {
    id: "ai-ml-dev",
    number: "DESTINATION 05",
    title: "AI / ML Developer",
    subtitle: "Artificial Intelligence & Machine Learning",
    pathway:
      "Use Python as your foundation for machine learning workflows (with further specialization in ML libraries).",
    pathD: "M 0 180 C 90 180, 110 326, 240 326",
  },
];

export default function PythonCareer() {
  const sectionRef = useRef(null);
  const trackRefs = useRef([]);
  const pulseDotRef = useRef(null);
  const infoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDest = DESTINATIONS[activeIndex];

  // Animate orange indicator along the active SVG track using getPointAtLength
  useEffect(() => {
    const pathEl = trackRefs.current[activeIndex];
    const dotEl = pulseDotRef.current;
    const infoEl = infoRef.current;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (infoEl && !prefersReducedMotion) {
      gsap.fromTo(
        infoEl,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }

    if (!pathEl || !dotEl || prefersReducedMotion) return;

    const length = pathEl.getTotalLength();
    const proxy = { dist: 0 };
    const tween = gsap.to(proxy, {
      dist: length,
      duration: 0.85,
      ease: "power2.inOut",
      onUpdate: () => {
        const pt = pathEl.getPointAtLength(proxy.dist);
        dotEl.setAttribute("cx", String(pt.x));
        dotEl.setAttribute("cy", String(pt.y));
      },
    });

    return () => tween.kill();
  }, [activeIndex]);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const pedestal = root.querySelector(".career-pedestal");
      const core = root.querySelector(".career-core");
      const tracks = root.querySelectorAll(".career-track");
      const dests = root.querySelectorAll(".career-dest");
      const nav = root.querySelector(".career-nav");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (pedestal) {
        tl.from(pedestal, { y: 24, opacity: 0, duration: 0.65 }, 0);
      }
      if (core) {
        tl.from(core, { y: 20, opacity: 0, duration: 0.7 }, 0.35);
      }
      if (tracks.length) {
        tl.from(
          tracks,
          { strokeDasharray: 320, strokeDashoffset: 320, stagger: 0.16, duration: 0.8 },
          0.9
        );
      }
      if (dests.length) {
        tl.from(
          dests,
          { x: 14, opacity: 0, stagger: 0.14, duration: 0.45, clearProps: "transform,opacity" },
          1.7
        );
      }
      if (nav) {
        tl.from(nav, { y: 12, opacity: 0, duration: 0.5 }, 2.6);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141414] py-9 text-white lg:py-11"
    >
      {/* Subtle Technical Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto w-[92%] max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">EVERY SKILL OPENS A NEW DIRECTION</span>
          <span className="text-[#AAAAAA]">06 / CAREER OPPORTUNITIES</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#292929]" />

        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            One Starting Point.{" "}
            <span className="text-[#F47B20]">Extraordinary Destinations.</span>
          </h2>
          <p className="mt-2 text-sm text-[#AAAAAA] sm:text-base">
            Discover where your Python programming journey can take you.
          </p>
        </div>

        {/* Main 3-Area Career Express Network */}
        <div className="mt-7 grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.3fr_0.35fr_0.35fr] lg:gap-0">
          {/* Left Side — Python Central Station (30%) */}
          <div className="relative flex flex-col items-center text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#D6C3A6]/10 blur-2xl"
            />
            <div className="career-core relative z-20">
              <svg
                viewBox="0 0 128 128"
                className="h-24 w-24 drop-shadow-[0_14px_22px_rgba(0,0,0,0.5)] sm:h-28 sm:w-28"
                role="img"
                aria-label="Python Central Station Logo"
              >
                <path
                  d="M63.4 7c-28.9 0-27.1 12.5-27.1 12.5l.1 13h27.5v3.9H25.5S7 34.3 7 63.6s16.1 28.2 16.1 28.2h9.6V78.2s-.5-16.1 15.9-16.1h27.3s15.4.2 15.4-14.9V22.1S93.7 7 63.4 7zm-15.2 8.7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"
                  fill="#3776AB"
                />
                <path
                  d="M64.6 121c28.9 0 27.1-12.5 27.1-12.5l-.1-13H64.1v-3.9h38.4s18.5 2.1 18.5-27.2-16.1-28.2-16.1-28.2h-9.6v13.6s.5 16.1-15.9 16.1H52.1s-15.4-.2-15.4 14.9v25.1S34.3 121 64.6 121zm15.2-8.7a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"
                  fill="#FFD43B"
                />
              </svg>
            </div>

            {/* Champagne Beige Architectural Pedestal */}
            <div className="career-pedestal relative z-10 -mt-2 w-44">
              <svg viewBox="0 0 180 60" className="h-auto w-full" aria-hidden="true">
                <polygon points="90,4 172,22 90,40 8,22" fill="#F2E3C8" />
                <polygon points="8,22 90,40 90,56 8,38" fill="#D6C3A6" />
                <polygon points="172,22 90,40 90,56 172,38" fill="#8E7758" />
              </svg>
            </div>

            <p className="mt-2 text-xs font-extrabold tracking-[0.2em] text-[#D6C3A6] uppercase">
              PYTHON CENTRAL
            </p>
            <p className="mt-0.5 text-[10px] font-medium tracking-[0.16em] text-[#AAAAAA] uppercase">
              YOUR JOURNEY BEGINS HERE
            </p>
          </div>

          {/* Middle Area — Career Express Tracks (35%) */}
          <div className="hidden h-[360px] w-full lg:block">
            <svg
              viewBox="0 0 240 360"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {DESTINATIONS.map((dest, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <g key={dest.id}>
                    <path
                      ref={(el) => {
                        trackRefs.current[idx] = el;
                      }}
                      d={dest.pathD}
                      stroke={isActive ? "#F47B20" : "#D6C3A6"}
                      strokeOpacity={isActive ? 1 : 0.32}
                      strokeWidth={isActive ? 2.6 : 1.6}
                      className="career-track transition-colors duration-300"
                    />
                  </g>
                );
              })}
              {/* Animated Orange Indicator Dot */}
              <circle
                ref={pulseDotRef}
                cx="0"
                cy="180"
                r="4.5"
                fill="#F47B20"
              />
            </svg>
          </div>

          {/* Right Side — Career Destinations (35%) */}
          <div className="flex flex-col divide-y divide-[#292929]">
            {DESTINATIONS.map((dest, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="career-dest group flex items-center gap-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B20]"
                >
                  {/* Small Champagne 3D Arrival Platform */}
                  <span
                    aria-hidden="true"
                    className={`h-3.5 w-6 shrink-0 rounded-sm border-b-2 transition-colors duration-300 ${
                      isActive
                        ? "border-[#B44F0D] bg-[#F47B20]"
                        : "border-[#8E7758] bg-[#D6C3A6] group-hover:bg-[#F2E3C8]"
                    }`}
                  />
                  <div className="min-w-0">
                    <span className="block text-[9px] font-bold tracking-[0.16em] text-[#AAAAAA] uppercase">
                      {dest.number}
                    </span>
                    <h3
                      className={`text-sm font-extrabold tracking-tight transition-colors sm:text-base ${
                        isActive
                          ? "text-[#F47B20]"
                          : "text-white group-hover:text-[#F47B20]"
                      }`}
                    >
                      {dest.title}
                    </h3>
                    <p className="text-xs text-[#AAAAAA]">{dest.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Career Navigation & Compact Info Panel */}
        <div className="career-nav mt-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {DESTINATIONS.map((dest, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group flex flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B20]"
                >
                  <span
                    className={`h-1 w-full rounded-full transition-colors duration-300 ${
                      isActive
                        ? "bg-[#F47B20]"
                        : "bg-[#292929] group-hover:bg-[#8E7758]"
                    }`}
                  />
                  <span
                    className={`mt-1.5 text-xs font-bold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-[#AAAAAA] group-hover:text-white"
                    }`}
                  >
                    {dest.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-[#292929] bg-[#201E1B] px-5 py-4 sm:flex-row sm:items-center">
            <div ref={infoRef}>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#F47B20] uppercase">
                {activeDest.number} &middot; {activeDest.title}
              </p>
              <p className="mt-1 text-sm text-[#AAAAAA]">{activeDest.pathway}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % DESTINATIONS.length)
              }
              aria-label="Next career destination"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8E7758] text-white transition-colors hover:border-[#F47B20] hover:text-[#F47B20]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Bottom Technical Labels */}
        <div className="mt-6">
          <div className="h-px w-full bg-[#292929]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#AAAAAA]">FIG. 06 / THE CAREER EXPRESS</p>
            <p className="text-[#F47B20]">LEARN &middot; ADVANCE &middot; ACHIEVE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
