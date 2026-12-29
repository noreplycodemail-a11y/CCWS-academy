import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code,
  Lightbulb,
  MessagesSquare,
  TrendingUp,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const BENEFITS = [
  {
    id: "technical",
    num: "01",
    title: "Technical Expertise",
    description:
      "Strengthen your technical abilities through practical learning.",
    label: "CODE",
    Icon: Code,
    cx: 112,
    cy: 180,
    floatY: 4,
    floatDur: 3.4,
  },
  {
    id: "problem-solving",
    num: "02",
    title: "Problem Solving",
    description: "Develop analytical thinking and creative solutions.",
    label: "THINK",
    Icon: Lightbulb,
    cx: 158,
    cy: 82,
    floatY: -4,
    floatDur: 4.1,
  },
  {
    id: "communication",
    num: "03",
    title: "Professional Communication",
    description: "Learn to express ideas and collaborate effectively.",
    label: "CONNECT",
    Icon: MessagesSquare,
    cx: 280,
    cy: 48,
    floatY: 3.5,
    floatDur: 3.8,
  },
  {
    id: "confidence",
    num: "04",
    title: "Professional Confidence",
    description: "Build confidence through practical experience.",
    label: "GROW",
    Icon: TrendingUp,
    cx: 402,
    cy: 82,
    floatY: -4.5,
    floatDur: 4.6,
  },
  {
    id: "career",
    num: "05",
    title: "Career Readiness",
    description: "Prepare yourself for future professional opportunities.",
    label: "EVOLVE",
    Icon: BriefcaseBusiness,
    cx: 448,
    cy: 180,
    floatY: 4,
    floatDur: 3.6,
  },
];

