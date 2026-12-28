
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const concepts = [
  {
    id: "01",
    title: "Build the Foundation",
    topic: "Syntax, Variables & Data Types",
    description:
      "Understand the essential elements of Python and develop a strong programming foundation.",
    label: "FUNDAMENTALS",
    code: "x = 10",
    color: "#E4D5BD",
    side: "#B3A084",
    text: "#171717",
    x: 0,
    y: 0,
    fromX: -65,
    fromY: -45,
    rotation: -12,
    path: `
      M 0 0
      H 120
      V 42
      C 150 25 150 95 120 78
      V 120
      H 78
      C 95 90 25 90 42 120
      H 0
      Z
    `,
  },
  {
    id: "02",
    title: "Develop the Logic",
    topic: "Conditions & Loops",
    description:
      "Learn to control program execution, make decisions and solve problems logically.",
    label: "CONTROL FLOW",
    code: "if / else",
    color: "#F47B20",
    side: "#B95110",
    text: "#171717",
    x: 120,
    y: 0,
    fromX: 65,
    fromY: -45,
    rotation: 12,
    path: `
      M 0 0
      H 120
      V 120
      H 78
      C 95 150 25 150 42 120
      H 0
      V 78
      C 30 95 30 25 0 42
      Z
    `,
  },
  {
    id: "03",
    title: "Structure Your Code",
    topic: "Functions & Modules",
    description:
      "Write organized, reusable and maintainable Python programs using functions and modules.",
    label: "FUNCTIONS",
    code: "def solve():",
    color: "#292929",
    side: "#111111",
    text: "#FFFFFF",
    x: 0,
    y: 120,
    fromX: -65,
    fromY: 45,
    rotation: 10,
    path: `
      M 0 0
      H 42
      C 25 -30 95 -30 78 0
      H 120
      V 42
      C 90 25 90 95 120 78
      V 120
      H 0
      Z
    `,
  },
  {
    id: "04",
    title: "Bring Ideas to Life",
    topic: "Practical Programming",
    description:
      "Apply programming concepts to create meaningful programs and practical solutions.",
    label: "EXECUTION",
    code: "print(result)",
    color: "#E4D5BD",
    side: "#B3A084",
    text: "#171717",
    x: 120,
    y: 120,
    fromX: 65,
    fromY: 45,
    rotation: -10,
    path: `
      M 0 0
      H 42
      C 25 30 95 30 78 0
      H 120
      V 120
      H 0
      V 78
      C -30 95 -30 25 0 42
      Z
    `,
  },
];

const connectorPaths = [
  "M 12 105 H 45 L 85 145 H 110",
  "M 408 105 H 375 L 335 145 H 310",
  "M 12 335 H 45 L 85 295 H 110",
  "M 408 335 H 375 L 335 295 H 310",
];

