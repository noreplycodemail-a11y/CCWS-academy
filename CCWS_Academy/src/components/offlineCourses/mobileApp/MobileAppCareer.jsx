
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Smartphone,
  Code2,
  Layers3,
  MonitorSmartphone,
  Terminal,
  ArrowUpRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ==================== CAREER DATA ====================

const careers = [
  {
    id: 1,
    title: "Flutter Developer",
    subtitle: "Widget-based Applications",
    description:
      "Build responsive and interactive mobile applications using Flutter and Dart.",
    skills: ["Flutter", "Dart", "Widgets"],
    icon: Layers3,
    position: "top-left",
  },
  {
    id: 2,
    title: "Android Developer",
    subtitle: "Mobile Platform Development",
    description:
      "Develop, debug and test mobile applications for Android devices.",
    skills: ["Android", "Debugging", "App Builds"],
    icon: Smartphone,
    position: "bottom-left",
  },
  {
    id: 3,
    title: "Mobile App Developer",
    subtitle: "Application Development",
    description:
      "Create functional mobile applications with interactive features, application logic and API integration.",
    skills: ["App Logic", "Navigation", "REST APIs"],
    icon: Code2,
    position: "top-right",
  },
  {
    id: 4,
    title: "Cross-platform Developer",
    subtitle: "Multi-device Experiences",
    description:
      "Develop applications designed to work across multiple supported mobile platforms.",
    skills: ["Flutter", "Responsive UI", "Integration"],
    icon: MonitorSmartphone,
    position: "bottom-right",
  },
  {
    id: 5,
    title: "Junior Mobile Developer",
    subtitle: "Your Professional Starting Point",
    description:
      "Begin your professional journey with practical programming and mobile application development skills.",
    skills: ["Dart", "Git", "Programming"],
    icon: Terminal,
    position: "bottom-center",
  },
];

// ==================== METRO ROUTES ====================

const routes = [
  {
    id: 1,
    path: "M 540 180 H 430 L 340 85 H 280",
    x: 280,
    y: 85,
  },
  {
    id: 2,
    path: "M 540 180 H 430 L 340 275 H 280",
    x: 280,
    y: 275,
  },
  {
    id: 3,
    path: "M 660 180 H 770 L 860 85 H 920",
    x: 920,
    y: 85,
  },
  {
    id: 4,
    path: "M 660 180 H 770 L 860 275 H 920",
    x: 920,
    y: 275,
  },
  {
    id: 5,
    path: "M 600 240 V 315",
    x: 600,
    y: 315,
  },
];

// ==================== COMPONENT ====================