export default function InternshipBenefits() {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const [selectedId, setSelectedId] = useState("technical");
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;
    if (!section || !visual) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const floatTweens = [];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: visual,
            start: "top 80%",
            once: true,
          },
        });

        // Phase 01 — Foundation construction (0.8s)
        tl.fromTo(
          "[data-benefit-foundation]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );

        // Phase 02 — Human sculpture construction (1.8s)
        tl.fromTo(
          "[data-bust-torso]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
        )
          .fromTo(
            "[data-bust-clothing]",
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" },
            "-=0.1"
          )
          .fromTo(
            "[data-bust-neck]",
            { scaleY: 0, transformOrigin: "bottom center", opacity: 0 },
            { scaleY: 1, opacity: 1, duration: 0.3, ease: "power2.out" },
            "-=0.05"
          )
          .fromTo(
            "[data-bust-head]",
            { y: 10, scale: 0.94, transformOrigin: "center center", opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "power2.out" },
            "-=0.05"
          )
          .fromTo(
            "[data-bust-highlights]",
            { opacity: 0 },
            { opacity: 1, duration: 0.35, ease: "power2.out" },
            "-=0.1"
          );

        // Phase 03 — Orbital paths (1.2s)
        tl.fromTo(
          "[data-benefit-orbit]",
          { strokeDashoffset: 900, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 0.65,
            duration: 1.2,
            stagger: 0.2,
            ease: "power2.inOut",
          }
        );

        // Phase 04 — Professional skill modules (2.0s)
        tl.fromTo(
          "[data-skill-module-body]",
          { y: 14, scale: 0.85, transformOrigin: "center center", opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.28,
            ease: "power3.out",
          }
        ).fromTo(
          "[data-skill-module-content]",
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.35,
            stagger: 0.28,
            ease: "power2.out",
          },
          "<0.18"
        );

        // Phase 05 — Content reveal (1.2s)
        tl.fromTo(
          "[data-benefit-content]",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.6"
        );

        // Phase 06 — Active skill highlight (0.8s)
        tl.fromTo(
          "[data-active-ring]",
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" }
        );

        // Continuous floating motion for the five skill modules
        tl.call(() => {
          BENEFITS.forEach((b) => {
            const tween = gsap.to(`[data-skill-float='${b.id}']`, {
              y: b.floatY,
              duration: b.floatDur,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
            floatTweens.push(tween);
          });
        });

        // Pause continuous animations outside the viewport
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => floatTweens.forEach((t) => t.play()),
          onLeave: () => floatTweens.forEach((t) => t.pause()),
          onEnterBack: () => floatTweens.forEach((t) => t.play()),
          onLeaveBack: () => floatTweens.forEach((t) => t.pause()),
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const activeBenefit =
    BENEFITS.find((b) => b.id === selectedId) || BENEFITS[0];

  return (
    <section
      ref={sectionRef}
      id="internship-benefits"
      className="relative overflow-hidden bg-[#F8F5EF] py-8 text-[#141414] lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#75634B]">
          <span>BECOME MORE THAN YOU IMAGINED</span>
          <span className="shrink-0">08 / INTERNSHIP BENEFITS</span>
        </div>
        <div className="h-px w-full bg-[#D6C3A6]/70" />

        {/* Asymmetric Two-Column Layout */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-[45%_1fr] lg:items-start lg:gap-x-10 lg:gap-y-4">
          {/* Left Top: Eyebrow, Heading & Description (Mobile: 1st) */}
          <div className="order-1 lg:col-start-1 lg:row-start-1">
            <span
              data-benefit-content
              className="inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E7758]"
            >
              BUILDING THE FUTURE YOU
            </span>
            <h2
              data-benefit-content
              className="mt-1.5 text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#141414]"
            >
              Discover Your Potential.
              <span className="mt-0.5 block text-[#F47B20]">
                Build Your Future Self.
              </span>
            </h2>
            <p
              data-benefit-content
              className="mt-2.5 max-w-md text-sm leading-relaxed text-[#75634B]"
            >
              Go beyond technical learning and develop the skills, mindset and
              confidence to grow as a professional.
            </p>
          </div>

          {/* Right: 55% Animated Professional Sculpture (Mobile: 2nd) */}
          <div
            ref={visualRef}
            className="order-2 flex flex-col items-center lg:col-start-2 lg:row-start-1 lg:row-span-2"
          >
            <div className="relative w-full max-w-[540px]">
              {/* Fine Architectural Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(165, 140, 108, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(165, 140, 108, 0.25) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                  maskImage:
                    "radial-gradient(ellipse at center, black 45%, transparent 80%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at center, black 45%, transparent 80%)",
                }}
              />

              <svg
                viewBox="0 0 560 450"
                className="relative h-auto w-full overflow-visible"
                role="img"
                aria-label="Architectural champagne-metallic human bust surrounded by five professional skill modules"
              >
                <defs>
                  <linearGradient
                    id={`plat-top-${uid}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F8ECD8" />
                    <stop offset="55%" stopColor="#D6C3A6" />
                    <stop offset="100%" stopColor="#A58C6C" />
                  </linearGradient>
                  <linearGradient
                    id={`plat-side-${uid}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#A58C6C" />
                    <stop offset="100%" stopColor="#8E7758" />
                  </linearGradient>
                  <linearGradient
                    id={`bust-metal-${uid}`}
                    x1="20%"
                    y1="0%"
                    x2="85%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F8ECD8" />
                    <stop offset="45%" stopColor="#D6C3A6" />
                    <stop offset="85%" stopColor="#A58C6C" />
                    <stop offset="100%" stopColor="#8E7758" />
                  </linearGradient>
                  <linearGradient
                    id={`bust-cloth-${uid}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#A58C6C" />
                    <stop offset="100%" stopColor="#8E7758" />
                  </linearGradient>
                  <radialGradient
                    id={`module-bg-${uid}`}
                    cx="35%"
                    cy="30%"
                    r="70%"
                  >
                    <stop offset="0%" stopColor="#F8ECD8" />
                    <stop offset="65%" stopColor="#D6C3A6" />
                    <stop offset="100%" stopColor="#A58C6C" />
                  </radialGradient>
                  <filter
                    id={`soft-shadow-${uid}`}
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="6"
                      stdDeviation="5"
                      floodColor="#141414"
                      floodOpacity="0.14"
                    />
                  </filter>
                </defs>

                {/* Phase 03: Circular Orbital Paths */}
                <g>
                  <circle
                    data-benefit-orbit
                    cx="280"
                    cy="215"
                    r="172"
                    fill="none"
                    stroke="#A58C6C"
                    strokeWidth="1"
                    strokeDasharray="5 6"
                  />
                  <circle
                    data-benefit-orbit
                    cx="280"
                    cy="215"
                    r="128"
                    fill="none"
                    stroke="#D6C3A6"
                    strokeWidth="0.9"
                    strokeDasharray="3 5"
                  />
                </g>

                {/* Phase 01: Isometric Architectural Foundation & Pedestal */}
                <g data-benefit-foundation>
                  {/* Soft Ground Shadow */}
                  <ellipse
                    cx="280"
                    cy="408"
                    rx="165"
                    ry="24"
                    fill="#141414"
                    opacity="0.09"
                  />
                  {/* Isometric Platform Top */}
                  <polygon
                    points="280,322 440,366 280,410 120,366"
                    fill={`url(#plat-top-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="0.9"
                  />
                  {/* Left & Right Platform Thickness */}
                  <polygon
                    points="120,366 280,410 280,426 120,382"
                    fill={`url(#plat-side-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="0.8"
                  />
                  <polygon
                    points="440,366 280,410 280,426 440,382"
                    fill="#8E7758"
                    stroke="#75634B"
                    strokeWidth="0.8"
                  />
                  {/* Circular Metallic Pedestal */}
                  <ellipse
                    cx="280"
                    cy="362"
                    rx="82"
                    ry="20"
                    fill="#8E7758"
                  />
                  <ellipse
                    cx="280"
                    cy="354"
                    rx="82"
                    ry="20"
                    fill={`url(#plat-top-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="0.9"
                  />
                </g>

                {/* Phase 02: Champagne-Metallic Human Bust */}
                <g filter={`url(#soft-shadow-${uid})`}>
                  {/* Shoulders & Torso */}
                  <path
                    data-bust-torso
                    d="M 204 352 C 206 306, 232 284, 280 284 C 328 284, 354 306, 356 352 Z"
                    fill={`url(#bust-metal-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="1"
                  />

                  {/* Minimal Professional Clothing & Subtle Orange Detail */}
                  <g data-bust-clothing>
                    <path
                      d="M 222 352 L 246 288 L 280 318 L 314 288 L 338 352 Z"
                      fill={`url(#bust-cloth-${uid})`}
                      opacity="0.88"
                    />
                    <path
                      d="M 262 292 L 280 318 L 298 292"
                      fill="none"
                      stroke="#F47B20"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Neck */}
                  <path
                    data-bust-neck
                    d="M 263 288 L 265 256 L 295 256 L 297 288 C 287 294, 273 294, 263 288 Z"
                    fill={`url(#bust-metal-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="0.8"
                  />

                  {/* Head */}
                  <path
                    data-bust-head
                    d="M 280 174 C 254 174, 240 194, 242 222 C 244 246, 260 264, 280 264 C 300 264, 316 246, 318 222 C 320 194, 306 174, 280 174 Z"
                    fill={`url(#bust-metal-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="1"
                  />

                  {/* Sculpted Metallic Surface Highlights */}
                  <g data-bust-highlights opacity="0.75">
                    <path
                      d="M 260 192 C 266 184, 278 182, 290 185"
                      fill="none"
                      stroke="#F8ECD8"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 218 338 C 224 312, 238 298, 254 294"
                      fill="none"
                      stroke="#F8ECD8"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </g>
                </g>

                {/* Phase 04 & 10: Five Professional Skill Modules */}
                {BENEFITS.map((skill) => {
                  const isSelected = selectedId === skill.id;
                  const isHovered = hoveredId === skill.id;
                  const isHighlighted = isSelected || isHovered;
                  const IconComponent = skill.Icon;

                  return (
                    <g
                      key={skill.id}
                      transform={`translate(${skill.cx}, ${skill.cy})`}
                      className="cursor-pointer"
                      onClick={() => setSelectedId(skill.id)}
                      onMouseEnter={() => setHoveredId(skill.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${skill.title} — ${skill.label}`}
                      aria-pressed={isSelected}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(skill.id);
                        }
                      }}
                    >
                      <g data-skill-float={skill.id}>
                        <g
                          style={{
                            transform: isHovered
                              ? "translateY(-4px)"
                              : "translateY(0px)",
                            transition: "transform 300ms ease",
                          }}
                        >
                          {/* Metallic Module Body */}
                          <g data-skill-module-body>
                            {isSelected && (
                              <circle
                                data-active-ring
                                cx="0"
                                cy="0"
                                r="32"
                                fill="none"
                                stroke="#F47B20"
                                strokeWidth="1.5"
                                strokeDasharray="4 4"
                                opacity="0.85"
                              />
                            )}
                            {/* 3D Thickness Base */}
                            <circle
                              cx="0"
                              cy="4"
                              r="25"
                              fill="#8E7758"
                              opacity="0.7"
                            />
                            {/* Main Circular Surface */}
                            <circle
                              cx="0"
                              cy="0"
                              r="25"
                              fill={
                                isHighlighted
                                  ? "#F47B20"
                                  : `url(#module-bg-${uid})`
                              }
                              stroke={isHighlighted ? "#F47B20" : "#8E7758"}
                              strokeWidth="1.2"
                              style={{
                                transition: "fill 300ms ease, stroke 300ms ease",
                              }}
                            />
                          </g>

                          {/* Icon & Technical Label */}
                          <g data-skill-module-content>
                            <foreignObject
                              x="-12"
                              y="-12"
                              width="24"
                              height="24"
                              className="pointer-events-none"
                            >
                              <div className="flex h-full w-full items-center justify-center">
                                <IconComponent
                                  className={`h-4 w-4 transition-colors duration-300 ${
                                    isHighlighted
                                      ? "text-white"
                                      : "text-[#141414]"
                                  }`}
                                  strokeWidth={2}
                                />
                              </div>
                            </foreignObject>
                            <text
                              x="0"
                              y="40"
                              textAnchor="middle"
                              fill={isHighlighted ? "#F47B20" : "#75634B"}
                              fontSize="8.5"
                              fontWeight="700"
                              letterSpacing="0.16em"
                            >
                              {skill.label}
                            </text>
                          </g>
                        </g>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Caption Below Visualization */}
            <div className="mt-1 flex flex-col items-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#141414]">
                THE FUTURE PROFESSIONAL
              </span>
              <span className="mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#75634B]">
                DEVELOPING YOUR POTENTIAL
              </span>
            </div>
          </div>

          {/* Left Bottom: Five Interactive Editorial Rows (Mobile: 3rd) */}
          <div className="order-3 lg:col-start-1 lg:row-start-2">
            <div className="divide-y divide-[#D6C3A6]/70 border-t border-b border-[#D6C3A6]/70">
              {BENEFITS.map((benefit) => {
                const isSelected = selectedId === benefit.id;
                const isHovered = hoveredId === benefit.id;
                const isHighlighted = isSelected || isHovered;

                return (
                  <button
                    key={benefit.id}
                    type="button"
                    data-benefit-content
                    onClick={() => setSelectedId(benefit.id)}
                    onMouseEnter={() => setHoveredId(benefit.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(benefit.id)}
                    onBlur={() => setHoveredId(null)}
                    aria-pressed={isSelected}
                    className="group flex w-full items-center justify-between gap-4 py-3 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B20] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EF]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-xs font-bold tracking-[0.14em] text-[#F47B20]">
                        {benefit.num}
                      </span>
                      <span
                        className={`text-[15px] font-bold tracking-[-0.01em] transition-colors duration-300 ${
                          isHighlighted ? "text-[#F47B20]" : "text-[#141414]"
                        }`}
                      >
                        {benefit.title}
                      </span>
                      <span
                        className="h-[2px] bg-[#F47B20] transition-all duration-300"
                        style={{ width: isSelected ? "18px" : "0px" }}
                      />
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                        isHighlighted
                          ? "translate-x-0.5 -translate-y-0.5 text-[#F47B20]"
                          : "text-[#75634B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F47B20]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Selected Benefit Description (Fixed min-height prevents layout shift) */}
            <div className="mt-3 min-h-[44px]">
              <p
                key={activeBenefit.id}
                className="text-sm leading-relaxed text-[#75634B] transition-opacity duration-300"
              >
                <span className="font-semibold text-[#141414]">
                  {activeBenefit.title}:{" "}
                </span>
                {activeBenefit.description}
              </p>
            </div>
          </div>
        </div>

        {/* Section Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6C3A6]/70 pt-3.5">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#75634B]">
            FIG. 08 / THE FUTURE YOU
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F47B20]">
            DISCOVER · DEVELOP · EVOLVE
          </span>
        </div>
      </div>
    </section>
  );
}