function ConceptBlock({ item, active, onActivate, onLeave }) {
  return (
    <button
      type="button"
      data-concept
      onMouseEnter={onActivate}
      onMouseLeave={onLeave}
      onFocus={onActivate}
      onBlur={onLeave}
      onClick={onActivate}
      aria-pressed={active}
      className="group w-full cursor-pointer border-b border-[#D8CFC0]
        pb-5 text-left outline-none transition-all duration-300
        focus-visible:ring-2 focus-visible:ring-[#F47B20]"
    >
      <div className="mb-3 flex items-center gap-3">
        <span
          className={`flex h-8 w-8 items-center justify-center
            rounded-full text-[11px] font-semibold transition-colors
            duration-300 ${
              active
                ? "bg-[#F47B20] text-white"
                : "bg-[#171717] text-white"
            }`}
        >
          {item.id}
        </span>

        <span className="text-[10px] font-medium tracking-[0.18em] text-[#92816B]">
          CONCEPT / {item.id}
        </span>
      </div>

      <h3
        className={`mb-2 text-[21px] font-semibold leading-tight
          transition-colors duration-300 xl:text-[24px] ${
            active ? "text-[#F47B20]" : "text-[#171717]"
          }`}
      >
        {item.title}
      </h3>

      <p className="mb-2 text-[13px] font-medium text-[#D96B1D]">
        {item.topic}
      </p>

      <p className="max-w-[270px] text-[13px] leading-[1.75] text-[#77716A]">
        {item.description}
      </p>
    </button>
  );
}

export default function PythonOverview() {
  const sectionRef = useRef(null);
  const puzzleRef = useRef(null);

  const [active, setActive] = useState(null);
  const [assembled, setAssembled] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || !puzzleRef.current) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions;

        const pieces = Array.from(
          section.querySelectorAll("[data-puzzle-piece]")
        );

        const connectors = Array.from(
          section.querySelectorAll("[data-connector]")
        );

        const blocks = Array.from(
          section.querySelectorAll("[data-concept]")
        );

        if (reduced) {
          setAssembled(true);
          return;
        }

        setAssembled(false);

        pieces.forEach((piece, index) => {
          const item = concepts[index];

          gsap.set(piece, {
            x: item.fromX,
            y: item.fromY,
            rotation: item.rotation,
            transformOrigin: "50% 50%",
            opacity: 0,
          });
        });

        connectors.forEach((line) => {
          const length = line.getTotalLength();

          gsap.set(line, {
            strokeDasharray: length,
            strokeDashoffset: length,
            opacity: 0,
          });
        });

        gsap.set(blocks, {
          y: 18,
          opacity: 0,
        });

        gsap.set(
          section.querySelectorAll("[data-overview-header]"),
          {
            y: 20,
            opacity: 0,
          }
        );

        gsap.set(
          section.querySelectorAll("[data-blueprint]"),
          {
            opacity: 0,
            scale: 0.95,
            transformOrigin: "50% 50%",
          }
        );

        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },

          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        });

        // Header reveal
        timeline.to("[data-overview-header]", {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
        });

        // Blueprint reveal
        timeline.to(
          "[data-blueprint]",
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
          },
          "-=0.35"
        );

        // Reveal separated puzzle pieces
        timeline.to(pieces, {
          opacity: 1,
          duration: 0.45,
          stagger: 0.1,
        });

        // Assemble pieces one by one
        pieces.forEach((piece, index) => {
          timeline.to(
            piece,
            {
              x: 0,
              y: 0,
              rotation: 0,
              duration: 0.85,
              ease: "power2.inOut",
            },
            index === 0 ? "+=0.1" : "-=0.3"
          );
        });

        // Draw technical connectors
        timeline.to(
          connectors,
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            onComplete: () => {
              gsap.set(connectors, {
                strokeDasharray: "5 5",
                strokeDashoffset: 0,
              });
            },
          },
          "-=0.1"
        );

        // Reveal concept descriptions
        timeline.to(
          blocks,
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
          },
          "-=0.4"
        );

        timeline.call(() => {
          setAssembled(true);
        });
      },
      section
    );

    return () => {
      mm.revert();
    };
  }, []);

  const handleActivate = (id) => {
    setActive(id);
  };

  const handleLeave = () => {
    setActive(null);
  };

  const renderConcept = (index) => (
    <ConceptBlock
      key={concepts[index].id}
      item={concepts[index]}
      active={active === concepts[index].id}
      onActivate={() => handleActivate(concepts[index].id)}
      onLeave={handleLeave}
    />
  );

  return (
    <section
      ref={sectionRef}
      id="python-overview"
      className="relative overflow-hidden bg-white py-12 lg:py-16"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* SECTION EYEBROW */}

        <div
          data-overview-header
          className="flex items-center justify-between gap-4
            border-b border-[#DDD5C8] pb-4"
        >
          <span className="text-[9px] font-semibold uppercase
            tracking-[0.17em] text-[#F47B20] sm:text-[11px]">
            Every Piece Has a Purpose
          </span>

          <span className="text-right text-[9px] font-medium
            uppercase tracking-[0.17em] text-[#888888] sm:text-[11px]">
            03 / Course Overview
          </span>
        </div>

        {/* SECTION HEADING */}

        <div className="mx-auto max-w-[950px] pb-8 pt-8 text-center">
          <h2
            data-overview-header
            className="text-[30px] font-semibold leading-[1.12]
              tracking-[-0.045em] text-[#171717]
              sm:text-[38px] lg:text-[46px] xl:text-[52px]"
          >
            Connect the Concepts.{" "}
            <span className="text-[#F47B20]">
              Create Something Powerful.
            </span>
          </h2>

          <p
            data-overview-header
            className="mx-auto mt-4 max-w-[680px] text-[14px]
              leading-relaxed text-[#777777] lg:text-[15px]"
          >
            Understand how the essential building blocks of
            Python come together to create meaningful programs.
          </p>
        </div>

        {/* MAIN TECHNICAL CANVAS */}

        <div
          className="relative overflow-hidden rounded-[14px]
            border border-[#DED5C7] bg-[#F3F0E8]"
        >
          {/* Technical grid background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage: `
                linear-gradient(
                  rgba(159,143,119,0.13) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  rgba(159,143,119,0.13) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative px-5 py-5 sm:px-8 lg:px-10">

            {/* Canvas header */}

            <div className="flex items-center justify-between gap-3">
              <span className="text-[9px] font-medium uppercase
                tracking-[0.18em] text-[#95846E] sm:text-[10px]">
                The Programming Assembly
              </span>

              <span className="text-[9px] uppercase tracking-[0.16em]
                text-[#95846E] sm:text-[10px]">
                FIG. 001 / PYTHON
              </span>
            </div>

            {/* MAIN THREE COLUMN LAYOUT */}

            <div className="grid items-center gap-6 py-4
              lg:grid-cols-[1fr_minmax(320px,420px)_1fr]
              lg:gap-4">

              {/* LEFT CONTENT - DESKTOP */}

              <div className="hidden flex-col gap-10 lg:flex">
                {renderConcept(0)}
                {renderConcept(2)}
              </div>

              {/* CENTER PUZZLE */}

              <div className="relative mx-auto w-full max-w-[420px]">

                <svg
                  ref={puzzleRef}
                  viewBox="0 0 420 440"
                  className="block h-auto w-full overflow-visible"
                  aria-label="Four interlocking Python programming concepts"
                >
                  <defs>
                    <filter
                      id="python-puzzle-shadow"
                      x="-50%"
                      y="-50%"
                      width="200%"
                      height="200%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="10"
                        stdDeviation="8"
                        floodColor="#51412C"
                        floodOpacity="0.17"
                      />
                    </filter>

                    <linearGradient
                      id="python-piece-beige"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#F2E7D5" />
                      <stop offset="100%" stopColor="#D4C0A2" />
                    </linearGradient>

                    <linearGradient
                      id="python-piece-orange"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FFAA58" />
                      <stop offset="100%" stopColor="#EB701B" />
                    </linearGradient>

                    <linearGradient
                      id="python-piece-black"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#414141" />
                      <stop offset="100%" stopColor="#171717" />
                    </linearGradient>
                  </defs>

                  {/* BLUEPRINT DETAILS */}

                  <g data-blueprint>
                    <circle
                      cx="210"
                      cy="220"
                      r="183"
                      fill="none"
                      stroke="#C7B79E"
                      strokeWidth="0.8"
                      strokeDasharray="4 7"
                    />

                    <circle
                      cx="210"
                      cy="220"
                      r="170"
                      fill="none"
                      stroke="#D6CBB9"
                      strokeWidth="0.8"
                    />

                    <path
                      d="M210 22 V418 M12 220 H408"
                      fill="none"
                      stroke="#C6B9A5"
                      strokeWidth="0.7"
                      strokeDasharray="4 6"
                    />

                    {Array.from({ length: 24 }).map((_, index) => (
                      <line
                        key={index}
                        x1="210"
                        y1="32"
                        x2="210"
                        y2={index % 3 === 0 ? "43" : "38"}
                        stroke="#B9A88D"
                        strokeWidth="0.8"
                        transform={`rotate(${index * 15} 210 220)`}
                      />
                    ))}

                    <ellipse
                      cx="210"
                      cy="367"
                      rx="125"
                      ry="15"
                      fill="#AA987C"
                      opacity="0.14"
                    />
                  </g>

                  {/* CONNECTOR LINES */}

                  <g className="hidden lg:block">
                    {connectorPaths.map((path, index) => (
                      <path
                        key={index}
                        data-connector
                        d={path}
                        fill="none"
                        stroke={
                          active === concepts[index].id
                            ? "#F47B20"
                            : "#B9A78C"
                        }
                        strokeWidth={
                          active === concepts[index].id
                            ? "2"
                            : "1.1"
                        }
                        className="transition-all duration-300"
                      />
                    ))}
                  </g>

                  {/* PUZZLE ASSEMBLY */}

                  <g transform="translate(90 100)">
                    {concepts.map((item, index) => {
                      const isActive =
                        assembled && active === item.id;

                      const surface =
                        index === 1
                          ? "url(#python-piece-orange)"
                          : index === 2
                            ? "url(#python-piece-black)"
                            : "url(#python-piece-beige)";

                      return (
                        <g
                          key={item.id}
                          transform={`translate(${item.x} ${item.y})`}
                        >
                          {/* GSAP controls this group */}

                          <g data-puzzle-piece>

                            {/* Hover transform is separate
                                from the GSAP transform */}

                            <g
                              role="button"
                              tabIndex={0}
                              aria-label={item.title}
                              aria-pressed={active === item.id}
                              onMouseEnter={() =>
                                handleActivate(item.id)
                              }
                              onMouseLeave={handleLeave}
                              onFocus={() =>
                                handleActivate(item.id)
                              }
                              onBlur={handleLeave}
                              onClick={() =>
                                handleActivate(item.id)
                              }
                              onKeyDown={(event) => {
                                if (
                                  event.key === "Enter" ||
                                  event.key === " "
                                ) {
                                  event.preventDefault();
                                  handleActivate(item.id);
                                }
                              }}
                              className="cursor-pointer outline-none"
                              style={{
                                transform: isActive
                                  ? "translateY(-6px)"
                                  : "translateY(0px)",
                                transition:
                                  "transform 350ms ease",
                              }}
                            >
                              {/* Physical thickness */}

                              {Array.from({ length: 9 }).map(
                                (_, depth) => (
                                  <path
                                    key={depth}
                                    d={item.path}
                                    fill={item.side}
                                    transform={`translate(0 ${9 - depth})`}
                                    stroke={item.side}
                                    strokeWidth="0.5"
                                  />
                                )
                              )}

                              {/* Main puzzle surface */}

                              <path
                                d={item.path}
                                fill={surface}
                                stroke={
                                  isActive
                                    ? "#F47B20"
                                    : item.side
                                }
                                strokeWidth={
                                  isActive ? "2" : "0.7"
                                }
                                filter={
                                  isActive
                                    ? "url(#python-puzzle-shadow)"
                                    : undefined
                                }
                              />

                              {/* Subtle bevel highlight */}

                              <path
                                d={item.path}
                                fill="none"
                                stroke="#FFFFFF"
                                strokeOpacity="0.16"
                                strokeWidth="1.5"
                              />

                              {/* Piece number */}

                              <text
                                x="60"
                                y="28"
                                textAnchor="middle"
                                fill={item.text}
                                opacity="0.55"
                                fontSize="10"
                                letterSpacing="2"
                                className="pointer-events-none"
                              >
                                {item.id}
                              </text>

                              {/* Concept label */}

                              <text
                                x="60"
                                y="53"
                                textAnchor="middle"
                                fill={item.text}
                                fontSize="8.5"
                                fontWeight="600"
                                letterSpacing="0.7"
                                className="pointer-events-none"
                              >
                                {item.label}
                              </text>

                              {/* Code example */}

                              <text
                                x="60"
                                y="75"
                                textAnchor="middle"
                                fill={item.text}
                                fontSize="12"
                                fontWeight="600"
                                fontFamily="monospace"
                                className="pointer-events-none"
                              >
                                {item.code}
                              </text>
                            </g>
                          </g>
                        </g>
                      );
                    })}
                  </g>

                  {/* Blueprint labels */}

                  <text
                    x="210"
                    y="15"
                    textAnchor="middle"
                    fill="#9B896F"
                    fontSize="8"
                    letterSpacing="2"
                  >
                    PYTHON / LOGIC STRUCTURE
                  </text>

                  <text
                    x="210"
                    y="433"
                    textAnchor="middle"
                    fill="#9B896F"
                    fontSize="8"
                    letterSpacing="1.5"
                  >
                    FIG. 01 / CONCEPT ASSEMBLY
                  </text>
                </svg>

                {/* ASSEMBLY STATUS */}

                <div className="mt-1 flex justify-center">
                  <div
                    className={`flex items-center gap-2 rounded-full
                      border px-4 py-2 text-[9px] font-medium
                      uppercase tracking-[0.16em] transition-all
                      duration-500 ${
                        assembled
                          ? "border-[#171717] bg-[#171717] text-white"
                          : "border-[#C9B99F] text-[#95846E]"
                      }`}
                  >
                    <span
                      className={`h-[6px] w-[6px] rounded-full ${
                        assembled
                          ? "bg-[#80C99B]"
                          : "bg-[#F47B20]"
                      }`}
                    />

                    {assembled
                      ? "Assembly Complete"
                      : "Assembling the Logic"}
                  </div>
                </div>
              </div>

              {/* RIGHT CONTENT - DESKTOP */}

              <div className="hidden flex-col gap-10 lg:flex">
                {renderConcept(1)}
                {renderConcept(3)}
              </div>

              {/* MOBILE AND TABLET CONTENT */}

              <div className="grid grid-cols-1 gap-6
                sm:grid-cols-2 lg:hidden">
                {concepts.map((_, index) =>
                  renderConcept(index)
                )}
              </div>
            </div>

            {/* CANVAS BOTTOM TEXT */}

            <p className="mb-5 mt-4 text-center text-[10px]
              font-medium uppercase tracking-[0.2em]
              text-[#95846E]">
              Four Pieces. One Complete Program.
            </p>

            {/* CANVAS FOOTER */}

            <div className="flex items-center justify-between gap-4
              border-t border-[#D8CDBB] pt-4">

              <span className="text-[8px] uppercase
                tracking-[0.13em] text-[#95846E] sm:text-[10px]">
                FIG. 01 / The Python Logic Puzzle
              </span>

              <span className="text-right text-[8px] uppercase
                tracking-[0.13em] text-[#95846E] sm:text-[10px]">
                CCWS / Python Studio
              </span>
            </div>
          </div>
        </div>

        {/* SECTION FOOTER */}

        <div className="mt-6 flex items-center justify-between
          gap-4 border-t border-[#DED5C7] pt-4">

          <span className="text-[8px] font-medium uppercase
            tracking-[0.16em] text-[#888888] sm:text-[10px]">
            Learn · Connect · Solve · Create
          </span>

          <span className="text-right text-[8px] font-medium
            uppercase tracking-[0.16em] text-[#F47B20]
            sm:text-[10px]">
            Every Piece Matters
          </span>
        </div>
      </div>
    </section>
  );
}
