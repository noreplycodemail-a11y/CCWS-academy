import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

gsap.registerPlugin(ScrollTrigger);

const DURATION_OPTIONS = [
  {
    id: "3-months",
    months: 3,
    formattedMonths: "03",
    percentage: 0.25,
    highlightedTicks: 3,
    moduleLabel: "MODULE 01",
    dialSubtitle: "FOCUSED EXPERIENCE",
    eyebrow: "01 / FOCUSED INTERNSHIP",
    heading: "3 Months Internship",
    description:
      "A focused internship experience designed to help you apply your knowledge and develop practical skills.",
    points: [
      "Focused learning duration.",
      "Practical skill development.",
      "Short-term commitment.",
    ],
    ctaLabel: "Apply for 3 Months",
  },
  {
    id: "6-months",
    months: 6,
    formattedMonths: "06",
    percentage: 0.5,
    highlightedTicks: 6,
    moduleLabel: "MODULE 02",
    dialSubtitle: "EXTENDED EXPERIENCE",
    eyebrow: "02 / EXTENDED INTERNSHIP",
    heading: "6 Months Internship",
    description:
      "An extended internship experience with more time to learn, practice and develop professional skills.",
    points: [
      "Extended learning duration.",
      "Continued skill development.",
      "Longer learning commitment.",
    ],
    ctaLabel: "Apply for 6 Months",
  },
];

const DIAL_CX = 160;
const DIAL_CY = 132;
const ORANGE_RING_RADIUS = 72;
const ORANGE_RING_CIRCUMFERENCE = 2 * Math.PI * ORANGE_RING_RADIUS;

