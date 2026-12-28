import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function FlutterLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-26 w-26 drop-shadow-[0_12px_16px_rgba(20,20,20,0.2)]"
      aria-hidden="true"
    >
      <polygon points="36,8 12,32 19.5,39.5 51,8" fill="#54C5F8" />
      <polygon points="36,30 23,43 30.5,50.5 51,30" fill="#54C5F8" />
      <polygon points="30.5,50.5 36,56 51,56 38,43" fill="#01579B" />
      <polygon points="23,43 30.5,35.5 38,43 30.5,50.5" fill="#29B6F6" />
    </svg>
  );
}

function DartLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-26 w-26 drop-shadow-[0_12px_16px_rgba(20,20,20,0.2)]"
      aria-hidden="true"
    >
      <path d="M18 18 L42 10 L54 22 L54 44 L44 54 L20 54 L10 44 Z" fill="#0175C2" />
      <path d="M18 18 L42 10 L54 22 L30 30 Z" fill="#13B9FD" />
      <path d="M18 18 L30 30 L20 54 L10 44 Z" fill="#29B6F6" />
      <path d="M30 30 L54 22 L54 44 L44 54 L20 54 Z" fill="#01579B" />
    </svg>
  );
}

function AndroidLogo() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-26 w-26 drop-shadow-[0_12px_16px_rgba(20,20,20,0.2)]"
      aria-hidden="true"
    >
      <line
        x1="21"
        y1="14"
        x2="25"
        y2="21"
        stroke="#3DDC84"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="43"
        y1="14"
        x2="39"
        y2="21"
        stroke="#3DDC84"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M14 38 C14 25 22 19 32 19 C42 19 50 25 50 38 Z"
        fill="#3DDC84"
      />
      <circle cx="25" cy="30" r="2.3" fill="#FFFFFF" />
      <circle cx="39" cy="30" r="2.3" fill="#FFFFFF" />
      <rect x="14" y="40" width="36" height="10" rx="5" fill="#3DDC84" />
    </svg>
  );
}

function RestApiSymbol() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-26 w-26 drop-shadow-[0_12px_16px_rgba(20,20,20,0.2)]"
      fill="none"
      aria-hidden="true"
    >
      {/* 3D Matte-black hexagon base */}
      <polygon
        points="32,8 52,19 52,45 32,56 12,45 12,19"
        fill="#141414"
        stroke="#F97316"
        strokeWidth="2"
      />
      {/* Bidirectional data arrows */}
      <path
        d="M20 27 H44 M39 22 L44 27 L39 32"
        stroke="#F97316"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M44 37 H20 M25 32 L20 37 L25 42"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const EXHIBITS = [
  {
    id: "flutter",
    number: "EXHIBIT / 01",
    name: "Flutter",
    description: "Cross-platform Framework",
    detail: "Single codebase for Android & iOS",
    darkPodium: true,
    Logo: FlutterLogo,
  },
  {
    id: "dart",
    number: "EXHIBIT / 02",
    name: "Dart",
    description: "Programming Language",
    detail: "Type-safe, fast & reactive",
    darkPodium: false,
    Logo: DartLogo,
  },
  {
    id: "android",
    number: "EXHIBIT / 03",
    name: "Android",
    description: "Mobile Development Platform",
    detail: "Native device builds & testing",
    darkPodium: true,
    Logo: AndroidLogo,
  },
  {
    id: "rest-api",
    number: "EXHIBIT / 04",
    name: "REST APIs",
    description: "Data & Connectivity",
    detail: "JSON & live backend integration",
    darkPodium: false,
    Logo: RestApiSymbol,
  },
];

