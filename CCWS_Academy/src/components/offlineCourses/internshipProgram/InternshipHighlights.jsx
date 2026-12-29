
import { useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    id: 1,
    label: "EXPERIENCE",
    title: "Practical Exposure",
    description: "Apply what you learn.",
  },
  {
    id: 2,
    label: "DEVELOPMENT",
    title: "Project-Based Learning",
    description: "Build meaningful solutions.",
  },
  {
    id: 3,
    label: "GUIDANCE",
    title: "Mentor Support",
    description: "Learn with direction.",
  },
  {
    id: 4,
    label: "COLLABORATION",
    title: "Team Experience",
    description: "Grow through teamwork.",
  },
];

const codeLines = [
  { text: "function buildProject() {", color: "#F47B20" },
  { text: "  plan();", color: "#D6C3A6" },
  { text: "  develop();", color: "#F8ECD8" },
  { text: "  test();", color: "#D6C3A6" },
  { text: "  review();", color: "#F8ECD8" },
  { text: "}", color: "#F47B20" },
];

function HighlightItem({ item, active, setActive }) {
  const isActive = active === item.id;

  return (
    <div
      data-highlight
      tabIndex={0}
      onMouseEnter={() => setActive(item.id)}
      onMouseLeave={() => setActive(null)}
      onFocus={() => setActive(item.id)}
      onBlur={() => setActive(null)}
      className="group cursor-default py-3 outline-none"
    >
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
            isActive
              ? "scale-150 bg-[#FFB477]"
              : "bg-[#F47B20]"
          }`}
        />

        <span className="text-[10px] font-medium tracking-[0.18em] text-[#F47B20]">
          {String(item.id).padStart(2, "0")} / {item.label}
        </span>
      </div>

      <h3
        className={`text-xl font-medium leading-tight transition-colors duration-500 xl:text-2xl ${
          isActive ? "text-[#F47B20]" : "text-[#F8ECD8]"
        }`}
      >
        {item.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#AAAAAA]">
        {item.description}
      </p>

      <div
        className={`mt-4 h-px bg-[#F47B20] transition-all duration-500 ${
          isActive ? "w-16 opacity-100" : "w-7 opacity-40"
        }`}
      />
    </div>
  );
}

function WorkspaceVisual({ active }) {
  const uid = useId().replace(/:/g, "");

  const ids = {
    grid: `${uid}-grid`,
    platform: `${uid}-platform`,
    front: `${uid}-front`,
    desk: `${uid}-desk`,
    monitor: `${uid}-monitor`,
    shadow: `${uid}-shadow`,
    screen: `${uid}-screen`,
  };

  const url = (id) => `url(#${id})`;

  const accent = (id, fallback) =>
    active === id ? "#F47B20" : fallback;

  return (
    <svg
      viewBox="0 0 640 460"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-label="Architectural miniature developer workspace with computer, keyboard and project checklist"
    >
      <defs>
        <pattern
          id={ids.grid}
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M25 0H0V25"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.045"
            strokeWidth="0.8"
          />
        </pattern>

        <linearGradient
          id={ids.platform}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F8ECD8" />
          <stop offset="100%" stopColor="#C5AD8B" />
        </linearGradient>

        <linearGradient
          id={ids.front}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#B9A080" />
          <stop offset="100%" stopColor="#8E7758" />
        </linearGradient>

        <linearGradient
          id={ids.desk}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFF4E3" />
          <stop offset="100%" stopColor="#D6C3A6" />
        </linearGradient>

        <linearGradient
          id={ids.monitor}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F8ECD8" />
          <stop offset="100%" stopColor="#A58C6C" />
        </linearGradient>

        <linearGradient
          id={ids.screen}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#202020" />
          <stop offset="100%" stopColor="#101010" />
        </linearGradient>

        <filter
          id={ids.shadow}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* Architectural Background */}

      <g data-background>
        <rect
          x="25"
          y="15"
          width="590"
          height="420"
          fill={url(ids.grid)}
        />

        <circle
          cx="320"
          cy="220"
          r="195"
          fill="none"
          stroke="#D6C3A6"
          strokeOpacity="0.12"
          strokeDasharray="3 8"
        />

        <circle
          cx="320"
          cy="220"
          r="165"
          fill="none"
          stroke="#D6C3A6"
          strokeOpacity="0.06"
        />

        <path
          d="M320 10V440 M30 220H610"
          stroke="#D6C3A6"
          strokeOpacity="0.07"
          strokeDasharray="5 8"
        />

        {[
          [45, 35],
          [595, 35],
          [45, 425],
          [595, 425],
        ].map(([x, y], index) => (
          <g key={index}>
            <path
              d={`M${x - 5} ${y}H${x + 5} M${x} ${y - 5}V${y + 5}`}
              stroke="#D6C3A6"
              strokeOpacity="0.3"
            />
          </g>
        ))}
      </g>

      {/* Ground Shadow */}

      <ellipse
        data-foundation
        cx="320"
        cy="391"
        rx="220"
        ry="34"
        fill="#000000"
        opacity="0.65"
        filter={url(ids.shadow)}
      />

      {/* Architectural Foundation */}

      <g data-foundation>
        <polygon
          points="80,310 320,220 560,310 320,400"
          fill={url(ids.platform)}
        />

        <polygon
          points="80,310 320,400 320,425 80,335"
          fill={url(ids.front)}
        />

        <polygon
          points="320,400 560,310 560,335 320,425"
          fill="#8E7758"
        />

        <polyline
          points="80,310 320,400 560,310"
          fill="none"
          stroke="#F8ECD8"
          strokeWidth="1.5"
          strokeOpacity="0.8"
        />

        <polyline
          points="95,325 320,409 545,325"
          fill="none"
          stroke="#D6C3A6"
          strokeOpacity="0.45"
        />

        {/* Platform Construction Lines */}

        <path
          d="M140 288L380 378 M200 265L440 355 M260 243L500 333"
          fill="none"
          stroke="#8E7758"
          strokeOpacity="0.13"
        />

        <path
          d="M140 333L380 243 M200 355L440 265 M260 378L500 288"
          fill="none"
          stroke="#8E7758"
          strokeOpacity="0.13"
        />

        <polygon
          points="157,307 330,242 497,305 324,370"
          fill="#75634B"
          opacity="0.12"
        />
      </g>

      {/* Desk Legs */}

      {[
        { x: 175, y: 215 },
        { x: 345, y: 151 },
        { x: 295, y: 260 },
        { x: 465, y: 196 },
      ].map((leg, index) => (
        <g
          key={index}
          data-desk-leg
          transform={`translate(${leg.x} ${leg.y})`}
        >
          <polygon
            points="0,0 13,-5 13,85 0,90"
            fill="#8E7758"
          />

          <polygon
            points="0,0 11,4 11,94 0,90"
            fill="#D6C3A6"
          />

          <polygon
            points="11,4 24,-1 24,89 11,94"
            fill="#A58C6C"
          />

          <polygon
            points="0,0 13,-5 24,-1 11,4"
            fill="#F8ECD8"
          />
        </g>
      ))}

      {/* Three-Dimensional Desk */}

      <g data-tabletop>
        <polygon
          points="145,210 345,135 505,195 305,270"
          fill={url(ids.desk)}
          stroke="#F8ECD8"
          strokeWidth="1"
        />

        <polygon
          points="145,210 305,270 305,285 145,225"
          fill="#A58C6C"
        />

        <polygon
          points="305,270 505,195 505,210 305,285"
          fill="#8E7758"
        />

        <polyline
          points="145,210 305,270 505,195"
          fill="none"
          stroke="#FFF4E3"
          strokeWidth="1.5"
        />
      </g>

      {/* Monitor Stand */}

      <g data-monitor>
        <polygon
          points="265,211 330,187 374,204 309,228"
          fill="#8E7758"
          opacity="0.35"
        />

        <polygon
          points="263,207 328,183 370,199 305,223"
          fill="#D6C3A6"
        />

        <polygon
          points="263,207 305,223 305,228 263,212"
          fill="#A58C6C"
        />

        <polygon
          points="305,223 370,199 370,204 305,228"
          fill="#8E7758"
        />

        <path
          d="M305 155H328V204H305Z"
          fill={url(ids.monitor)}
        />

        <path
          d="M328 155L337 151V200L328 204Z"
          fill="#8E7758"
        />

        {/* Monitor Back and Frame */}

        <rect
          x="201"
          y="35"
          width="245"
          height="151"
          rx="7"
          fill="#8E7758"
          transform="translate(7 -5)"
        />

        <rect
          x="201"
          y="35"
          width="245"
          height="151"
          rx="7"
          fill={url(ids.monitor)}
          stroke={accent(1, "#F8ECD8")}
          strokeWidth="1.3"
          className="transition-colors duration-500"
        />

        <rect
          x="210"
          y="44"
          width="227"
          height="128"
          rx="3"
          fill="#101010"
        />

        <circle
          cx="323"
          cy="179"
          r="2"
          fill="#F47B20"
        />
      </g>

      {/* Code Editor */}

      <g data-screen>
        <rect
          x="212"
          y="46"
          width="223"
          height="124"
          rx="2"
          fill={url(ids.screen)}
        />

        <rect
          x="212"
          y="46"
          width="223"
          height="17"
          fill="#292929"
        />

        {["#F47B20", "#D6C3A6", "#8E7758"].map(
          (color, index) => (
            <circle
              key={color}
              cx={222 + index * 8}
              cy="54.5"
              r="2.3"
              fill={color}
            />
          )
        )}

        <text
          x="325"
          y="57"
          fill="#AAAAAA"
          fontSize="6.5"
          textAnchor="middle"
          letterSpacing="1"
        >
          PROJECT WORKSPACE
        </text>

        <rect
          x="212"
          y="63"
          width="20"
          height="107"
          fill="#191919"
        />

        <text
          x="244"
          y="76"
          fill="#AAAAAA"
          fontSize="7"
          fontFamily="monospace"
        >
          project.js
        </text>

        {codeLines.map((line, index) => (
          <g key={index} data-code-line>
            <text
              x="220"
              y={92 + index * 12}
              fontSize="7"
              fill="#666666"
              fontFamily="monospace"
            >
              {index + 1}
            </text>

            <text
              x="244"
              y={92 + index * 12}
              fontSize="9.5"
              fill={line.color}
              fontFamily="monospace"
              xmlSpace="preserve"
            >
              {line.text}
            </text>
          </g>
        ))}

        <rect
          data-code-cursor
          x="254"
          y="144"
          width="1.5"
          height="10"
          fill="#F47B20"
        />
      </g>

      {/* Keyboard */}

      <g data-keyboard>
        <polygon
          points="220,230 340,185 395,206 275,251"
          fill="#8E7758"
        />

        <polygon
          points="220,230 275,251 275,257 220,236"
          fill="#75634B"
        />

        <polygon
          points="275,251 395,206 395,212 275,257"
          fill="#A58C6C"
        />

        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 11 }).map((_, col) => {
            const x = 228 + col * 10 + row * 10;
            const y = 229 - col * 3.75 + row * 4;

            return (
              <polygon
                key={`${row}-${col}`}
                points={`${x},${y} ${x + 7},${y - 2.6} ${x + 14},${y} ${x + 7},${y + 2.6}`}
                fill={url(ids.desk)}
              />
            );
          })
        )}
      </g>

      {/* Mouse */}

      <g data-keyboard>
        <ellipse
          cx="426"
          cy="211"
          rx="14"
          ry="8"
          transform="rotate(-20 426 211)"
          fill="#8E7758"
        />

        <ellipse
          cx="426"
          cy="208"
          rx="14"
          ry="8"
          transform="rotate(-20 426 208)"
          fill="#F8ECD8"
        />

        <path
          d="M420 202L425 209"
          stroke="#8E7758"
          strokeWidth="1"
        />
      </g>

      {/* Project Checklist */}

      <g data-checklist>
        <rect
          x="454"
          y="111"
          width="73"
          height="95"
          rx="3"
          fill="#8E7758"
          transform="translate(4 -3)"
        />

        <rect
          x="454"
          y="111"
          width="73"
          height="95"
          rx="3"
          fill="#E4D3B7"
          stroke={accent(3, "#F8ECD8")}
          className="transition-colors duration-500"
        />

        <rect
          x="475"
          y="107"
          width="31"
          height="9"
          rx="2"
          fill="#A58C6C"
        />

        <text
          x="490.5"
          y="128"
          textAnchor="middle"
          fontSize="7"
          fontWeight="600"
          letterSpacing="0.7"
          fill="#75634B"
        >
          PROJECT TASKS
        </text>

        {["Plan", "Develop", "Test", "Review"].map(
          (task, index) => (
            <g key={task}>
              <rect
                x="464"
                y={137 + index * 15}
                width="8"
                height="8"
                rx="1"
                fill="none"
                stroke="#8E7758"
                strokeWidth="0.8"
              />

              <path
                data-checkmark
                d={`M465 ${141 + index * 15}l3 3 6 -7`}
                fill="none"
                stroke="#F47B20"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <text
                x="479"
                y={144 + index * 15}
                fontSize="8"
                fill="#75634B"
              >
                {task}
              </text>
            </g>
          )
        )}
      </g>

      {/* Orange 3D Code Sculpture */}

      <g data-code-block>
        <polygon
          points="280,332 332,312 384,332 332,352"
          fill={accent(2, "#F47B20")}
        />

        <polygon
          points="280,332 332,352 332,373 280,353"
          fill="#B85B1D"
        />

        <polygon
          points="332,352 384,332 384,353 332,373"
          fill="#D96D20"
        />

        <polyline
          points="280,332 332,352 384,332"
          fill="none"
          stroke="#FFB477"
          strokeWidth="1"
        />

        <text
          x="332"
          y="337"
          fill="#FFFFFF"
          fontSize="19"
          fontWeight="700"
          fontFamily="monospace"
          textAnchor="middle"
        >
          {"</>"}
        </text>
      </g>

      {/* Miniature Collaboration Blocks */}

      <g
        data-code-block
        className="transition-colors duration-500"
      >
        {[
          { x: 410, y: 310 },
          { x: 438, y: 299 },
          { x: 466, y: 288 },
        ].map(({ x, y }, index) => (
          <g key={index} transform={`translate(${x} ${y})`}>
            <polygon
              points="0,0 13,-5 26,0 13,5"
              fill={accent(4, "#F8ECD8")}
            />

            <polygon
              points="0,0 13,5 13,19 0,14"
              fill="#A58C6C"
            />

            <polygon
              points="13,5 26,0 26,14 13,19"
              fill="#8E7758"
            />
          </g>
        ))}
      </g>

      {/* Highlight Connector Lines */}

      <g className="hidden lg:block">
        {[
          {
            id: 1,
            path: "M201 96L140 76H8",
            x: 8,
            y: 76,
          },
          {
            id: 2,
            path: "M280 343L140 365H8",
            x: 8,
            y: 365,
          },
          {
            id: 3,
            path: "M527 150L565 76H632",
            x: 632,
            y: 76,
          },
          {
            id: 4,
            path: "M480 299L565 365H632",
            x: 632,
            y: 365,
          },
        ].map((connector) => (
          <g key={connector.id} data-connector>
            <path
              d={connector.path}
              fill="none"
              stroke="#F47B20"
              strokeWidth={active === connector.id ? 1.8 : 1}
              strokeOpacity={active === connector.id ? 1 : 0.55}
              strokeDasharray="4 5"
              className="transition-all duration-500"
            />

            <circle
              cx={connector.x}
              cy={connector.y}
              r="3"
              fill="#F47B20"
            />

            <circle
              cx={connector.x}
              cy={connector.y}
              r="7"
              fill="none"
              stroke="#F47B20"
              strokeOpacity="0.25"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function InternshipHighlights() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  const [active, setActive] = useState(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;

    if (!section || !visual) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Header Animation

          gsap.from("[data-section-heading]", {
            y: 25,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          });

          // Main Workspace Construction

          const tl = gsap.timeline({
            defaults: {
              ease: "power2.out",
            },
            scrollTrigger: {
              trigger: visual,
              start: "top 75%",
              once: true,
            },
          });
          tl.timeScale(1.6);

          // Phase 01 — Foundation

          tl.from("[data-foundation]", {
            y: 28,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          });

          // Phase 02 — Desk Legs

          tl.from("[data-desk-leg]", {
            scaleY: 0,
            opacity: 0,
            transformOrigin: "center bottom",
            duration: 0.45,
            stagger: 0.12,
          });

          // Tabletop

          tl.from("[data-tabletop]", {
            y: -22,
            opacity: 0,
            duration: 0.45,
          });

          // Phase 03 — Monitor and Accessories

          tl.from("[data-monitor]", {
            y: -25,
            opacity: 0,
            duration: 0.65,
          });

          tl.from(
            "[data-keyboard]",
            {
              y: 10,
              opacity: 0,
              duration: 0.45,
              stagger: 0.12,
            },
            "-=0.2"
          );

          // Phase 04 — Screen Activation

          tl.from("[data-screen]", {
            opacity: 0,
            duration: 0.3,
          });

          tl.from("[data-code-line]", {
            opacity: 0,
            x: -4,
            duration: 0.18,
            stagger: 0.16,
          });

          tl.from("[data-code-cursor]", {
            opacity: 0,
            duration: 0.15,
          });

          // Phase 05 — Project Checklist

          tl.from("[data-checklist]", {
            y: -12,
            opacity: 0,
            duration: 0.4,
          });

          tl.from("[data-checkmark]", {
            opacity: 0,
            scale: 0,
            transformOrigin: "center center",
            duration: 0.25,
            stagger: 0.16,
            ease: "back.out(1.4)",
          });

          // Code Sculpture and Collaboration

          tl.from(
            "[data-code-block]",
            {
              y: -18,
              opacity: 0,
              duration: 0.45,
              stagger: 0.12,
            },
            "-=0.25"
          );

          // Phase 06 — Connectors

          tl.from("[data-connector]", {
            opacity: 0,
            duration: 0.4,
            stagger: 0.1,
          });

          // Highlights

          tl.from(
            "[data-highlight]",
            {
              y: 15,
              opacity: 0,
              duration: 0.5,
              stagger: 0.12,
            },
            "-=0.35"
          );

          // Bottom Technical Caption

          tl.from(
            "[data-visual-caption]",
            {
              opacity: 0,
              y: 8,
              duration: 0.4,
            },
            "-=0.3"
          );
        }
      );
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="internship-highlights"
      className="relative overflow-hidden bg-[#141414] py-6 text-white md:py-8 lg:py-8"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* Section Technical Header */}

        <div
          data-section-heading
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6C3A6]/20 pb-4"
        >
          <span className="text-[9px] font-medium tracking-[0.2em] text-[#F47B20] sm:text-[11px]">
            EXPERIENCE THAT MAKES A DIFFERENCE
          </span>

          <span className="text-[10px] tracking-[0.16em] text-[#D6C3A6]/60">
            02 / INTERNSHIP HIGHLIGHTS
          </span>
        </div>

        {/* Main Heading */}

        <div className="mx-auto max-w-4xl pt-5 text-center md:pt-6">
          <h2
            data-section-heading
            className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.045em]"
          >
            More Than Learning.

            <span className="mt-1 block text-[#F47B20]">
              Real Professional Experience.
            </span>
          </h2>

          <p
            data-section-heading
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#AAAAAA] md:text-base"
          >
            Discover an environment where knowledge meets
            practical application.
          </p>
        </div>

        {/* Main Experience Hub */}

        <div
          ref={visualRef}
          className="relative mt-5 grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_2.6fr_1fr] lg:gap-0"
        >
          {/* Left Highlights */}

          <div className="order-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-24 xl:gap-32">
            {highlights.slice(0, 2).map((item) => (
              <HighlightItem
                key={item.id}
                item={item}
                active={active}
                setActive={setActive}
              />
            ))}
          </div>

          {/* Central Architectural Workspace */}

          <div className="relative order-1 mx-auto w-full max-w-[650px] lg:order-2">
            <WorkspaceVisual active={active} />

            <div
              data-visual-caption
              className="mt-1 flex items-center justify-center gap-3"
            >
              <span className="h-px w-5 bg-[#D6C3A6]/30 sm:w-10" />

              <span className="text-center text-[8px] font-medium tracking-[0.2em] text-[#D6C3A6] sm:text-[10px]">
                THE PROFESSIONAL EXPERIENCE HUB
              </span>

              <span className="h-px w-5 bg-[#D6C3A6]/30 sm:w-10" />
            </div>
          </div>

          {/* Right Highlights */}

          <div className="order-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-24 lg:pl-4 xl:gap-32">
            {highlights.slice(2, 4).map((item) => (
              <HighlightItem
                key={item.id}
                item={item}
                active={active}
                setActive={setActive}
              />
            ))}
          </div>
        </div>

        {/* Bottom Technical Footer */}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6C3A6]/20 pt-4">
          <span className="text-[9px] tracking-[0.16em] text-[#D6C3A6]/60 sm:text-[10px]">
            FIG. 02 / THE EXPERIENCE HUB
          </span>

          <span className="text-[9px] font-medium tracking-[0.16em] text-[#F47B20] sm:text-[10px]">
            PRACTICE · COLLABORATE · GROW
          </span>
        </div>
      </div>
    </section>
  );
}