function ArchitecturalTimeDial({ option, isActive, onHoverStart, onHoverEnd }) {
  const uid = option.id;
  const targetDashOffset =
    ORANGE_RING_CIRCUMFERENCE * (1 - option.percentage);

  const ticks = Array.from({ length: 12 }, (_, idx) => {
    const angleDeg = idx * 30 - 90;
    const angleRad = (angleDeg * Math.PI) / 180;
    const isHighlighted = idx < option.highlightedTicks;
    const isMajor = idx % 3 === 0;
    const innerR = isMajor ? 82 : 85;
    const outerR = 92;

    return {
      idx,
      isHighlighted,
      isMajor,
      x1: DIAL_CX + innerR * Math.cos(angleRad),
      y1: DIAL_CY + innerR * Math.sin(angleRad),
      x2: DIAL_CX + outerR * Math.cos(angleRad),
      y2: DIAL_CY + outerR * Math.sin(angleRad),
    };
  });

  return (
    <div
      className="relative flex flex-col items-center"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      {/* Top Module Annotation */}
      <div
        data-duration-final
        className="mb-1.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E7758]"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
        <span>{option.moduleLabel}</span>
      </div>

      {/* 3D Architectural Time Dial SVG */}
      <svg
        viewBox="0 0 320 310"
        className="h-auto w-full max-w-[270px] overflow-visible sm:max-w-[295px] lg:max-w-[310px]"
        role="img"
        aria-label={`${option.formattedMonths} Months Architectural Time Dial`}
      >
        <defs>
          <linearGradient
            id={`pedestal-top-${uid}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#F8ECD8" />
            <stop offset="55%" stopColor="#E4D3B7" />
            <stop offset="100%" stopColor="#D6C3A6" />
          </linearGradient>

          <linearGradient
            id={`pedestal-front-${uid}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#D6C3A6" />
            <stop offset="100%" stopColor="#A58C6C" />
          </linearGradient>

          <linearGradient
            id={`pedestal-side-${uid}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#A58C6C" />
            <stop offset="100%" stopColor="#8E7758" />
          </linearGradient>

          <linearGradient
            id={`frame-bevel-${uid}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#F8ECD8" />
            <stop offset="45%" stopColor="#D6C3A6" />
            <stop offset="100%" stopColor="#8E7758" />
          </linearGradient>

          <linearGradient
            id={`frame-depth-${uid}`}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#A58C6C" />
            <stop offset="100%" stopColor="#8E7758" />
          </linearGradient>

          <radialGradient
            id={`ivory-recess-${uid}`}
            cx="45%"
            cy="38%"
            r="65%"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#F3F0E8" />
            <stop offset="100%" stopColor="#E4D3B7" />
          </radialGradient>

          <filter
            id={`dial-shadow-${uid}`}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="6"
              floodColor="#141414"
              floodOpacity="0.14"
            />
          </filter>

          <filter
            id={`recess-shadow-${uid}`}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
          >
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2.5"
              floodColor="#8E7758"
              floodOpacity="0.28"
            />
          </filter>
        </defs>

        {/* Phase 01: Architectural Pedestal */}
        <g data-pedestal>
          {/* Contact Shadow */}
          <ellipse
            cx={DIAL_CX}
            cy="284"
            rx="108"
            ry="12"
            fill="#141414"
            opacity="0.1"
          />

          {/* Pedestal Top Surface */}
          <polygon
            points="66,246 254,246 274,262 46,262"
            fill={`url(#pedestal-top-${uid})`}
            stroke="#A58C6C"
            strokeWidth="0.8"
          />

          {/* Pedestal Front Surface */}
          <polygon
            points="46,262 274,262 274,280 46,280"
            fill={`url(#pedestal-front-${uid})`}
            stroke="#8E7758"
            strokeWidth="0.8"
          />

          {/* Pedestal Right Bevel / Side Depth */}
          <polygon
            points="254,246 274,262 274,280 254,264"
            fill={`url(#pedestal-side-${uid})`}
            opacity="0.45"
          />

          {/* Subtle Bevel & Technical Construction Lines */}
          <line
            x1="56"
            y1="262"
            x2="264"
            y2="262"
            stroke="#F8ECD8"
            strokeWidth="1"
            opacity="0.8"
          />
          <line
            x1="78"
            y1="254"
            x2="242"
            y2="254"
            stroke="#8E7758"
            strokeWidth="0.6"
            strokeDasharray="3 3"
            opacity="0.55"
          />
          <line
            x1="30"
            y1="280"
            x2="290"
            y2="280"
            stroke="#D6C3A6"
            strokeWidth="0.7"
            opacity="0.7"
          />
        </g>

        {/* Phase 02: Structural Support & Circular Assembly */}
        <g data-support>
          {/* Structural Support Pedestal Neck */}
          <polygon
            points="132,222 188,222 198,254 122,254"
            fill={`url(#pedestal-front-${uid})`}
            stroke="#8E7758"
            strokeWidth="0.8"
          />
          <polygon
            points="142,222 178,222 184,254 136,254"
            fill="#F8ECD8"
            opacity="0.35"
          />
          <rect
            x="116"
            y="251"
            width="88"
            height="5"
            rx="1.5"
            fill="#8E7758"
            opacity="0.85"
          />
        </g>

        {/* Back Circular Depth Layer */}
        <g data-dial-back>
          <circle
            cx={DIAL_CX}
            cy={DIAL_CY + 6}
            r="104"
            fill={`url(#frame-depth-${uid})`}
            filter={`url(#dial-shadow-${uid})`}
          />
        </g>

        {/* Outer Circular Frame & Decorative Rotating Ring */}
        <g data-dial-frame>
          <circle
            cx={DIAL_CX}
            cy={DIAL_CY}
            r="104"
            fill={`url(#frame-bevel-${uid})`}
            stroke="#8E7758"
            strokeWidth="1.2"
          />

          {/* Decorative Outer Ring (Rotates gently on hover/focus) */}
          <g
            style={{
              transformOrigin: `${DIAL_CX}px ${DIAL_CY}px`,
              transform: isActive ? "rotate(18deg)" : "rotate(0deg)",
              transition: "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle
              cx={DIAL_CX}
              cy={DIAL_CY}
              r="98"
              fill="none"
              stroke="#8E7758"
              strokeWidth="0.9"
              strokeDasharray="6 4 2 4"
              opacity="0.7"
            />
            <circle
              cx={DIAL_CX}
              cy={DIAL_CY - 98}
              r="2.2"
              fill="#F47B20"
              opacity={isActive ? 1 : 0.65}
            />
            <circle
              cx={DIAL_CX}
              cy={DIAL_CY + 98}
              r="2.2"
              fill="#8E7758"
              opacity="0.7"
            />
          </g>
        </g>

        {/* Recessed Ivory Inner Surface */}
        <g data-dial-inner>
          <circle
            cx={DIAL_CX}
            cy={DIAL_CY}
            r="88"
            fill={`url(#ivory-recess-${uid})`}
            stroke="#A58C6C"
            strokeWidth="1"
            filter={`url(#recess-shadow-${uid})`}
          />
          <circle
            cx={DIAL_CX}
            cy={DIAL_CY}
            r="72"
            fill="none"
            stroke="#D6C3A6"
            strokeWidth="6"
            opacity="0.45"
          />
          <circle
            cx={DIAL_CX}
            cy={DIAL_CY}
            r="56"
            fill="#FFFFFF"
            stroke="#E4D3B7"
            strokeWidth="1"
            opacity="0.85"
          />
        </g>

        {/* Phase 03: Twelve Technical Time Markings */}
        <g>
          {ticks.map((tick) => (
            <line
              key={tick.idx}
              data-dial-tick={uid}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke={tick.isHighlighted ? "#F47B20" : "#A58C6C"}
              strokeWidth={tick.isMajor ? "2.2" : "1.4"}
              strokeLinecap="round"
              opacity={tick.isHighlighted ? 1 : 0.65}
            />
          ))}
        </g>

        {/* Phase 05: Orange Circular Duration Indicator */}
        <circle
          data-orange-ring={uid}
          data-target-offset={targetDashOffset}
          cx={DIAL_CX}
          cy={DIAL_CY}
          r={ORANGE_RING_RADIUS}
          fill="none"
          stroke="#F47B20"
          strokeWidth={isActive ? "7" : "6"}
          strokeLinecap="round"
          strokeDasharray={ORANGE_RING_CIRCUMFERENCE}
          strokeDashoffset={targetDashOffset}
          transform={`rotate(-90 ${DIAL_CX} ${DIAL_CY})`}
          style={{
            transition: "stroke-width 400ms ease, filter 400ms ease",
            filter: isActive
              ? "drop-shadow(0 0 6px rgba(244, 123, 32, 0.45))"
              : "none",
          }}
        />

        {/* Phase 04: Centered Duration Counter & Label (Stationary on hover) */}
        <g>
          <text
            data-duration-counter={uid}
            data-target-value={option.months}
            x={DIAL_CX}
            y={DIAL_CY + 6}
            textAnchor="middle"
            fill="#141414"
            fontSize="42"
            fontWeight="700"
            letterSpacing="-0.03em"
          >
            {option.formattedMonths}
          </text>
          <text
            x={DIAL_CX}
            y={DIAL_CY + 24}
            textAnchor="middle"
            fill="#62594D"
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="0.22em"
          >
            MONTHS
          </text>
        </g>
      </svg>

      {/* Subtitle Below Dial */}
      <span
        data-duration-final
        className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#62594D]"
      >
        {option.dialSubtitle}
      </span>
    </div>
  );
}

export default function InternshipDuration() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;
    if (!section || !visual) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: visual,
            start: "top 80%",
            once: true,
          },
        });

        // Phase 01 — Architectural Foundation (~0.7s)
        tl.from("[data-pedestal]", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.15,
          ease: "power3.out",
        });

        // Phase 02 — Circular Assembly (~1.2s)
        tl.from(
          "[data-support]",
          {
            scaleY: 0,
            transformOrigin: "bottom center",
            opacity: 0,
            duration: 0.35,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.1"
        )
          .from(
            "[data-dial-back]",
            {
              scale: 0.88,
              transformOrigin: "center center",
              opacity: 0,
              duration: 0.35,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.15"
          )
          .from(
            "[data-dial-frame]",
            {
              scale: 0.9,
              transformOrigin: "center center",
              opacity: 0,
              duration: 0.4,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.15"
          )
          .from(
            "[data-dial-inner]",
            {
              scale: 0.92,
              transformOrigin: "center center",
              opacity: 0,
              duration: 0.35,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.2"
          );

        // Phase 03 — Technical Markings (~0.8s)
        tl.from(
          "[data-dial-tick='3-months']",
          {
            opacity: 0,
            scale: 0.5,
            transformOrigin: "center center",
            duration: 0.25,
            stagger: 0.045,
            ease: "power2.out",
          },
          "-=0.1"
        ).from(
          "[data-dial-tick='6-months']",
          {
            opacity: 0,
            scale: 0.5,
            transformOrigin: "center center",
            duration: 0.25,
            stagger: 0.045,
            ease: "power2.out",
          },
          "<"
        );

        // Phase 04 — Duration Counter (~1.2s)
        const counter3 = section.querySelector(
          "[data-duration-counter='3-months']"
        );
        const counter6 = section.querySelector(
          "[data-duration-counter='6-months']"
        );
        const state = { val3: 0, val6: 0 };

        if (counter3) counter3.textContent = "00";
        if (counter6) counter6.textContent = "00";

        tl.to(state, {
          val3: 3,
          val6: 6,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            if (counter3) {
              counter3.textContent = String(Math.round(state.val3)).padStart(
                2,
                "0"
              );
            }
            if (counter6) {
              counter6.textContent = String(Math.round(state.val6)).padStart(
                2,
                "0"
              );
            }
          },
        });

        // Phase 05 — Orange Duration Rings (~1.3s)
        const ring3 = section.querySelector("[data-orange-ring='3-months']");
        const ring6 = section.querySelector("[data-orange-ring='6-months']");

        if (ring3 && ring6) {
          tl.fromTo(
            ring3,
            { strokeDashoffset: ORANGE_RING_CIRCUMFERENCE },
            {
              strokeDashoffset: Number(ring3.dataset.targetOffset),
              duration: 1.3,
              ease: "power2.inOut",
            }
          ).fromTo(
            ring6,
            { strokeDashoffset: ORANGE_RING_CIRCUMFERENCE },
            {
              strokeDashoffset: Number(ring6.dataset.targetOffset),
              duration: 1.3,
              ease: "power2.inOut",
            },
            "<"
          );
        }

        // Phase 06 — Final Content (~0.8s)
        tl.from("[data-duration-final]", {
          y: 14,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const leftOption = DURATION_OPTIONS[0];
  const rightOption = DURATION_OPTIONS[1];

  const renderProgramInfo = (option, gridPosClass) => {
    const isActive = activeId === option.id;

    return (
      <div
        className={`flex flex-col items-start pt-4 md:pt-5 ${gridPosClass}`}
        onMouseEnter={() => setActiveId(option.id)}
        onMouseLeave={() => setActiveId(null)}
        onFocus={() => setActiveId(option.id)}
        onBlur={() => setActiveId(null)}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E7758]">
          {option.eyebrow}
        </span>

        <h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-[#141414] sm:text-2xl">
          {option.heading}
        </h3>

        {/* Subtle Orange Accent Line */}
        <div
          className="mt-2 h-[2px] bg-[#F47B20] transition-all duration-400 ease-out"
          style={{ width: isActive ? "64px" : "28px" }}
        />

        <p className="mt-3 text-sm leading-relaxed text-[#62594D]">
          {option.description}
        </p>

        <div className="my-3.5 h-px w-full bg-[#D6C3A6]/60" />

        <ul className="space-y-2">
          {option.points.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2.5 text-sm text-[#141414]"
            >
              <Check
                className="h-3.5 w-3.5 shrink-0 text-[#F47B20]"
                strokeWidth={2.4}
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={openEnquiry}
          className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-[#F47B20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B20] focus-visible:ring-offset-2"
        >
          <span>{option.ctaLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="internship-duration"
      className="relative overflow-hidden bg-[#FFFFFF] py-10 text-[#141414] lg:py-12"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Top Technical Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#62594D]">
          <span>YOUR TIME. YOUR GROWTH.</span>
          <span className="shrink-0">04 / INTERNSHIP DURATION</span>
        </div>
        <div className="h-px w-full bg-[#D6C3A6]/70" />

        {/* Main Editorial Heading */}
        <div className="mx-auto max-w-3xl pt-6 text-center lg:pt-7">
          <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#141414]">
            Two Durations.
            <span className="mt-0.5 block text-[#F47B20]">
              One Professional Journey.
            </span>
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#62594D] sm:text-[15px]">
            Choose the internship duration that aligns with your learning
            goals.
          </p>
        </div>

        {/* Dual Time Architecture & Program Information */}
        <div ref={visualRef} className="relative mt-6 lg:mt-8">
          {/* Subtle Architectural Grid Behind Time Dial Visualization Only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[310px] opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(214, 195, 166, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 195, 166, 0.35) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse at center, black 45%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 45%, transparent 80%)",
            }}
          />

          <div className="relative grid grid-cols-1 gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-x-6 md:gap-y-2 lg:gap-x-10">
            {/* Left Dial (Mobile: 1st, Desktop: Col 1 Row 1) */}
            <div className="md:col-start-1 md:row-start-1">
              <ArchitecturalTimeDial
                option={leftOption}
                isActive={activeId === leftOption.id}
                onHoverStart={() => setActiveId(leftOption.id)}
                onHoverEnd={() => setActiveId(null)}
              />
            </div>

            {/* Left Program Info (Mobile: 2nd, Desktop: Col 1 Row 2) */}
            {renderProgramInfo(
              leftOption,
              "md:col-start-1 md:row-start-2"
            )}

            {/* Central Dashed OR Connector (Hidden on Mobile, Desktop: Col 2 Row 1) */}
            <div
              data-duration-final
              className="hidden md:col-start-2 md:row-start-1 md:flex md:flex-col md:items-center md:justify-center md:px-2"
            >
              <div className="h-14 w-px border-l border-dashed border-[#A58C6C]/60" />
              <span className="my-2 rounded-full border border-[#D6C3A6] bg-[#F3F0E8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#62594D]">
                OR
              </span>
              <div className="h-14 w-px border-l border-dashed border-[#A58C6C]/60" />
            </div>

            {/* Right Dial (Mobile: 3rd, Desktop: Col 3 Row 1) */}
            <div className="pt-4 md:col-start-3 md:row-start-1 md:pt-0">
              <ArchitecturalTimeDial
                option={rightOption}
                isActive={activeId === rightOption.id}
                onHoverStart={() => setActiveId(rightOption.id)}
                onHoverEnd={() => setActiveId(null)}
              />
            </div>

            {/* Right Program Info (Mobile: 4th, Desktop: Col 3 Row 2) */}
            {renderProgramInfo(
              rightOption,
              "md:col-start-3 md:row-start-2"
            )}
          </div>
        </div>

        {/* Bottom Technical Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6C3A6]/70 pt-3.5">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#62594D]">
            FIG. 04 / THE TIME ARCHITECTURE
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F47B20]">
            CHOOSE · LEARN · PROGRESS
          </span>
        </div>
      </div>
    </section>
  );
}
