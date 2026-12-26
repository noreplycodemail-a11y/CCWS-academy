import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  LayoutTemplate,
  Monitor,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CAREER_PATHS = [
  {
    id: "web-designer",
    number: "01",
    title: "Web Designer",
    subtitle: "Design digital experiences",
    description:
      "Create visually engaging, responsive website layouts with modern design principles.",
    skills: ["CSS", "Typography", "Responsive Layouts"],
    icon: LayoutTemplate,
    side: "left",
  },
  {
    id: "web-developer",
    number: "02",
    title: "Web Developer",
    subtitle: "Turn ideas into websites",
    description:
      "Build functional and responsive websites using essential web technologies.",
    skills: ["HTML", "CSS", "JavaScript"],
    icon: CodeXml,
    side: "right",
  },
  {
    id: "junior-frontend-developer",
    number: "03",
    title: "Junior Frontend Developer",
    subtitle: "Create interactive interfaces",
    description:
      "Develop interactive website components and strengthen your frontend development skills.",
    skills: ["JavaScript", "DOM", "Responsive UI"],
    icon: Monitor,
    side: "left",
  },
  {
    id: "freelance-developer",
    number: "04",
    title: "Freelance Developer",
    subtitle: "Build independently",
    description:
      "Create websites for clients and develop a professional project portfolio.",
    skills: ["Web Design", "Development", "Deployment"],
    icon: BriefcaseBusiness,
    side: "right",
  },
];