export default function MobileAppTechnologies() {
  const sectionRef = useRef(null);
  const [activeExhibit, setActiveExhibit] = useState(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heading = root.querySelector(".tech-heading");
      const desc = root.querySelector(".tech-desc");
      const canvas = root.querySelector(".tech-canvas");
      const podiums = root.querySelectorAll(".tech-podium");
      const logos = root.querySelectorAll(".tech-logo");
      const rings = root.querySelectorAll(".tech-ring");
      const spotlights = root.querySelectorAll(".tech-spotlight");
      const labels = root.querySelectorAll(".tech-label");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      // Stage 01 — Exhibition Entrance (0 - 0.6s)
      if (heading) {
        tl.from(heading, { y: 16, opacity: 0, duration: 0.5 }, 0);
      }
      if (desc) {
        tl.from(desc, { y: 10, opacity: 0, duration: 0.45 }, 0.15);
      }
      if (canvas) {
        tl.from(canvas, { opacity: 0, y: 14, duration: 0.55 }, 0.2);
      }

      // Stage 02 — Podium Construction (0.5 - 1.8s)
      if (podiums.length) {
        tl.from(
          podiums,
          {
            y: 40,
            opacity: 0,
            duration: 0.7,
            stagger: 0.2,
            clearProps: "transform,opacity",
          },
          0.5
        );
      }

      // Stage 03 — Technology Placement (1.4 - 3.4s)
      if (logos.length) {
        tl.from(
          logos,
          {
            y: -50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.4,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          1.4
        );
      }

      // Stage 04 — Exhibition Lighting (2.2 - 3.6s)
      if (spotlights.length) {
        tl.from(
          spotlights,
          { opacity: 0, scale: 0.85, duration: 0.6, stagger: 0.2 },
          2.2
        );
      }
      if (rings.length) {
        tl.from(
          rings,
          { opacity: 0, scale: 0.9, duration: 0.5, stagger: 0.2 },
          2.3
        );
      }

      // Stage 05 — Technology Information (2.8 - 4.2s)
      if (labels.length) {
        tl.from(
          labels,
          {
            y: 10,
            opacity: 0,
            duration: 0.45,
            stagger: 0.15,
            clearProps: "transform,opacity",
          },
          2.8
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-8 text-[#141414] lg:py-9"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F97316]">MEET YOUR DEVELOPMENT TOOLS</span>
          <span className="text-[#666666]">05 / TECHNOLOGIES &amp; TOOLS</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#D1C4B4]" />

        {/* Centered Main Heading */}
        <div className="mx-auto mt-4 max-w-4xl text-center">
          <h2 className="tech-heading text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl lg:whitespace-nowrap lg:text-[42px]">
            Modern Tools.{" "}
            <span className="text-[#F97316]">Extraordinary Ideas.</span>
          </h2>
          <p className="tech-desc mt-2 text-sm leading-relaxed text-[#666666] sm:text-base">
            Discover the technologies that power modern mobile experiences.
          </p>
        </div>

        {/* Premium Exhibition Canvas */}
        <div className="tech-canvas relative mt-5 overflow-hidden rounded-2xl border border-[#D8CCBD] bg-[#F5F1EC]">
          {/* Exhibition Wall + Floor */}
          <div className="relative px-4 pt-6 pb-8 sm:px-8 lg:px-12">
            {/* Warm Beige Exhibition Floor */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] border-t border-[#D8CCBD]/80 bg-[#DED1BF]"
            />

            {/* Four Exhibition Podiums */}
            <div className="relative z-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
              {EXHIBITS.map((exhibit) => {
                const { Logo } = exhibit;
                const isActive = activeExhibit === exhibit.id;

                return (
                  <div
                    key={exhibit.id}
                    onMouseEnter={() => setActiveExhibit(exhibit.id)}
                    onMouseLeave={() => setActiveExhibit(null)}
                    onClick={() =>
                      setActiveExhibit(isActive ? null : exhibit.id)
                    }
                    className="group relative flex cursor-pointer flex-col items-center text-center"
                  >
                    {/* Exhibit Number */}
                    <span className="tech-label mb-3 text-[10px] font-bold tracking-[0.18em] text-[#666666] uppercase">
                      {exhibit.number}
                    </span>

                    {/* Soft Individual Spotlight */}
                    <div
                      aria-hidden="true"
                      className="tech-spotlight pointer-events-none absolute top-6 h-32 w-32 rounded-full bg-white/80 blur-2xl transition-opacity duration-300 group-hover:bg-white"
                    />

                    {/* Technology Logo (GSAP wrapper + Hover wrapper) */}
                    <div className="tech-logo relative z-20 mb-2">
                      <div
                        className={`transition-transform duration-300 ease-out group-hover:-translate-y-3 group-hover:scale-105 ${
                          isActive ? "-translate-y-3 scale-105" : ""
                        }`}
                      >
                        <Logo />
                      </div>
                    </div>

                    {/* 3D Cylindrical Podium */}
                    <div className="tech-podium relative z-10 w-full max-w-[186px]">
                      {/* Elliptical Top Surface */}
                      <div
                        className={`relative z-20 mx-auto h-7 w-full rounded-[50%] border-2 transition-colors duration-300 ${
                          exhibit.darkPodium
                            ? "bg-[#262626]"
                            : "bg-[#EFE6D9]"
                        } ${
                          isActive
                            ? "border-[#F97316]"
                            : "border-[#F97316]/65 group-hover:border-[#F97316]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="tech-ring pointer-events-none absolute inset-1 rounded-[50%] border border-[#F97316]/40"
                        />
                      </div>

                      {/* Cylindrical Body */}
                      <div
                        className="relative z-10 -mt-3.5 flex min-h-[96px] flex-col justify-center rounded-b-[26px] px-3 pt-5 pb-3.5 shadow-md"
                        style={{
                          background: exhibit.darkPodium
                            ? "linear-gradient(90deg, #0D0D0D 0%, #222222 45%, #111111 100%)"
                            : "linear-gradient(90deg, #C4B097 0%, #E5D9C8 45%, #BCA58A 100%)",
                        }}
                      >
                        <h3
                          className={`tech-label text-sm font-extrabold tracking-tight sm:text-base ${
                            exhibit.darkPodium ? "text-white" : "text-[#141414]"
                          }`}
                        >
                          {exhibit.name}
                        </h3>
                        <p
                          className={`tech-label mt-0.5 text-[11px] font-medium ${
                            exhibit.darkPodium
                              ? "text-[#AAAAAA]"
                              : "text-[#5C5349]"
                          }`}
                        >
                          {exhibit.description}
                        </p>

                        {/* Hover/Tap Detail */}
                        <p
                          className={`mt-1 text-[10px] font-semibold text-[#F97316] transition-opacity duration-300 ${
                            isActive
                              ? "opacity-100"
                              : "opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          {exhibit.detail}
                        </p>
                      </div>

                      {/* Soft Contact Shadow beneath podium */}
                      <div
                        aria-hidden="true"
                        className="mx-auto -mt-2 h-4 w-[90%] rounded-[50%] bg-[#141414]/25 blur-md"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-6">
          <div className="h-px w-full bg-[#D1C4B4]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#666666]">
              FOUR TECHNOLOGIES &middot; ONE ECOSYSTEM
            </p>
            <p className="text-[#F97316]">ENGINEERED FOR CREATION</p>
          </div>
        </div>
      </div>
    </section>
  );
}
