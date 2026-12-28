import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CX = 360;
const CY = 210;

// Angles in degrees where 0 = top (12 o'clock), clockwise
const CAREER_DIRECTIONS = [
  {
    number: "01",
    shortLabel: "01 — Software",
    title: "Software Developer",
    description: "Build reliable and efficient software applications.",
    skills: ["Programming", "Data Structures", "Problem Solving"],
    angleDeg: -52,
    radius: 178,
  },
  {
    number: "02",
    shortLabel: "02 — Backend",
    title: "Backend Developer",
    description: "Develop efficient APIs and scalable server-side systems.",
    skills: ["APIs", "Databases", "Optimization"],
    angleDeg: 52,
    radius: 178,
  },
  {
    number: "03",
    shortLabel: "03 — Engineering",
    title: "Software Engineer",
    description:
      "Design and develop structured solutions to complex software problems.",
    skills: ["Algorithms", "System Design", "Software Development"],
    angleDeg: 112,
    radius: 184,
  },
  {
    number: "04",
    shortLabel: "04 — Full Stack",
    title: "Full Stack Developer",
    description:
      "Build complete applications with efficient frontend and backend logic.",
    skills: ["Frontend", "Backend", "Databases"],
    angleDeg: 180,
    radius: 170,
  },
  {
    number: "05",
    shortLabel: "05 — Algorithms",
    title: "Algorithm Engineer",
    description:
      "Explore advanced computational problems and algorithm optimization.",
    skills: ["Advanced DSA", "Mathematics", "Optimization"],
    angleDeg: -112,
    radius: 184,
  },
].map((item) => {
  const rad = ((item.angleDeg - 90) * Math.PI) / 180;
  const x = CX + Math.cos(rad) * item.radius;
  const y = CY + Math.sin(rad) * item.radius;
  const targetAngle = (Math.atan2(y - CY, x - CX) * 180) / Math.PI + 90;
  return {
    ...item,
    x,
    y,
    targetAngle,
  };
});

