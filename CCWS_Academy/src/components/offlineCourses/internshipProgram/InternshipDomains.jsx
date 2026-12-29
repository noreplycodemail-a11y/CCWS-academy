
import {
  useId,
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ==================== DOMAIN DATA ====================

const domains = [
  {
    id: "frontend",
    title: "Frontend Development",
    label: "FRONTEND",
    symbol: "</>",
    description:
      "Explore responsive interfaces, modern web technologies and interactive user experiences.",
    x: 95,
    y: 85,
    path: "M350 180H260V145H150V133",
  },
  {
    id: "backend",
    title: "Backend Development",
    label: "BACKEND",
    symbol: "API",
    description:
      "Explore server-side programming, database management and application APIs.",
    x: 295,
    y: 45,
    path: "M350 180V93",
  },
  {
    id: "fullstack",
    title: "Full Stack Development",
    label: "FULL STACK",
    symbol: "{ }",
    description:
      "Explore complete web application development by connecting frontend and backend technologies.",
    x: 495,
    y: 85,
    path: "M350 180H440V145H550V133",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    label: "UI / UX",
    symbol: "UX",
    description:
      "Explore digital interface design, visual communication and user experience concepts.",
    x: 95,
    y: 295,
    path: "M350 250H260V280H150V295",
  },
  {
    id: "python",
    title: "Python Development",
    label: "PYTHON",
    symbol: "Py",
    description:
      "Explore Python programming, problem-solving and practical application development.",
    x: 295,
    y: 335,
    path: "M350 250V335",
  },
  {
    id: "aiml",
    title: "Artificial Intelligence & ML",
    label: "AI / ML",
    symbol: "AI",
    description:
      "Explore artificial intelligence, machine learning and data-driven problem-solving concepts.",
    x: 495,
    y: 295,
    path: "M350 250H440V280H550V295",
  },
];

// ==================== MICROCHIP COMPONENT ====================

function Microchip({
  domain,
  active,
  metalGradient,
  shadowFilter,
  onSelect,
  onHover,
}) {
  return (
    <g transform={`translate(${domain.x} ${domain.y})`}>
      <g
        data-domain-chip
        role="button"
        tabIndex={0}
        aria-label={`Select ${domain.title}`}
        aria-pressed={active}
        onClick={() => onSelect(domain.id)}
        onMouseEnter={() => onHover(domain.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(domain.id)}
        onBlur={() => onHover(null)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(domain.id);
          }
        }}
        className="cursor-pointer outline-none"
      >
        {/* Chip Shadow */}

        <rect
          x="5"
          y="8"
          width="110"
          height="48"
          rx="3"
          fill="#000000"
          opacity="0.5"
          filter={shadowFilter}
        />

        {/* Top and Bottom Connector Pins */}

        <g data-chip-pins>
          {Array.from({ length: 6 }).map((_, index) => (
            <g key={index}>
              <path
                d={`M${10 + index * 18} -9V7`}
                stroke="#8E7758"
                strokeWidth="5"
              />

              <path
                d={`M${10 + index * 18} -9V5`}
                stroke="#D6C3A6"
                strokeWidth="2.5"
              />

              <path
                d={`M${10 + index * 18} 43V58`}
                stroke="#8E7758"
                strokeWidth="5"
              />

              <path
                d={`M${10 + index * 18} 45V58`}
                stroke="#D6C3A6"
                strokeWidth="2.5"
              />
            </g>
          ))}

          {/* Side Pins */}

          {Array.from({ length: 3 }).map((_, index) => (
            <g key={index}>
              <path
                d={`M-9 ${12 + index * 12}H5`}
                stroke="#A58C6C"
                strokeWidth="4"
              />

              <path
                d={`M105 ${12 + index * 12}H119`}
                stroke="#A58C6C"
                strokeWidth="4"
              />
            </g>
          ))}
        </g>

        {/* Chip Structural Depth */}

        <rect
          x="5"
          y="6"
          width="110"
          height="48"
          rx="3"
          fill={active ? "#B85B1D" : "#8E7758"}
          className="transition-colors duration-500"
        />

        {/* Main Metallic Surface */}

        <rect
          width="110"
          height="48"
          rx="3"
          fill={active ? "#F47B20" : metalGradient}
          stroke={active ? "#FFB477" : "#F8ECD8"}
          strokeWidth="1.2"
          className="transition-all duration-500"
        />

        {/* Inner Technical Border */}

        <rect
          x="5"
          y="5"
          width="100"
          height="38"
          rx="1"
          fill="none"
          stroke={active ? "#FFB477" : "#A58C6C"}
          strokeWidth="0.8"
        />

        {/* Chip Orientation Marker */}

        <circle
          cx="9"
          cy="9"
          r="1.7"
          fill={active ? "#FFFFFF" : "#8E7758"}
        />

        {/* Technology Symbol */}

        <text
          x="55"
          y="24"
          textAnchor="middle"
          fontSize="19"
          fontWeight="700"
          fill={active ? "#FFFFFF" : "#141414"}
          className="pointer-events-none transition-colors duration-500"
        >
          {domain.symbol}
        </text>

        {/* Technology Label */}

        <text
          x="55"
          y="37"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="500"
          letterSpacing="1"
          fill={active ? "#FFFFFF" : "#62594D"}
          className="pointer-events-none"
        >
          {domain.label}
        </text>
      </g>
    </g>
  );
}