const WebDevCareer = () => {
  const sectionRef = useRef(null);
  const orbitAreaRef = useRef(null);
  const globeWrapRef = useRef(null);
  const cardRefs = useRef({});
  const infoStripRef = useRef(null);

  const [selectedId, setSelectedId] = useState("web-developer");
  const [hoveredId, setHoveredId] = useState(null);
  const [connectingPaths, setConnectingPaths] = useState([]);

  const selectedCareer =
    CAREER_PATHS.find((c) => c.id === selectedId) || CAREER_PATHS[1];

  const leftCareers = CAREER_PATHS.filter((c) => c.side === "left");
  const rightCareers = CAREER_PATHS.filter((c) => c.side === "right");

  const computeConnectingPaths = useCallback(() => {
    const area = orbitAreaRef.current;
    const globe = globeWrapRef.current;
    if (!area || !globe) return;

    if (window.innerWidth < 1024) {
      setConnectingPaths([]);
      return;
    }

    const areaRect = area.getBoundingClientRect();
    const globeRect = globe.getBoundingClientRect();
    const globeCx = globeRect.left - areaRect.left + globeRect.width / 2;
    const globeCy = globeRect.top - areaRect.top + globeRect.height / 2;
    const orbitRadius = globeRect.width * 0.45;

    const paths = CAREER_PATHS.map((career) => {
      const cardEl = cardRefs.current[career.id];
      if (!cardEl) return null;

      const cardRect = cardEl.getBoundingClientRect();
      const cardY = cardRect.top - areaRect.top + cardRect.height / 2;

      if (career.side === "left") {
        const startX = cardRect.right - areaRect.left;
        const endX = globeCx - orbitRadius * 0.92;
        const endY =
          cardY < globeCy ? globeCy - orbitRadius * 0.34 : globeCy + orbitRadius * 0.34;
        const midX = startX + (endX - startX) * 0.48;
        return {
          id: career.id,
          d: `M ${startX} ${cardY} L ${midX} ${cardY} L ${midX} ${endY} L ${endX} ${endY}`,
        };
      } else {
        const startX = cardRect.left - areaRect.left;
        const endX = globeCx + orbitRadius * 0.92;
        const endY =
          cardY < globeCy ? globeCy - orbitRadius * 0.34 : globeCy + orbitRadius * 0.34;
        const midX = startX - (startX - endX) * 0.48;
        return {
          id: career.id,
          d: `M ${startX} ${cardY} L ${midX} ${cardY} L ${midX} ${endY} L ${endX} ${endY}`,
        };
      }
    }).filter(Boolean);

    setConnectingPaths(paths);
  }, []);

  useEffect(() => {
    const area = orbitAreaRef.current;
    if (!area || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      computeConnectingPaths();
    });
    observer.observe(area);
    window.addEventListener("resize", computeConnectingPaths);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeConnectingPaths);
    };
  }, [computeConnectingPaths]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const orbitEl = orbitAreaRef.current;
    if (!sectionEl || !orbitEl || !sectionEl.isConnected || !orbitEl.isConnected) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const rings = Array.from(sectionEl.querySelectorAll(".wd-orbit-ring"));
      rings.forEach((ring) => {
        if (typeof ring.getTotalLength === "function") {
          const len = ring.getTotalLength();
          gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      const globeSphere = sectionEl.querySelector(".wd-globe-sphere");
      const globeWireframe = sectionEl.querySelector(".wd-globe-wireframe");
      const connDraws = Array.from(sectionEl.querySelectorAll(".wd-conn-draw"));
      const leftCards = Array.from(sectionEl.querySelectorAll(".wd-career-card-left"));
      const rightCards = Array.from(sectionEl.querySelectorAll(".wd-career-card-right"));
      const bottomEl = sectionEl.querySelector(".wd-career-bottom");

      const formationTl = gsap.timeline({ paused: true });

      if (globeSphere) {
        formationTl.fromTo(
          globeSphere,
          { scale: 0.82, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            transformOrigin: "center center",
            duration: 0.75,
            ease: "power2.out",
          }
        );
      }

      if (rings.length > 0) {
        formationTl.to(
          rings,
          {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.inOut",
          },
          "-=0.45"
        );
      }

      if (globeWireframe) {
        formationTl.fromTo(
          globeWireframe,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.65,
            ease: "power2.out",
          },
          "-=0.45"
        );
      }

      if (connDraws.length > 0) {
        formationTl.fromTo(
          connDraws,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.35"
        );
      }

      if (leftCards.length > 0) {
        formationTl.fromTo(
          leftCards,
          { x: -20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.4"
        );
      }

      if (rightCards.length > 0) {
        formationTl.fromTo(
          rightCards,
          { x: 20, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          },
          "<"
        );
      }

      if (bottomEl) {
        formationTl.fromTo(
          bottomEl,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.3"
        );
      }

      // Trigger entrance when orbit area enters 85% viewport
      ScrollTrigger.create({
        trigger: orbitEl,
        start: "top 85%",
        end: "bottom top",
        onEnter: () => {
          formationTl.restart();
        },
        onEnterBack: () => {
          formationTl.restart();
        },
      });

      // Only reset when the entire section has completely left the viewport
      ScrollTrigger.create({
        trigger: sectionEl,
        start: "top bottom",
        end: "bottom top",
        onLeave: () => {
          formationTl.pause(0);
        },
        onLeaveBack: () => {
          formationTl.pause(0);
        },
      });
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!infoStripRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    gsap.fromTo(
      infoStripRef.current.children,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        stagger: 0.05,
        ease: "power2.out",
        clearProps: "transform",
      }
    );
  }, [selectedId]);

  const renderCard = (career, sideClass) => {
    const Icon = career.icon;
    const isActive = selectedId === career.id;

    return (
      <button
        key={career.id}
        ref={(el) => {
          cardRefs.current[career.id] = el;
        }}
        type="button"
        aria-pressed={isActive}
        onClick={() => setSelectedId(career.id)}
        onMouseEnter={() => setHoveredId(career.id)}
        onMouseLeave={() => setHoveredId(null)}
        className={`${sideClass} group w-full text-left rounded-xl border px-4 py-3 min-h-[82px] transition-all duration-200 hover:-translate-y-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
          isActive
            ? "bg-[#141414] border-[#F97316] text-white shadow-[0_14px_30px_-12px_rgba(20,20,20,0.35)]"
            : "bg-white border-[#E5DDD3] text-[#141414] hover:border-[#F97316]/60"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-colors ${
                isActive
                  ? "bg-[#F97316]/15 text-[#F97316]"
                  : "bg-[#F5F1EC] text-[#141414]"
              }`}
            >
              <Icon className="w-4 h-4" />
            </span>
            <div>
              <span
                className={`block text-[10px] font-bold tracking-[0.16em] ${
                  isActive ? "text-[#F97316]" : "text-[#78716C]"
                }`}
              >
                {career.number}
              </span>
              <h3 className="text-[14px] font-bold leading-tight">
                {career.title}
              </h3>
            </div>
          </div>

          <ArrowUpRight
            className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              isActive ? "text-[#F97316]" : "text-[#78716C]"
            }`}
          />
        </div>

        <p
          className={`mt-1.5 text-[12px] leading-snug truncate ${
            isActive ? "text-white/75" : "text-[#57524C]"
          }`}
        >
          {career.subtitle}
        </p>
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="bg-[#F5F1EC] text-[#141414] py-10 overflow-x-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Compact Editorial Header */}
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[#57524C] pb-3 border-b border-[#141414]/12">
          <span>YOUR DIGITAL FUTURE</span>
          <span>06 / CAREER OPPORTUNITIES</span>
        </div>

        {/* Centered Two-Line Heading */}
        <div className="mt-4 text-center max-w-2xl mx-auto">
          <h2 className="text-[1.9rem] sm:text-[2.3rem] lg:text-[2.5rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141414]">
            One Foundation.
            <span className="block text-[#F97316]">
              A Universe of Possibilities.
            </span>
          </h2>
          <p className="mt-1.5 text-[14.5px] sm:text-[15px] text-[#4A4540]">
            Discover where your web development journey can take you.
          </p>
        </div>

        {/* Main Career Orbit Layout (30% Left / 40% Center / 30% Right) */}
        <div
          ref={orbitAreaRef}
          className="relative mt-5 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0 lg:min-h-[305px]"
        >
          {/* Desktop Architectural SVG Connecting Lines */}
          <svg
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
            aria-hidden="true"
          >
            {connectingPaths.map((item) => {
              const isActive = selectedId === item.id;
              const isHovered = hoveredId === item.id;
              const highlighted = isActive || isHovered;
              return (
                <g key={item.id} className="wd-conn-draw">
                  <path
                    d={item.d}
                    fill="none"
                    stroke={highlighted ? "#F97316" : "#D6CEC4"}
                    strokeWidth={highlighted ? "2" : "1.25"}
                    strokeDasharray={highlighted ? "none" : "5 5"}
                    className="transition-colors duration-300"
                  />
                  {isActive && (
                    <circle r="3.5" fill="#F97316">
                      <animateMotion
                        dur="2.8s"
                        repeatCount="indefinite"
                        path={item.d}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Left Career Opportunities (30%) */}
          <div className="relative z-10 w-full lg:w-[30%] order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {leftCareers.map((career) =>
              renderCard(career, "wd-career-card-left")
            )}
          </div>

          {/* Center Digital Globe (40%) */}
          <div className="relative z-10 w-full lg:w-[40%] order-1 lg:order-2 flex flex-col items-center justify-center">
            <div
              ref={globeWrapRef}
              className="relative flex items-center justify-center w-[260px] h-[260px] sm:w-[295px] sm:h-[295px]"
            >
              <svg
                viewBox="0 0 300 300"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="wdGlobeGrad" cx="36%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#2E2E34" />
                    <stop offset="55%" stopColor="#141414" />
                    <stop offset="100%" stopColor="#09090B" />
                  </radialGradient>
                </defs>

                {/* Surrounding Architectural Orbit Rings */}
                <circle
                  cx="150"
                  cy="150"
                  r="138"
                  fill="none"
                  stroke="#D6CEC4"
                  strokeWidth="1.1"
                  className="wd-orbit-ring"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="124"
                  fill="none"
                  stroke="#F97316"
                  strokeOpacity="0.4"
                  strokeWidth="1.1"
                  className="wd-orbit-ring"
                />
                <path
                  id="wdOrbitPath1"
                  d="M 12,150 A 138,138 0 1,0 288,150 A 138,138 0 1,0 12,150"
                  fill="none"
                />
                <path
                  id="wdOrbitPath2"
                  d="M 274,150 A 124,124 0 1,1 26,150 A 124,124 0 1,1 274,150"
                  fill="none"
                />

                {/* Orbiting Particles locked to exact orbit paths */}
                <circle r="3.5" fill="#F97316">
                  <animateMotion dur="26s" repeatCount="indefinite">
                    <mpath href="#wdOrbitPath1" />
                  </animateMotion>
                </circle>
                <circle r="3" fill="#141414">
                  <animateMotion dur="30s" repeatCount="indefinite">
                    <mpath href="#wdOrbitPath2" />
                  </animateMotion>
                </circle>

                {/* Matte Black Spherical Body (~224px on desktop) */}
                <circle
                  cx="150"
                  cy="150"
                  r="112"
                  fill="url(#wdGlobeGrad)"
                  className="wd-globe-sphere"
                />

                {/* Clearly Visible Orange Wireframe Lines */}
                <g className="wd-globe-wireframe wd-globe-wireframe-spin">
                  <ellipse
                    cx="150"
                    cy="150"
                    rx="112"
                    ry="34"
                    fill="none"
                    stroke="#F97316"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="150"
                    cy="150"
                    rx="42"
                    ry="112"
                    fill="none"
                    stroke="#F97316"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="150"
                    cy="150"
                    rx="84"
                    ry="112"
                    fill="none"
                    stroke="#F97316"
                    strokeOpacity="0.35"
                    strokeWidth="1.1"
                  />
                </g>
              </svg>

              {/* Stationary Center Label */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="rounded-lg bg-[#141414]/95 border border-white/15 px-3.5 py-2 text-center shadow-sm">
                  <CodeXml className="w-5 h-5 text-[#F97316] mx-auto mb-0.5" />
                  <span className="block text-[9.5px] font-bold tracking-[0.16em] text-white whitespace-nowrap">
                    WEB DEVELOPMENT
                  </span>
                </div>
              </div>
            </div>

            {/* Subtle Ground Shadow + Stack Label */}
            <div
              className="w-36 h-2.5 rounded-full bg-[#141414]/15 blur-[3px] -mt-2"
              aria-hidden="true"
            />
            <p className="mt-2 text-[10.5px] font-bold tracking-[0.2em] text-[#57524C]">
              HTML · CSS · JAVASCRIPT
            </p>
          </div>

          {/* Right Career Opportunities (30%) */}
          <div className="relative z-10 w-full lg:w-[30%] order-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {rightCareers.map((career) =>
              renderCard(career, "wd-career-card-right")
            )}
          </div>
        </div>

        {/* Selected Career Information Strip */}
        <div className="wd-career-bottom mt-5 pt-4 border-t border-[#141414]/12">
          <div
            ref={infoStripRef}
            className="flex flex-col md:flex-row md:items-center justify-between gap-4 min-h-[68px]"
          >
            <div className="space-y-1 max-w-xl">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                CAREER PATH / {selectedCareer.number}
              </span>
              <h3 className="text-[1.2rem] sm:text-[1.35rem] font-extrabold tracking-tight text-[#141414]">
                {selectedCareer.title}
              </h3>
              <p className="text-[13.5px] text-[#4A4540]">
                {selectedCareer.description}
              </p>
            </div>

            <div className="md:text-right shrink-0">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#57524C] mb-2">
                CORE TECHNICAL SKILLS
              </span>
              <div className="flex flex-wrap md:justify-end gap-2">
                {selectedCareer.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#141414]/15 bg-white px-3 py-1 text-[11.5px] font-semibold text-[#141414]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Final Editorial Strip */}
          <div className="mt-4 pt-3 border-t border-[#141414]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#57524C] uppercase">
            <span>LEARN · CREATE · EVOLVE</span>
            <span>YOUR FUTURE IS CONNECTED</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebDevCareer;