export default function MobileAppCareer() {
  const sectionRef = useRef(null);
  const detailsRef = useRef(null);
  const [activeCareer, setActiveCareer] = useState(3);

  const selectedCareer =
    careers.find((career) => career.id === activeCareer) ||
    careers[2];

  const SelectedIcon = selectedCareer.icon;

  // ==================== SCROLL ANIMATION ====================

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reducedMotion } = context.conditions;

        if (reducedMotion) return;

        const select = gsap.utils.selector(section);

        const header = select("[data-career-heading]");
        const centralStation = select("[data-central-station]");
        const routeLines = select("[data-metro-route]");
        const routeDots = select("[data-route-dot]");
        const stations = select("[data-career-station]");
        const mobileStations = select("[data-mobile-station]");
        const details = select("[data-career-details]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          defaults: {
            ease: "power2.out",
          },
        });

        if (header.length) {
          tl.from(header, {
            y: 22,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.12,
          });
        }

        if (desktop) {
          if (centralStation.length) {
            tl.from(
              centralStation,
              {
                scale: 0.7,
                autoAlpha: 0,
                duration: 0.8,
                transformOrigin: "center center",
              },
              "-=0.2"
            );
          }

          routeLines.forEach((line, index) => {
            const routeLength = line.getTotalLength();

            const dot = routeDots[index];
            const station = stations[index];

            tl.fromTo(
              line,
              {
                strokeDasharray: routeLength,
                strokeDashoffset: routeLength,
              },
              {
                strokeDashoffset: 0,
                duration: 0.65,
                ease: "power2.inOut",
              },
              index === 0 ? ">" : "-=0.15"
            );

            if (dot) {
              tl.from(
                dot,
                {
                  autoAlpha: 0,
                  duration: 0.25,
                },
                "-=0.1"
              );
            }

            if (station) {
              tl.from(
                station,
                {
                  autoAlpha: 0,
                  y: 12,
                  duration: 0.35,
                },
                "-=0.2"
              );
            }
          });
        } else {
          if (mobileStations.length) {
            tl.from(
              mobileStations,
              {
                y: 20,
                autoAlpha: 0,
                duration: 0.5,
                stagger: 0.2,
              },
              "-=0.15"
            );
          }
        }

        if (details.length) {
          tl.from(
            details,
            {
              y: 12,
              autoAlpha: 0,
              duration: 0.5,
            },
            "-=0.15"
          );
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==================== DETAILS ANIMATION ====================

  useLayoutEffect(() => {
    const details = detailsRef.current;

    if (!details) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const animation = gsap.fromTo(
      details,
      {
        opacity: 0.5,
        y: 5,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      }
    );

    return () => animation.kill();
  }, [activeCareer]);

  // ==================== STATION POSITION ====================

  const stationPositions = {
    "top-left": "left-0 top-[10%] w-[23%] text-left",
    "bottom-left": "left-0 top-[63%] w-[23%] text-left",
    "top-right": "right-0 top-[10%] w-[23%] text-right",
    "bottom-right": "right-0 top-[63%] w-[23%] text-right",
    "bottom-center":
      "left-[35%] top-[90%] w-[30%] text-center",
  };

  return (
    <section
      ref={sectionRef}
      id="mobile-app-career"
      className="relative overflow-hidden bg-[#141414] py-10 text-white lg:py-12"
    >
      {/* ==================== BACKGROUND GRID ==================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(#ffffff 1px, transparent 1px),
            linear-gradient(90deg, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "42px 42px",
        }}
      />

      <div className="relative mx-auto w-[85%] max-w-[1600px] max-lg:w-[92%]">

        {/* ==================== TOP LABEL ==================== */}

        <div
          data-career-heading
          className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F97316] lg:text-xs">
            Your Next Destination
          </span>

          <span className="text-[10px] uppercase tracking-[0.18em] text-white/50 lg:text-xs">
            06 / Career Opportunities
          </span>
        </div>

        {/* ==================== HEADING ==================== */}

        <div
          data-career-heading
          className="mb-5 mt-6 text-center"
        >
          <h2 className="text-[28px] font-bold leading-tight tracking-tight sm:text-4xl lg:text-[40px]">
            One Journey.{" "}
            <span className="text-[#F97316]">
              Multiple Destinations.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-[650px] text-sm leading-relaxed text-white/55 lg:text-[15px]">
            Discover where your mobile development skills can take you.
          </p>
        </div>

        {/* ==================== DESKTOP METRO NETWORK ==================== */}

        <div className="relative hidden lg:block">

          <div className="relative aspect-[1200/370]">

            {/* ==================== SVG ROUTES ==================== */}

            <svg
              viewBox="0 0 1200 370"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Subtle center rings */}

              <circle
                cx="600"
                cy="180"
                r="110"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.035"
              />

              <circle
                cx="600"
                cy="180"
                r="88"
                fill="none"
                stroke="#F97316"
                strokeOpacity="0.15"
                strokeDasharray="4 7"
              />

              {/* Metro route tracks */}

              {routes.map((route) => {
                const isActive = activeCareer === route.id;

                return (
                  <g key={route.id}>

                    {/* Track background */}

                    <path
                      d={route.path}
                      fill="none"
                      stroke="#292521"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Animated route */}

                    <path
                      data-metro-route
                      d={route.path}
                      fill="none"
                      stroke={
                        isActive ? "#F97316" : "#8B6547"
                      }
                      strokeWidth={isActive ? 3.5 : 2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-[stroke,stroke-width] duration-500"
                    />

                    {/* Destination station */}

                    <g data-route-dot>
                      <circle
                        cx={route.x}
                        cy={route.y}
                        r={isActive ? 14 : 10}
                        fill="#F97316"
                        opacity={isActive ? 0.14 : 0.05}
                        className="transition-all duration-300"
                      />

                      <circle
                        cx={route.x}
                        cy={route.y}
                        r="7"
                        fill={isActive ? "#F97316" : "#141414"}
                        stroke="#F97316"
                        strokeWidth="2"
                        className="transition-all duration-300"
                      />

                      <circle
                        cx={route.x}
                        cy={route.y}
                        r="2.5"
                        fill={isActive ? "#141414" : "#F97316"}
                      />
                    </g>
                  </g>
                );
              })}

            </svg>

            {/* ==================== CENTRAL STATION ==================== */}

            <div className="absolute left-1/2 top-[48.65%] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">

              <div
                data-central-station
                className="relative flex aspect-square w-[120px] flex-col items-center justify-center rounded-full border border-[#F97316] bg-[#202020] shadow-[0_0_35px_rgba(249,115,22,0.08)] xl:w-[150px]"
              >
                <div className="pointer-events-none absolute -inset-3 rounded-full border border-dashed border-[#F97316]/30" />

                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[#F97316]/25 bg-[#F97316]/10">
                  <Smartphone
                    size={22}
                    strokeWidth={1.6}
                    className="text-[#F97316]"
                  />
                </div>

                <span className="text-[11px] font-bold tracking-[0.1em] xl:text-sm">
                  MOBILE DEV
                </span>

                <span className="mt-1 text-[8px] font-semibold tracking-wider text-[#F97316]">
                  CENTRAL STATION
                </span>

                <span className="mt-1 text-[7px] tracking-widest text-white/40">
                  CCWS ACADEMY
                </span>
              </div>
            </div>

            {/* ==================== CAREER STATIONS ==================== */}

            {careers.map((career) => {
              const isActive = activeCareer === career.id;

              return (
                <div
                  key={career.id}
                  className={`absolute ${stationPositions[career.position]}`}
                >
                  <button
                    type="button"
                    data-career-station
                    aria-pressed={isActive}
                    onClick={() => setActiveCareer(career.id)}
                    className="group w-full cursor-pointer rounded-md text-inherit outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
                      Destination / 0{career.id}
                    </span>

                    <h3
                      className={`mt-2 text-[15px] font-semibold leading-snug transition-colors duration-300 xl:text-[18px] ${
                        isActive
                          ? "text-[#F97316]"
                          : "text-white group-hover:text-[#F97316]"
                      }`}
                    >
                      {career.title}
                    </h3>

                    <p className="mt-1 text-[11px] leading-relaxed text-white/45 xl:text-xs">
                      {career.subtitle}
                    </p>
                  </button>
                </div>
              );
            })}

          </div>
        </div>

        {/* ==================== MOBILE METRO NETWORK ==================== */}

        <div className="relative mt-8 lg:hidden">

          {/* Mobile central station */}

          <div
            data-mobile-station
            className="relative mx-auto mb-8 flex w-fit flex-col items-center rounded-xl border border-[#F97316]/50 bg-[#202020] px-8 py-4"
          >
            <Smartphone
              size={26}
              className="mb-2 text-[#F97316]"
            />

            <span className="text-sm font-bold tracking-wider">
              MOBILE DEV
            </span>

            <span className="mt-1 text-[9px] tracking-widest text-[#F97316]">
              CENTRAL STATION
            </span>

            <div className="absolute left-1/2 top-full h-8 w-px bg-[#F97316]/50" />
          </div>

          {/* Vertical career route */}

          <div className="relative ml-4 border-l border-[#F97316]/40 pl-7">

            {careers.map((career) => {
              const Icon = career.icon;
              const isActive = activeCareer === career.id;

              return (
                <div
                  key={career.id}
                  data-mobile-station
                  className="relative pb-4 last:pb-0"
                >
                  <span
                    className={`absolute -left-[35px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#F97316] ${
                      isActive
                        ? "bg-[#F97316]"
                        : "bg-[#141414]"
                    }`}
                  />

                  <span className="absolute -left-7 top-[30px] h-px w-7 bg-[#F97316]/50" />

                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCareer(career.id)}
                    className={`flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#F97316] ${
                      isActive
                        ? "border-[#F97316]/60 bg-[#F97316]/10"
                        : "border-white/10 bg-[#202020]"
                    }`}
                  >
                    <Icon
                      size={22}
                      className="shrink-0 text-[#F97316]"
                    />

                    <div className="flex-1">
                      <span className="text-[9px] uppercase tracking-widest text-[#F97316]">
                        Destination / 0{career.id}
                      </span>

                      <h3 className="mt-1 text-sm font-semibold">
                        {career.title}
                      </h3>

                      <p className="mt-1 text-xs text-white/45">
                        {career.subtitle}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="shrink-0 text-[#F97316]"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== SELECTED CAREER DETAILS ==================== */}

        <div
          data-career-details
          className="mt-6 rounded-xl border border-white/10 bg-[#1D1D1D] p-4 lg:mt-12 lg:px-6 lg:py-4"
        >
          <div
            ref={detailsRef}
            aria-live="polite"
            className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#F97316]/20 bg-[#F97316]/10">
                <SelectedIcon
                  size={23}
                  strokeWidth={1.7}
                  className="text-[#F97316]"
                />
              </div>

              <div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
                  Selected Destination / 0{selectedCareer.id}
                </span>

                <h3 className="mt-1 text-base font-semibold lg:text-lg">
                  {selectedCareer.title}
                </h3>

                <p className="mt-1 max-w-[620px] text-xs leading-relaxed text-white/50 lg:text-sm">
                  {selectedCareer.description}
                </p>
              </div>
            </div>

            {/* Career skills */}

            <div className="shrink-0 lg:border-l lg:border-white/10 lg:pl-6">
              <p className="mb-2 text-[9px] uppercase tracking-[0.18em] text-white/40">
                Key Skills
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedCareer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[11px] text-white/75"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ==================== BOTTOM LABEL ==================== */}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="text-[9px] uppercase tracking-[0.18em] text-white/45 lg:text-[10px]">
            Learn · Connect · Advance
          </span>

          <span className="text-[9px] uppercase tracking-[0.18em] text-[#F97316] lg:text-[10px]">
            Your Future Is Connected
          </span>
        </div>

      </div>
    </section>
  );
}