export default function DSACareer() {
  const sectionRef = useRef(null);
  const needleRef = useRef(null);
  const infoRef = useRef(null);
  const rotationRef = useRef({ angle: CAREER_DIRECTIONS[0].targetAngle });
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCareer = CAREER_DIRECTIONS[activeIndex];

  // Animate a number, not the SVG element's CSS transform.
  useLayoutEffect(() => {
    const needle = needleRef.current;
    const info = infoRef.current;
    if (!needle) return;

    const rotation = rotationRef.current;
    const target = activeCareer.targetAngle;
    const delta = ((target - rotation.angle + 180) % 360 + 360) % 360 - 180;
    const next = rotation.angle + delta;
    const render = () => {
      needle.setAttribute("transform", `rotate(${rotation.angle})`);
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      rotation.angle = next;
      render();
      return;
    }
    render();
    const tween = gsap.to(rotation, {
      angle: next,
      duration: 0.85,
      ease: "power3.out",
      onUpdate: render,
    });
    const infoTween = info ? gsap.fromTo(info,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform,opacity" }
    ) : null;
    return () => {
      tween.kill();
      infoTween?.kill();
    };
  }, [activeCareer.targetAngle]);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const foundation = root.querySelector(".cmp-foundation");
      const rings = root.querySelectorAll(".cmp-ring");
      const dial = root.querySelector(".cmp-dial");
      const needleEntrance = root.querySelector(".cmp-needle-entrance");
      const connectors = root.querySelectorAll(".cmp-connector");
      const dests = root.querySelectorAll(".cmp-dest");
      const nav = root.querySelector(".cmp-nav");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (foundation) {
        tl.from(foundation, { y: 20, opacity: 0, duration: 0.65 }, 0);
      }
      if (rings.length) {
        tl.from(rings, { opacity: 0, stagger: 0.16, duration: 0.7 }, 0.45);
      }
      if (dial) {
        tl.from(dial, { opacity: 0, duration: 0.6 }, 1.1);
      }
      if (needleEntrance) {
        tl.from(needleEntrance, { opacity: 0, duration: 0.8 }, 1.6);
      }
      if (connectors.length) {
        tl.from(
          connectors,
          { opacity: 0, stagger: 0.12, duration: 0.6 },
          2.2
        );
      }
      if (dests.length) {
        tl.from(dests, { opacity: 0, stagger: 0.12, duration: 0.45 }, 2.6);
      }
      if (nav) {
        tl.from(nav, { y: 12, opacity: 0, duration: 0.5 }, 3.2);
      }
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  const tickMarks = Array.from({ length: 24 });

  return (
    <section
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#141414] py-8 text-white lg:py-10"
    >
      {/* Fine Dark Technical Grid */}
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
          <span className="text-[#F47B20]">FIND YOUR PROFESSIONAL DIRECTION</span>
          <span className="text-[#AAAAAA]">06 / CAREER OPPORTUNITIES</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#292929]" />

        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            One Foundation.{" "}
            <span className="text-[#F47B20]">Multiple Directions.</span>
          </h2>
          <p className="mt-2 text-sm text-[#AAAAAA] sm:text-base">
            Discover how algorithmic thinking can open new directions in your
            technology career.
          </p>
        </div>

        {/* Central 3D Architectural Compass */}
        <div className="mt-2 flex flex-col items-center">
          <svg
            viewBox="0 55 720 365"
            className="h-auto w-full max-w-[650px]"
            role="img"
            aria-label="3D Architectural Career Compass"
          >
            {/* Circular Architectural Foundation */}
            <g className="cmp-foundation">
              <ellipse cx={CX} cy={CY + 128} rx="142" ry="18" fill="#000000" opacity="0.45" />
              <circle cx={CX} cy={CY + 8} r="134" fill="#8E7758" />
              <circle cx={CX} cy={CY} r="134" fill="#D6C3A6" />
            </g>

            {/* Concentric Champagne Metallic Rings */}
            <circle
              cx={CX}
              cy={CY}
              r="122"
              fill="none"
              stroke="#F3E5CC"
              strokeWidth="2"
              className="cmp-ring"
            />
            <circle
              cx={CX}
              cy={CY}
              r="112"
              fill="#171717"
              stroke="#A58C6C"
              strokeWidth="3"
              className="cmp-ring"
            />

            {/* Matte Black Inner Dial & Engraved Markings */}
            <g className="cmp-dial">
              <circle
                cx={CX}
                cy={CY}
                r="84"
                fill="none"
                stroke="#292929"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              {tickMarks.map((_, i) => {
                const a = (i * 15 * Math.PI) / 180;
                const r1 = i % 2 === 0 ? 96 : 101;
                const r2 = 107;
                return (
                  <line
                    key={i}
                    x1={CX + Math.cos(a) * r1}
                    y1={CY + Math.sin(a) * r1}
                    x2={CX + Math.cos(a) * r2}
                    y2={CY + Math.sin(a) * r2}
                    stroke={i % 6 === 0 ? "#F47B20" : "#555555"}
                    strokeWidth={i % 6 === 0 ? "1.6" : "1"}
                  />
                );
              })}
            </g>

            {/* Radial Dashed Connectors & Destination Markers */}
            {CAREER_DIRECTIONS.map((career, idx) => {
              const isActive = idx === activeIndex;
              const isLeft = career.x < CX - 20;
              const isRight = career.x > CX + 20;
              const textAnchor = isLeft ? "end" : isRight ? "start" : "middle";
              const labelX = isLeft
                ? career.x - 14
                : isRight
                ? career.x + 14
                : career.x;
              const labelY =
                !isLeft && !isRight ? career.y + 22 : career.y + 4;

              return (
                <g
                  key={career.number}
                  onClick={() => setActiveIndex(idx)}
                  style={{ cursor: "pointer" }}
                >
                  <line
                    x1={CX}
                    y1={CY}
                    x2={career.x}
                    y2={career.y}
                    stroke={isActive ? "#F47B20" : "#A58C6C"}
                    strokeOpacity={isActive ? 1 : 0.4}
                    strokeWidth={isActive ? 1.8 : 1.2}
                    strokeDasharray="4 4"
                    className="cmp-connector transition-colors duration-300"
                  />
                  <g className="cmp-dest">
                    <circle
                      cx={career.x}
                      cy={career.y}
                      r={isActive ? 7 : 5}
                      fill={isActive ? "#F47B20" : "#D6C3A6"}
                      stroke="#141414"
                      strokeWidth="2"
                      className="transition-all duration-300"
                    />
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor={textAnchor}
                      fill={isActive ? "#F47B20" : "#D6C3A6"}
                      fontSize="11"
                      fontWeight="700"
                      className="transition-colors duration-300"
                    >
                      {career.number} · {career.title}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Two-Sided 3D Compass Needle (kept inside inner dial) */}
            <g className="cmp-needle-entrance">
              <g transform={`translate(${CX} ${CY})`}>
              <g ref={needleRef} transform={`rotate(${CAREER_DIRECTIONS[0].targetAngle})`}>
                {/* Forward Orange Pointer */}
                <polygon
                  points="0,-92 12,0 -12,0"
                  fill="#F47B20"
                />
                <polygon
                  points="0,-92 -12,0 0,0"
                  fill="#FFB477"
                  opacity="0.45"
                />
                {/* Opposite Champagne Pointer */}
                <polygon
                  points="0,76 10,0 -10,0"
                  fill="#D6C3A6"
                />
              </g>
            </g>

            </g>

            {/* Raised Central Pivot */}
            <circle cx={CX} cy={CY} r="22" fill="#202020" stroke="#D6C3A6" strokeWidth="2.5" />
            <text
              x={CX}
              y={CY + 4}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="800"
              letterSpacing="1.2"
            >
              DSA
            </text>
          </svg>

          <p className="mt-1 text-[10px] font-bold tracking-[0.2em] text-[#AAAAAA] uppercase">
            THE PROFESSIONAL COMPASS
          </p>
        </div>

        {/* Bottom Career Navigation & Info Panel */}
        <div className="cmp-nav mt-3">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {CAREER_DIRECTIONS.map((career, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={career.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`rounded-md border px-3 py-2 text-left text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B20] ${
                    isActive
                      ? "border-[#F47B20] bg-[#F47B20] text-[#171717]"
                      : "border-[#292929] bg-[#202020] text-[#AAAAAA] hover:border-[#F47B20] hover:text-white"
                  }`}
                >
                  {career.shortLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 rounded-xl border border-[#292929] bg-[#202020] px-5 py-4 sm:flex-row sm:items-center">
            <div ref={infoRef}>
              <p className="text-[10px] font-bold tracking-[0.16em] text-[#F47B20] uppercase">
                CAREER DIRECTION / {activeCareer.number}
              </p>
              <h3 className="mt-1 text-lg font-extrabold text-white">
                {activeCareer.title}
              </h3>
              <p className="mt-0.5 text-sm text-[#AAAAAA]">
                {activeCareer.description}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#D6C3A6]">
                Skills: {activeCareer.skills.join(" · ")}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % CAREER_DIRECTIONS.length)
              }
              aria-label="Next career direction"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8E7758] text-white transition-colors hover:border-[#F47B20] hover:text-[#F47B20]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <p className="mt-3 text-xs text-[#AAAAAA]">These career pathways require additional role-specific technical skills.</p>

        {/* Bottom Technical Labels */}

      </div>
    </section>
  );
}