// ==================== CENTRAL PROCESSOR ====================

function CentralProcessor({ shadowFilter }) {
  return (
    <g data-central-processor>
      {/* Processor Shadow */}

      <rect
        x="266"
        y="183"
        width="180"
        height="86"
        rx="4"
        fill="#000000"
        opacity="0.6"
        filter={shadowFilter}
      />

      {/* Processor Pins */}

      <g data-processor-pins>
        {Array.from({ length: 10 }).map((_, index) => (
          <g key={index}>
            <path
              d={`M${269 + index * 18} 162V183`}
              stroke="#8E7758"
              strokeWidth="6"
            />

            <path
              d={`M${269 + index * 18} 162V180`}
              stroke="#D6C3A6"
              strokeWidth="3"
            />

            <path
              d={`M${269 + index * 18} 247V268`}
              stroke="#8E7758"
              strokeWidth="6"
            />

            <path
              d={`M${269 + index * 18} 250V268`}
              stroke="#D6C3A6"
              strokeWidth="3"
            />
          </g>
        ))}

        {Array.from({ length: 5 }).map((_, index) => (
          <g key={index}>
            <path
              d={`M241 ${185 + index * 15}H263`}
              stroke="#A58C6C"
              strokeWidth="6"
            />

            <path
              d={`M437 ${185 + index * 15}H459`}
              stroke="#A58C6C"
              strokeWidth="6"
            />
          </g>
        ))}
      </g>

      {/* Processor Bottom Layer */}

      <rect
        x="267"
        y="178"
        width="180"
        height="85"
        rx="4"
        fill="#8E7758"
      />

      {/* Processor Metallic Frame */}

      <rect
        x="260"
        y="172"
        width="180"
        height="85"
        rx="4"
        fill="#D6C3A6"
        stroke="#F8ECD8"
      />

      {/* Orange Processor Surface */}

      <rect
        x="265"
        y="177"
        width="170"
        height="75"
        rx="3"
        fill="#F47B20"
        stroke="#FFB477"
        strokeWidth="1.5"
      />

      {/* Beveled Surface */}

      <path
        d="M270 182H430V187H270Z"
        fill="#FFB477"
        opacity="0.65"
      />

      <rect
        x="273"
        y="185"
        width="154"
        height="59"
        rx="2"
        fill="none"
        stroke="#FFB477"
      />

      {/* CCWS Branding */}

      <text
        x="350"
        y="207"
        fontSize="23"
        fontWeight="700"
        textAnchor="middle"
        fill="#FFFFFF"
        letterSpacing="1"
      >
        CCWS
      </text>

      <text
        x="350"
        y="224"
        fontSize="10"
        textAnchor="middle"
        fill="#FFFFFF"
        letterSpacing="4"
      >
        ACADEMY
      </text>

      <text
        x="350"
        y="237"
        fontSize="6.5"
        textAnchor="middle"
        fill="#FFFFFF"
        letterSpacing="2"
      >
        TECHNOLOGY CORE
      </text>

      {/* Processor Corner Markers */}

      {[
        [278, 190],
        [422, 190],
        [278, 239],
        [422, 239],
      ].map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r="1.7"
          fill="#FFFFFF"
          opacity="0.7"
        />
      ))}
    </g>
  );
}

