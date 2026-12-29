
import { useLayoutEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STUDIO_STEPS = [
  {
    id: "design",
    num: "01",
    title: "Design with Purpose",
    description: "Transform ideas into meaningful interfaces.",
  },
  {
    id: "develop",
    num: "02",
    title: "Develop with Confidence",
    description: "Bring your technical knowledge into practice.",
  },
  {
    id: "build",
    num: "03",
    title: "Build Working Solutions",
    description: "Create functional and responsive applications.",
  },
];

const CODE_LINES = [
  "import React from 'react';",
  "",
  "export default function App() {",
  "  return (",
  "    <main>",
  "      <Hero />",
  "      <Projects />",
  "    </main>",
  "  );",
  "}",
];

// ==================== STUDIO VISUAL ====================

function StudioVisual({ activeTarget }) {
  const uid = useId().replace(/:/g, "");

  const outline = (id) =>
    activeTarget === id ? "#F47B20" : "#CBD4CC";

  return (
    <svg
      viewBox="0 0 620 460"
      className="block h-auto w-full overflow-visible"
      role="img"
      aria-label="Development workspace showing wireframe, code editor, desktop website and mobile website"
    >
      <defs>
        <radialGradient id={`${uid}-background`}>
          <stop offset="0%" stopColor="#C9D9C9" />
          <stop offset="65%" stopColor="#E1E9DF" />
          <stop offset="100%" stopColor="#F0F2EE" />
        </radialGradient>

        <linearGradient
          id={`${uid}-metal`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#E7ECE6" />
          <stop offset="100%" stopColor="#A9BDB0" />
        </linearGradient>

        <filter
          id={`${uid}-shadow`}
          x="-30%"
          y="-30%"
          width="170%"
          height="180%"
        >
          <feDropShadow
            dx="0"
            dy="10"
            stdDeviation="9"
            floodColor="#344C3D"
            floodOpacity=".16"
          />
        </filter>

        <pattern
          id={`${uid}-grid`}
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M28 0H0V28"
            fill="none"
            stroke="#A9BDB0"
            strokeWidth=".5"
            opacity=".25"
          />
        </pattern>

        <clipPath id={`${uid}-screen`}>
          <rect x="7" y="7" width="386" height="186" rx="4" />
        </clipPath>
      </defs>

      {/* ================= BACKGROUND ================= */}

      <g data-studio-bg>
        <rect
          width="620"
          height="460"
          fill={`url(#${uid}-background)`}
        />

        <rect
          x="25"
          y="15"
          width="570"
          height="425"
          fill={`url(#${uid}-grid)`}
          opacity=".65"
        />

        <circle
          cx="310"
          cy="220"
          r="190"
          fill="none"
          stroke="#A9BDB0"
          strokeDasharray="4 7"
          opacity=".5"
        />

        <circle
          cx="310"
          cy="220"
          r="145"
          fill="none"
          stroke="#CBD4CC"
          opacity=".7"
        />

        <ellipse
          cx="310"
          cy="424"
          rx="220"
          ry="20"
          fill="#65746B"
          opacity=".08"
        />

        <text
          x="20"
          y="24"
          fontSize="9"
          letterSpacing="2"
          fill="#65746B"
        >
          STUDIO CANVAS / 01
        </text>
      </g>

      {/* ================= CONNECTORS ================= */}

      <g
        fill="none"
        stroke="#F47B20"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      >
        <path
          data-studio-connector
          d="M230 85 C260 50 300 50 335 85"
        />

        <path
          data-studio-connector
          d="M480 180 C530 205 480 235 435 250"
        />

        <path
          data-studio-connector
          d="M70 180 C25 230 55 270 105 290"
        />
      </g>

      {/* ================= DESIGN WINDOW ================= */}

      <g transform="translate(30 65) rotate(-7 130 90)">
        <g data-float-design>
          <g
            data-design-window
            filter={`url(#${uid}-shadow)`}
          >
            <rect
              width="260"
              height="180"
              rx="8"
              fill="#FFFFFF"
              stroke={outline("design")}
              strokeWidth={activeTarget === "design" ? 2 : 1}
              className="transition-colors duration-300"
            />

            <rect
              x="1"
              y="1"
              width="258"
              height="26"
              rx="7"
              fill="#E8EDE7"
            />

            {[13, 23, 33].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="13"
                r="3"
                fill={x === 13 ? "#F47B20" : "#A9BDB0"}
              />
            ))}

            <text
              x="245"
              y="17"
              textAnchor="end"
              fontSize="9"
              letterSpacing="1"
              fill="#65746B"
            >
              WIREFRAME.UI
            </text>

            <g data-wireframe-item>
              <rect
                x="12"
                y="37"
                width="236"
                height="18"
                rx="3"
                fill="#F0F2EE"
              />

              <rect
                x="20"
                y="44"
                width="35"
                height="5"
                rx="2"
                fill="#A9BDB0"
              />

              <rect
                x="190"
                y="44"
                width="48"
                height="5"
                rx="2"
                fill="#CBD4CC"
              />
            </g>

            <g data-wireframe-item>
              <rect
                x="12"
                y="64"
                width="236"
                height="62"
                fill="#DCE6DB"
                stroke="#F47B20"
                strokeDasharray="4 3"
              />

              <path
                d="M12 64L248 126M248 64L12 126"
                stroke="#A9BDB0"
                opacity=".6"
              />

              <rect
                x="23"
                y="76"
                width="100"
                height="8"
                rx="2"
                fill="#65746B"
              />

              <rect
                x="23"
                y="90"
                width="70"
                height="5"
                rx="2"
                fill="#A9BDB0"
              />

              <rect
                x="23"
                y="104"
                width="48"
                height="12"
                rx="3"
                fill="#F47B20"
              />

              {[
                [12, 64],
                [248, 64],
                [12, 126],
                [248, 126],
              ].map(([x, y]) => (
                <rect
                  key={`${x}-${y}`}
                  x={x - 3}
                  y={y - 3}
                  width="6"
                  height="6"
                  fill="#F47B20"
                />
              ))}
            </g>

            {[12, 92, 172].map((x) => (
              <g key={x} data-wireframe-item>
                <rect
                  x={x}
                  y="137"
                  width="76"
                  height="30"
                  rx="3"
                  fill="#F0F2EE"
                />

                <path
                  d={`M${x + 9} 147H${x + 60}
                      M${x + 9} 155H${x + 42}`}
                  stroke="#CBD4CC"
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>
        </g>
      </g>

      {/* ================= CODE EDITOR ================= */}

      <g transform="translate(315 38) rotate(5 135 105)">
        <g data-float-code>
          <g
            data-code-window
            filter={`url(#${uid}-shadow)`}
          >
            <rect
              width="270"
              height="224"
              rx="8"
              fill="#FFFFFF"
              stroke={outline("develop")}
              strokeWidth={activeTarget === "develop" ? 2 : 1}
              className="transition-colors duration-300"
            />

            <rect
              x="1"
              y="1"
              width="268"
              height="29"
              rx="7"
              fill="#E8EDE7"
            />

            <text
              x="13"
              y="19"
              fontSize="10"
              fontWeight="600"
              fill="#24352A"
            >
              Application.jsx
            </text>

            <rect
              x="211"
              y="8"
              width="47"
              height="15"
              rx="7"
              fill="#DCE6DB"
            />

            <text
              data-code-status
              x="234"
              y="18"
              fontSize="7"
              fontWeight="600"
              textAnchor="middle"
              fill="#526C5C"
            >
              READY
            </text>

            <rect
              x="1"
              y="30"
              width="27"
              height="193"
              fill="#F0F2EE"
            />

            {CODE_LINES.map((line, i) => (
              <g key={i}>
                <text
                  x="14"
                  y={48 + i * 16}
                  fontSize="9"
                  textAnchor="middle"
                  fill="#8B9F90"
                >
                  {i + 1}
                </text>

                <text
                  data-code-text
                  x="36"
                  y={48 + i * 16}
                  fontFamily="monospace"
                  fontSize="10"
                  xmlSpace="preserve"
                  fill={
                    i === 0 || i === 2 || i === 3
                      ? "#B95B20"
                      : "#344C3D"
                  }
                >
                  {line}
                </text>
              </g>
            ))}

            <rect
              data-code-cursor
              x="36"
              y="39"
              width="1.5"
              height="11"
              fill="#F47B20"
              opacity="0"
            />

            <path
              d="M28 201H269"
              stroke="#E4EBE2"
            />

            <text
              x="39"
              y="215"
              fontSize="8"
              fill="#65746B"
            >
              React · JSX · UTF-8
            </text>
          </g>
        </g>
      </g>

      {/* ================= LAPTOP ================= */}

      <g transform="translate(80 215)">
        <g
          data-laptop-mockup
          filter={`url(#${uid}-shadow)`}
        >
          <rect
            width="400"
            height="200"
            rx="9"
            fill="#526C5C"
            stroke={
              activeTarget === "build"
                ? "#F47B20"
                : "#526C5C"
            }
            strokeWidth="2"
            className="transition-colors duration-300"
          />

          <rect
            x="7"
            y="7"
            width="386"
            height="186"
            rx="4"
            fill="#FFFFFF"
          />

          <g clipPath={`url(#${uid}-screen)`}>
            {/* Website navigation */}

            <g data-laptop-site-part>
              <rect
                x="7"
                y="7"
                width="386"
                height="29"
                fill="#FFFFFF"
              />

              <text
                x="20"
                y="25"
                fontSize="12"
                fontWeight="700"
                fill="#24352A"
              >
                STUDIO.
              </text>

              <text
                x="375"
                y="24"
                fontSize="7"
                textAnchor="end"
                fill="#65746B"
              >
                HOME · ABOUT · WORK · CONTACT
              </text>
            </g>

            {/* Website hero */}

            <g data-laptop-site-part>
              <rect
                x="16"
                y="37"
                width="368"
                height="99"
                rx="3"
                fill="#DCE6DB"
              />

              <circle
                cx="306"
                cy="86"
                r="37"
                fill="#A9BDB0"
              />

              <circle
                cx="331"
                cy="86"
                r="25"
                fill="#F47B20"
              />

              <circle
                cx="306"
                cy="86"
                r="43"
                fill="none"
                stroke="#FFFFFF"
                opacity=".7"
              />

              <text
                x="30"
                y="64"
                fontSize="21"
                fontWeight="700"
                fill="#24352A"
              >
                Ideas into
              </text>

              <text
                x="30"
                y="86"
                fontSize="21"
                fontWeight="700"
                fill="#24352A"
              >
                reality.
              </text>

              <text
                x="30"
                y="99"
                fontSize="8"
                fill="#65746B"
              >
                Build meaningful digital experiences.
              </text>

              <rect
                x="30"
                y="109"
                width="76"
                height="17"
                rx="4"
                fill="#F47B20"
              />

              <text
                x="68"
                y="120"
                fontSize="8"
                textAnchor="middle"
                fill="#FFFFFF"
              >
                Explore More
              </text>
            </g>

            {/* Website content */}

            {[16, 140, 264].map((x, i) => (
              <g key={x} data-laptop-site-part>
                <rect
                  x={x}
                  y="145"
                  width="120"
                  height="39"
                  rx="3"
                  fill="#F0F2EE"
                />

                <circle
                  cx={x + 13}
                  cy="157"
                  r="5"
                  fill={i === 1 ? "#F47B20" : "#A9BDB0"}
                />

                <path
                  d={`M${x + 24} 155H${x + 104}
                      M${x + 10} 169H${x + 103}
                      M${x + 10} 175H${x + 75}`}
                  stroke="#A9BDB0"
                  strokeWidth="2"
                />
              </g>
            ))}
          </g>

          {/* Laptop metallic base */}

          <path
            d="M-15 200H415L435 213H-35Z"
            fill={`url(#${uid}-metal)`}
            stroke="#A9BDB0"
          />

          <path
            d="M-35 213H435L425 217H-25Z"
            fill="#A9BDB0"
          />

          <path
            d="M155 200H245L238 205H162Z"
            fill="#8B9F90"
          />
        </g>
      </g>

      {/* ================= MOBILE PREVIEW ================= */}

      <g transform="translate(490 267) rotate(5 45 80)">
        <g
          data-mobile-mockup
          filter={`url(#${uid}-shadow)`}
        >
          <rect
            width="90"
            height="170"
            rx="13"
            fill="#526C5C"
            stroke={
              activeTarget === "build"
                ? "#F47B20"
                : "#526C5C"
            }
            strokeWidth="2"
            className="transition-colors duration-300"
          />

          <rect
            x="4"
            y="4"
            width="82"
            height="162"
            rx="10"
            fill="#FFFFFF"
          />

          <rect
            x="31"
            y="8"
            width="28"
            height="5"
            rx="3"
            fill="#526C5C"
          />

          <text
            x="12"
            y="29"
            fontSize="9"
            fontWeight="700"
            fill="#24352A"
          >
            STUDIO.
          </text>

          <path
            d="M69 23H78M69 27H78"
            stroke="#65746B"
            strokeWidth="1.5"
          />

          <rect
            x="10"
            y="36"
            width="70"
            height="66"
            rx="3"
            fill="#DCE6DB"
          />

          <text
            x="16"
            y="51"
            fontSize="10"
            fontWeight="700"
            fill="#24352A"
          >
            Ideas into
          </text>

          <text
            x="16"
            y="64"
            fontSize="10"
            fontWeight="700"
            fill="#24352A"
          >
            reality.
          </text>

          <circle
            cx="63"
            cy="83"
            r="11"
            fill="#A9BDB0"
          />

          <rect
            x="16"
            y="79"
            width="32"
            height="10"
            rx="3"
            fill="#F47B20"
          />

          {[110, 134].map((y) => (
            <g key={y}>
              <rect
                x="10"
                y={y}
                width="70"
                height="19"
                rx="3"
                fill="#F0F2EE"
              />

              <path
                d={`M16 ${y + 6}H70
                    M16 ${y + 12}H55`}
                stroke="#A9BDB0"
                strokeWidth="1.5"
              />
            </g>
          ))}

          <rect
            x="31"
            y="160"
            width="28"
            height="2"
            rx="1"
            fill="#A9BDB0"
          />
        </g>
      </g>

      {/* ================= LIVE STATUS ================= */}

      <g data-live-status transform="translate(20 286)">
        <rect
          width="94"
          height="26"
          rx="13"
          fill="#FFFFFF"
          stroke="#CBD4CC"
        />

        <circle
          cx="13"
          cy="13"
          r="3"
          fill="#F47B20"
        />

        <text
          x="24"
          y="16"
          fontSize="8"
          fontWeight="600"
          fill="#526C5C"
        >
          LIVE PREVIEW
        </text>
      </g>
    </svg>
  );
}

// ==================== MAIN COMPONENT ====================

export default function InternshipProjects() {
  const sectionRef = useRef(null);
  const workspaceRef = useRef(null);

  const [selectedTarget, setSelectedTarget] = useState(null);
  const [hoveredTarget, setHoveredTarget] = useState(null);

  const activeTarget = hoveredTarget || selectedTarget;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const workspace = workspaceRef.current;

    if (!section || !workspace) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const codeElements = select("[data-code-text]");
        const cursor = select("[data-code-cursor]")[0];
        const status = select("[data-code-status]")[0];

        let floatingTweens = [];
        let inViewport = false;

        const originalText = codeElements.map(
          (element) => element.textContent
        );

        // ================= INITIAL STATE =================

        codeElements.forEach((element) => {
          element.textContent = "";
        });

        if (status) status.textContent = "TYPING";

        gsap.set(cursor, {
          opacity: 0,
        });

        // ================= FLOATING ANIMATION =================

        const startFloating = () => {
          floatingTweens = [
            gsap.to(select("[data-float-design]"), {
              y: -5,
              duration: 3.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              paused: !inViewport,
            }),

            gsap.to(select("[data-float-code]"), {
              y: 5,
              duration: 3.6,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              paused: !inViewport,
            }),
          ];
        };

        // ================= MAIN TIMELINE =================

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: workspace,
            start: "top 82%",
            once: true,
          },
          onComplete: startFloating,
        });

        // Normal speed: no timeScale(1.5)

        tl.from(select("[data-studio-bg]"), {
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
        });

        // Design window

        tl.from(select("[data-design-window]"), {
          x: -40,
          y: 15,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
        });

        // Wireframe construction

        tl.from(select("[data-wireframe-item]"), {
          y: 8,
          opacity: 0,
          duration: 0.35,
          stagger: 0.14,
          ease: "power2.out",
        });

        // Code editor

        tl.from(select("[data-code-window]"), {
          x: 35,
          y: -25,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        });

        // Actual character-by-character typing

        const totalCharacters = originalText.reduce(
          (total, line) => total + line.length,
          0
        );

        codeElements.forEach((element, index) => {
          const text = originalText[index];
          const typing = { count: 0 };

          tl.call(() => {
            if (!cursor) return;

            cursor.setAttribute("x", "36");
            cursor.setAttribute(
              "y",
              String(39 + index * 16)
            );

            gsap.set(cursor, { opacity: 1 });
          });

          tl.to(typing, {
            count: text.length,
            duration: Math.max(
              0.04,
              (text.length / totalCharacters) * 2.8
            ),
            ease: "none",

            onUpdate: () => {
              const count = Math.floor(typing.count);

              element.textContent = text.slice(0, count);

              if (cursor) {
                cursor.setAttribute(
                  "x",
                  String(36 + element.getComputedTextLength())
                );
              }
            },

            onComplete: () => {
              element.textContent = text;
            },
          });
        });

        tl.call(() => {
          if (status) status.textContent = "READY";
        });

        tl.to(cursor, {
          opacity: 0,
          duration: 0.2,
        });

        // Laptop construction

        tl.from(select("[data-laptop-mockup]"), {
          y: 35,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        });

        // Website interface reveal

        tl.from(
          select("[data-laptop-site-part]"),
          {
            y: 10,
            opacity: 0,
            duration: 0.4,
            stagger: 0.13,
            ease: "power2.out",
          },
          "-=0.15"
        );

        // Mobile preview

        tl.from(select("[data-mobile-mockup]"), {
          x: -35,
          y: 20,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        });

        // Connection paths

        tl.fromTo(
          select("[data-studio-connector]"),
          {
            opacity: 0,
            strokeDashoffset: 35,
          },
          {
            opacity: 0.8,
            strokeDashoffset: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power2.out",
          }
        );

        tl.from(select("[data-live-status]"), {
          y: 8,
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
        });

        // ================= CONTENT REVEAL =================

        gsap.from(select("[data-studio-content]"), {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",

          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });

        // ================= VIEWPORT CONTROL =================

        const visibilityTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",

          onToggle: (self) => {
            inViewport = self.isActive;

            floatingTweens.forEach((tween) => {
              if (inViewport) {
                tween.resume();
              } else {
                tween.pause();
              }
            });
          },
        });

        inViewport = visibilityTrigger.isActive;

        // ================= CLEANUP =================

        return () => {
          floatingTweens.forEach((tween) => tween.kill());

          codeElements.forEach((element, index) => {
            element.textContent = originalText[index];
          });

          if (status) status.textContent = "READY";

          if (cursor) {
            cursor.setAttribute("opacity", "0");
          }
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="internship-projects"
      className="relative overflow-hidden bg-[#F0F2EE] py-10 text-[#24352A] lg:py-12"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* ================= SECTION HEADER ================= */}

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#CBD4CC] pb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#65746B] sm:text-[11px]">
          <span>Learning Through Creation</span>
          <span>07 / Practical Experience</span>
        </div>

        {/* ================= MAIN LAYOUT ================= */}

        <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-[1.12fr_0.88fr] lg:grid-rows-[auto_auto] lg:content-center lg:items-center lg:gap-x-12 lg:gap-y-5 xl:gap-x-16">

          {/* ================= HEADING ================= */}

          <div className="order-1 min-w-0 lg:col-start-2 lg:row-start-1 lg:self-end">

            <span
              data-studio-content
              className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#65746B]"
            >
              The Practical Learning Studio
            </span>

            <h2
              data-studio-content
              className="mt-3 text-[clamp(2rem,3.2vw,3.2rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#24352A]"
            >
              Learn by Creating.

              <span className="mt-1 block text-[#F47B20]">
                Grow by Building.
              </span>
            </h2>

            <p
              data-studio-content
              className="mt-4 max-w-[490px] text-sm leading-[1.8] text-[#65746B] sm:text-base"
            >
              Turn your knowledge into meaningful digital
              solutions through hands-on development and
              creative problem-solving.
            </p>
          </div>

          {/* ================= LEFT WORKSPACE ================= */}

          <div
            ref={workspaceRef}
            className="order-2 min-w-0 lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center"
          >
            <div className="relative mx-auto w-full max-w-[720px]">
              <StudioVisual activeTarget={activeTarget} />
            </div>
          </div>

          {/* ================= CONTENT ROWS ================= */}

          <div className="order-3 min-w-0 divide-y divide-[#CBD4CC] border-y border-[#CBD4CC] lg:col-start-2 lg:row-start-2 lg:self-start">

            {STUDIO_STEPS.map((step) => {
              const isActive = activeTarget === step.id;

              return (
                <button
                  key={step.id}
                  data-studio-content
                  type="button"
                  aria-pressed={selectedTarget === step.id}

                  onMouseEnter={() =>
                    setHoveredTarget(step.id)
                  }

                  onMouseLeave={() =>
                    setHoveredTarget(null)
                  }

                  onFocus={() =>
                    setHoveredTarget(step.id)
                  }

                  onBlur={() =>
                    setHoveredTarget(null)
                  }

                  onClick={() =>
                    setSelectedTarget((previous) =>
                      previous === step.id
                        ? null
                        : step.id
                    )
                  }

                  className="group relative flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B20] lg:py-5"
                >
                  {/* Active indicator */}

                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 top-0 w-[2px] origin-top bg-[#F47B20] transition-transform duration-300 ${
                      isActive ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <div
                    className={`flex min-w-0 items-start gap-4 transition-transform duration-300 ${
                      isActive ? "translate-x-2" : ""
                    }`}
                  >
                    <span className="mt-1 shrink-0 text-xs font-bold tracking-[0.12em] text-[#F47B20]">
                      {step.num}
                    </span>

                    <div>
                      <h3
                        className={`text-base font-bold tracking-[-0.02em] transition-colors duration-300 lg:text-lg ${
                          isActive
                            ? "text-[#F47B20]"
                            : "text-[#24352A]"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-[#65746B]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                      isActive
                        ? "-translate-y-1 translate-x-1 text-[#F47B20]"
                        : "text-[#65746B]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= SECTION FOOTER ================= */}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#CBD4CC] pt-4">

          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#65746B]">
            FIG. 07 / THE DIGITAL PROJECT STUDIO
          </span>

          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F47B20]">
            DESIGN · DEVELOP · CREATE
          </span>

        </div>
      </div>
    </section>
  );
}