// ==================== MOTHERBOARD VISUAL ====================

function CircuitBoard({
  activeDomain,
  selectedDomain,
  onSelect,
  onHover,
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const boardGradient = `${uid}-board`;
  const metalGradient = `${uid}-metal`;
  const gridPattern = `${uid}-grid`;
  const shadowFilter = `${uid}-shadow`;

  return (
    <svg
      viewBox="0 0 700 440"
      className="h-auto w-full overflow-visible"
      role="group"
      aria-label="Interactive internship technology circuit board"
    >
      <defs>
        {/* Motherboard Gradient */}

        <linearGradient
          id={boardGradient}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#35312B" />
          <stop offset="50%" stopColor="#252320" />
          <stop offset="100%" stopColor="#1C1B19" />
        </linearGradient>

        {/* Champagne Metallic Gradient */}

        <linearGradient
          id={metalGradient}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F8ECD8" />
          <stop offset="45%" stopColor="#D6C3A6" />
          <stop offset="100%" stopColor="#A58C6C" />
        </linearGradient>

        {/* Technical Grid */}

        <pattern
          id={gridPattern}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M20 0H0V20"
            stroke="#D6C3A6"
            strokeWidth="0.5"
            strokeOpacity="0.09"
            fill="none"
          />
        </pattern>

        {/* Contact Shadow */}

        <filter
          id={shadowFilter}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* ==================== BOARD FOUNDATION ==================== */}

      <g data-board-foundation>
        <rect
          x="36"
          y="30"
          width="640"
          height="390"
          rx="9"
          fill="#000000"
          opacity="0.55"
          filter={`url(#${shadowFilter})`}
        />

        {/* Board Thickness */}

        <rect
          x="35"
          y="30"
          width="640"
          height="390"
          rx="9"
          fill="#8E7758"
        />

        <rect
          x="30"
          y="25"
          width="640"
          height="390"
          rx="9"
          fill="#A58C6C"
        />

        {/* Main Motherboard */}

        <rect
          x="25"
          y="20"
          width="640"
          height="390"
          rx="9"
          fill={`url(#${boardGradient})`}
          stroke="#D6C3A6"
          strokeWidth="1.2"
        />

        <rect
          x="35"
          y="30"
          width="620"
          height="370"
          rx="4"
          fill={`url(#${gridPattern})`}
          stroke="#494137"
        />

        {/* Beveled Edge */}

        <path
          d="M35 21H650Q664 21 664 35"
          stroke="#F8ECD8"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Mounting Screws */}

        {[
          [47, 42],
          [643, 42],
          [47, 388],
          [643, 388],
        ].map(([x, y], index) => (
          <g key={index}>
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="#141414"
              stroke="#8E7758"
            />

            <circle
              cx={x}
              cy={y}
              r="5"
              fill="#A58C6C"
              stroke="#D6C3A6"
            />

            <path
              d={`M${x - 3} ${y}H${x + 3}M${x} ${y - 3}V${y + 3}`}
              stroke="#494137"
              strokeWidth="1.2"
            />
          </g>
        ))}
      </g>

      {/* ==================== DECORATIVE CIRCUIT TRACES ==================== */}

      <g data-board-details>
        {Array.from({ length: 7 }).map((_, index) => (
          <g key={index}>
            <path
              d={`M60 ${155 + index * 18}H${85 + index * 8}V${165 + index * 18}H205`}
              stroke="#8E7758"
              strokeWidth="0.8"
              strokeOpacity="0.45"
              fill="none"
            />

            <path
              d={`M640 ${155 + index * 18}H${615 - index * 8}V${165 + index * 18}H495`}
              stroke="#8E7758"
              strokeWidth="0.8"
              strokeOpacity="0.45"
              fill="none"
            />
          </g>
        ))}

        {/* Electronic Capacitors */}

        {[60, 615].map((x) =>
          Array.from({ length: 5 }).map((_, index) => (
            <g
              key={`${x}-${index}`}
              transform={`translate(${x} ${175 + index * 19})`}
            >
              <rect
                x="2"
                y="2"
                width="20"
                height="9"
                fill="#141414"
              />

              <rect
                width="20"
                height="9"
                rx="1"
                fill="#8E7758"
              />

              <rect
                x="4"
                y="1"
                width="12"
                height="7"
                fill="#D6C3A6"
              />

              <path
                d="M0 4.5H4M16 4.5H20"
                stroke="#F8ECD8"
                strokeWidth="1.5"
              />
            </g>
          ))
        )}

        {/* Small Secondary Components */}

        {[
          [215, 55],
          [440, 55],
          [215, 365],
          [440, 365],
        ].map(([x, y], index) => (
          <g key={index}>
            <rect
              x={x + 3}
              y={y + 3}
              width="35"
              height="18"
              fill="#141414"
            />

            <rect
              x={x}
              y={y}
              width="35"
              height="18"
              rx="1"
              fill="#494137"
              stroke="#8E7758"
            />

            <path
              d={`M${x + 5} ${y + 5}H${x + 30}M${x + 5} ${y + 11}H${x + 24}`}
              stroke="#D6C3A6"
              strokeOpacity="0.5"
            />
          </g>
        ))}
      </g>

      {/* ==================== DOMAIN CIRCUIT CONNECTIONS ==================== */}

      {domains.map((domain) => {
        const isActive = activeDomain === domain.id;

        return (
          <g key={domain.id}>
            {/* Parallel Decorative Traces */}

            <path
              d={domain.path}
              transform="translate(-5 0)"
              stroke={isActive ? "#B85B1D" : "#8E7758"}
              strokeWidth="0.8"
              strokeOpacity="0.65"
              fill="none"
            />

            <path
              d={domain.path}
              transform="translate(5 0)"
              stroke={isActive ? "#B85B1D" : "#8E7758"}
              strokeWidth="0.8"
              strokeOpacity="0.65"
              fill="none"
            />

            {/* Main Circuit Path */}

            <path
              data-circuit-path={domain.id}
              d={domain.path}
              stroke={isActive ? "#F47B20" : "#A58C6C"}
              strokeWidth={isActive ? "2.5" : "1.3"}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              className="transition-colors duration-500"
            />
          </g>
        );
      })}

      {/* ==================== CENTRAL PROCESSOR ==================== */}

      <CentralProcessor
        shadowFilter={`url(#${shadowFilter})`}
      />

      {/* ==================== DOMAIN MICROCHIPS ==================== */}

      {domains.map((domain) => (
        <Microchip
          key={domain.id}
          domain={domain}
          active={activeDomain === domain.id}
          metalGradient={`url(#${metalGradient})`}
          shadowFilter={`url(#${shadowFilter})`}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}

      {/* ==================== ELECTRICAL SIGNAL ==================== */}

      <g
        data-electrical-signal
        opacity="0"
        pointerEvents="none"
      >
        <circle
          r="7"
          fill="#F47B20"
          opacity="0.18"
        />

        <circle
          r="3.5"
          fill="#F47B20"
          stroke="#FFB477"
          strokeWidth="1"
        />

        <circle
          r="1.4"
          fill="#FFFFFF"
        />
      </g>

      {/* ==================== TECHNICAL ANNOTATIONS ==================== */}

      <g data-board-annotation>
        <text
          x="62"
          y="45"
          fontSize="8"
          letterSpacing="1.8"
          fill="#D6C3A6"
        >
          CCWS / SYSTEM 05
        </text>

        <text
          x="62"
          y="391"
          fontSize="7"
          letterSpacing="1.5"
          fill="#D6C3A6"
        >
          TECHNOLOGY ECOSYSTEM
        </text>

        <circle
          cx="570"
          cy="390"
          r="3"
          fill="#F47B20"
        />

        <text
          x="580"
          y="393"
          fontSize="7"
          letterSpacing="1"
          fill="#D6C3A6"
        >
          SYSTEM ACTIVE
        </text>

        <text
          x="350"
          y="404"
          fontSize="7"
          textAnchor="middle"
          letterSpacing="1.5"
          fill="#D6C3A6"
        >
          DOMAIN /{" "}
          {String(
            domains.findIndex(
              (domain) => domain.id === selectedDomain
            ) + 1
          ).padStart(2, "0")}
        </text>
      </g>
    </svg>
  );
}

// ==================== MAIN COMPONENT ====================

export default function InternshipDomains() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  const [selectedDomain, setSelectedDomain] =
    useState("fullstack");

  const [hoveredDomain, setHoveredDomain] =
    useState(null);

  const [constructionComplete, setConstructionComplete] =
    useState(false);

  const activeDomain = hoveredDomain || selectedDomain;

  const selected = domains.find(
    (domain) => domain.id === selectedDomain
  );

  const selectedIndex = domains.findIndex(
    (domain) => domain.id === selectedDomain
  );

  // ==================== CONSTRUCTION ANIMATION ====================

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;

    if (!section || !visual) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        // Header Reveal

        gsap.from(select("[data-domain-heading]"), {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });

        // Prepare Circuit Paths

        const paths = select("[data-circuit-path]");

        paths.forEach((path) => {
          const length = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        // Main Timeline

        const tl = gsap.timeline({
          defaults: {
            ease: "power2.out",
          },
          scrollTrigger: {
            trigger: visual,
            start: "top 78%",
            once: true,
          },
          onComplete: () => {
            setConstructionComplete(true);
          },
        });

        // Phase 01 — Board Foundation

        tl.from(select("[data-board-foundation]"), {
          y: 30,
          opacity: 0,
          duration: 0.7,
        });

        // Decorative Components

        tl.from(
          select("[data-board-details]"),
          {
            opacity: 0,
            duration: 0.45,
          },
          "-=0.15"
        );

        // Phase 02 — Central Processor

        tl.from(select("[data-central-processor]"), {
          y: -35,
          opacity: 0,
          scale: 0.94,
          transformOrigin: "center center",
          duration: 0.85,
          ease: "power3.out",
        });

        // Phase 03 — Individual Microchips

        tl.from(select("[data-domain-chip]"), {
          y: -30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.23,
          ease: "power3.out",
        });

        // Phase 04 — Connector Pins

        tl.from(
          select("[data-chip-pins], [data-processor-pins]"),
          {
            opacity: 0,
            duration: 0.35,
            stagger: 0.07,
          },
          "-=0.1"
        );

        // Phase 05 — Circuit Trace Drawing

        tl.to(paths, {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.09,
          ease: "power2.inOut",
        });

        // Phase 06 — Technical Annotations

        tl.from(
          select("[data-board-annotation]"),
          {
            opacity: 0,
            duration: 0.5,
          },
          "-=0.1"
        );

        // Domain Navigation Reveal

        gsap.from(select("[data-domain-navigation]"), {
          y: 15,
          opacity: 0,
          duration: 0.6,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: select("[data-domain-list]")[0],
            start: "top 90%",
            once: true,
          },
        });
      },
      section
    );

    mm.add("(prefers-reduced-motion: reduce)", () => {
      setConstructionComplete(true);
    });

    return () => mm.revert();
  }, []);

  // ==================== ELECTRICAL SIGNAL ANIMATION ====================

  useEffect(() => {
    const visual = visualRef.current;

    if (!visual || !constructionComplete) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const path = visual.querySelector(
      `[data-circuit-path="${activeDomain}"]`
    );

    const signal = visual.querySelector(
      "[data-electrical-signal]"
    );

    if (!path || !signal) return;

    const length = path.getTotalLength();

    const signalProgress = {
      distance: 0,
    };

    const context = gsap.context(() => {
      gsap.set(signal, {
        opacity: 0,
      });

      const signalTimeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.9,
        paused: true,
      });

      signalTimeline
        .set(signalProgress, {
          distance: 0,
        })
        .set(signal, {
          opacity: 1,
        })
        .to(signalProgress, {
          distance: length,
          duration: 1.4,
          ease: "none",
          onUpdate: () => {
            const point = path.getPointAtLength(
              signalProgress.distance
            );

            gsap.set(signal, {
              x: point.x,
              y: point.y,
            });
          },
        })
        .to(signal, {
          opacity: 0,
          duration: 0.25,
        });

      // Pause Signal Outside Viewport

      ScrollTrigger.create({
        trigger: visual,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => signalTimeline.play(),
        onEnterBack: () => signalTimeline.play(),
        onLeave: () => signalTimeline.pause(),
        onLeaveBack: () => signalTimeline.pause(),
        onRefresh: (self) => {
          if (self.isActive) {
            signalTimeline.play();
          } else {
            signalTimeline.pause();
          }
        },
      });
    }, visual);

    return () => context.revert();
  }, [activeDomain, constructionComplete]);

  // ==================== RENDER ====================

  return (
    <section
      ref={sectionRef}
      id="internship-domains"
      className="relative overflow-hidden bg-[#141414] py-12 text-white md:py-14 lg:py-16"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* ==================== TECHNICAL HEADER ==================== */}

        <div
          data-domain-heading
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#494137] pb-4"
        >
          <span className="text-[9px] font-medium tracking-[0.2em] text-[#F47B20] sm:text-[11px]">
            CONNECTED BY TECHNOLOGY
          </span>

          <span className="text-[10px] tracking-[0.16em] text-[#D6C3A6]">
            05 / INTERNSHIP DOMAINS
          </span>
        </div>

        {/* ==================== MAIN HEADING ==================== */}

        <div className="mx-auto max-w-4xl pt-8 text-center md:pt-10">
          <h2
            data-domain-heading
            className="text-[clamp(2.2rem,4.5vw,3.7rem)] font-medium leading-[1.08] tracking-[-0.045em]"
          >
            One Technology Ecosystem.

            <span className="mt-1 block text-[#F47B20]">
              Multiple Career Paths.
            </span>
          </h2>

          <p
            data-domain-heading
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B9B1A5] md:text-base"
          >
            Discover your area of interest and build skills
            in the technology that inspires you.
          </p>
        </div>

        {/* ==================== MOTHERBOARD ==================== */}

        <div
          ref={visualRef}
          className="relative mx-auto mt-5 w-full max-w-[790px] md:mt-7"
        >
          <CircuitBoard
            activeDomain={activeDomain}
            selectedDomain={selectedDomain}
            onSelect={setSelectedDomain}
            onHover={setHoveredDomain}
          />
        </div>

        {/* ==================== VISUAL CAPTION ==================== */}

        <div className="mt-2 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#494137] sm:w-12" />

          <span className="text-center text-[8px] tracking-[0.2em] text-[#D6C3A6] sm:text-[10px]">
            THE TECHNOLOGY CIRCUIT BOARD
          </span>

          <span className="h-px w-8 bg-[#494137] sm:w-12" />
        </div>

        {/* ==================== DOMAIN NAVIGATION ==================== */}

        <div
          data-domain-list
          className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {domains.map((domain, index) => {
            const isActive = activeDomain === domain.id;

            const isSelected =
              selectedDomain === domain.id;

            return (
              <button
                key={domain.id}
                type="button"
                data-domain-navigation
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedDomain(domain.id)
                }
                onMouseEnter={() =>
                  setHoveredDomain(domain.id)
                }
                onMouseLeave={() =>
                  setHoveredDomain(null)
                }
                onFocus={() =>
                  setHoveredDomain(domain.id)
                }
                onBlur={() =>
                  setHoveredDomain(null)
                }
                className={`group relative flex w-full items-center gap-3 border-t border-[#494137] px-1 py-4 text-left outline-none transition-colors duration-500 focus-visible:ring-1 focus-visible:ring-[#F47B20] sm:gap-4 ${
                  isActive
                    ? "bg-[#F47B20]/[0.045]"
                    : "bg-transparent"
                }`}
              >
                {/* Orange Animated Border */}

                <span
                  className={`absolute left-0 top-0 h-px bg-[#F47B20] transition-all duration-500 ${
                    isActive ? "w-full" : "w-0"
                  }`}
                />

                {/* Domain Number */}

                <span
                  className={`shrink-0 text-xs tracking-wider transition-colors duration-500 ${
                    isActive
                      ? "text-[#F47B20]"
                      : "text-[#8E7758]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Domain Title */}

                <span
                  className={`flex-1 text-sm font-medium leading-snug transition-colors duration-500 md:text-base ${
                    isActive
                      ? "text-[#F47B20]"
                      : "text-white"
                  }`}
                >
                  {domain.title}
                </span>

                {/* Arrow Icon */}

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={`shrink-0 transition-all duration-500 ${
                    isActive
                      ? "-translate-y-0.5 translate-x-0.5 text-[#F47B20]"
                      : "text-[#8E7758]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* ==================== ACTIVE DOMAIN INFORMATION ==================== */}

        <div
          aria-live="polite"
          className="mt-5 border border-[#494137] bg-[#1B1917] px-5 py-5 md:px-7 md:py-6"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">

            {/* Selected Domain Number */}

            <div className="flex shrink-0 items-center gap-4">
              <span className="text-5xl font-light tracking-[-0.06em] text-[#F47B20] md:text-6xl">
                {String(selectedIndex + 1).padStart(2, "0")}
              </span>

              <span className="hidden h-12 w-px bg-[#494137] md:block" />
            </div>

            {/* Selected Domain Content */}

            <div className="min-w-0 flex-1">
              <span className="text-[9px] font-medium tracking-[0.2em] text-[#F47B20]">
                ACTIVE DOMAIN
              </span>

              <h3 className="mt-1 text-xl font-medium tracking-tight text-white md:text-2xl">
                {selected.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#B9B1A5]">
                {selected.description}
              </p>
            </div>

            {/* Selected Domain Symbol */}

            <div className="hidden shrink-0 items-center justify-center border-l border-[#494137] pl-8 lg:flex">
              <span className="text-4xl font-medium text-[#D6C3A6]">
                {selected.symbol}
              </span>
            </div>
          </div>
        </div>

        {/* ==================== TECHNICAL FOOTER ==================== */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#494137] pt-4">
          <span className="text-[9px] tracking-[0.16em] text-[#D6C3A6] sm:text-[10px]">
            FIG. 05 / THE TECHNOLOGY CIRCUIT
          </span>

          <span className="text-[9px] font-medium tracking-[0.16em] text-[#F47B20] sm:text-[10px]">
            CONNECT · CODE · CREATE
          </span>
        </div>
      </div>
    </section>
  );
}
