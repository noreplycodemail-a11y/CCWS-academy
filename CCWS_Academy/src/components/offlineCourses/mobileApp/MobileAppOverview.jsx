
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const concepts = [
  {
    number: "01",
    title: "Interface Development",
    subtitle: "Flutter Widgets & Layouts",
    description:
      "Create intuitive and responsive mobile interfaces.",
  },
  {
    number: "02",
    title: "Application Logic",
    subtitle: "Dart & State Management",
    description:
      "Build functional and interactive app experiences.",
  },
  {
    number: "03",
    title: "API & Data Integration",
    subtitle: "REST APIs & Dynamic Data",
    description:
      "Connect mobile applications with external services.",
  },
  {
    number: "04",
    title: "Testing & Deployment",
    subtitle: "Debugging & Application Builds",
    description:
      "Test and prepare applications for release.",
  },
];

// ==================== CONCEPT ====================

function Concept({ item, innerRef }) {
  return (
    <div
      ref={innerRef}
      data-bp-concept
      className="relative max-w-[260px]"
    >
      <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#141414] text-xs font-semibold text-white">
        {item.number}
      </span>

      <h3 className="text-base font-bold leading-snug text-[#141414] lg:text-xl">
        {item.title}
      </h3>

      <p className="mt-1.5 text-xs font-semibold text-[#D96516] lg:text-sm">
        {item.subtitle}
      </p>

      <p className="mt-2 text-xs leading-relaxed text-[#77716A] lg:text-sm">
        {item.description}
      </p>
    </div>
  );
}

// ==================== SMARTPHONE BLUEPRINT ====================

function SmartphoneBlueprint() {
  const id = useId();
  const hatchId = `${id}-hatch`;
  const gradientId = `${id}-gradient`;

  return (
    <svg
      viewBox="0 0 300 440"
      className="relative z-10 h-auto w-full overflow-visible"
      role="img"
      aria-label="Mobile application blueprint transforming into a finished application"
    >
      <defs>
        <pattern
          id={hatchId}
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 7L7 0"
            stroke="#D8B89C"
            strokeWidth="0.6"
          />
        </pattern>

        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      {/* Architectural reference lines */}

      <g data-bp-guides>
        <path
          d="M150 5V435M5 220H295"
          stroke="#B9A68F"
          strokeWidth="0.8"
          strokeDasharray="5 5"
        />

        <path
          d="M65 17H235M65 10V24M235 10V24"
          stroke="#A99781"
          fill="none"
        />

        <path
          d="M43 35V405M36 35H50M36 405H50"
          stroke="#A99781"
          fill="none"
        />

        <text
          x="150"
          y="11"
          textAnchor="middle"
          fontSize="7"
          fill="#978570"
          letterSpacing="1.5"
        >
          DISPLAY WIDTH
        </text>

        <text
          x="30"
          y="220"
          transform="rotate(-90 30 220)"
          textAnchor="middle"
          fontSize="7"
          fill="#978570"
          letterSpacing="1.5"
        >
          DEVICE HEIGHT
        </text>
      </g>

      {/* Final device shadow */}

      {/* Smartphone body */}

      <rect
        data-bp-body
        x="65"
        y="35"
        width="170"
        height="370"
        rx="26"
        fill="#141414"
      />

      {/* Outer technical outline */}

      <rect
        data-bp-draw
        x="65"
        y="35"
        width="170"
        height="370"
        rx="26"
        fill="none"
        stroke="#141414"
        strokeWidth="2.2"
      />

      {/* Screen background */}

      <rect
        x="73"
        y="43"
        width="154"
        height="354"
        rx="20"
        fill="#FFFCF7"
      />

      {/* Screen outline */}

      <rect
        data-bp-draw
        x="73"
        y="43"
        width="154"
        height="354"
        rx="20"
        fill="none"
        stroke="#A99781"
        strokeWidth="1"
        strokeDasharray="4 3"
      />

      {/* Speaker */}

      <rect
        data-bp-widget
        x="124"
        y="51"
        width="52"
        height="6"
        rx="3"
        fill="#141414"
      />

      {/* ==================== WIREFRAME ==================== */}

      <g data-bp-wireframe>
        <text
          data-bp-widget
          x="87"
          y="80"
          fontSize="9"
          letterSpacing="1"
          fill="#978570"
        >
          APP INTERFACE / 01
        </text>

        <g data-bp-widget>
          <rect
            data-bp-draw
            x="86"
            y="95"
            width="128"
            height="104"
            rx="7"
            fill={`url(#${hatchId})`}
            stroke="#F97316"
          />

          <path
            data-bp-draw
            d="M86 95L214 199M214 95L86 199"
            stroke="#F97316"
            strokeWidth="0.8"
            fill="none"
          />

          <rect
            x="107"
            y="139"
            width="86"
            height="18"
            rx="3"
            fill="#F5F1EC"
          />

          <text
            x="150"
            y="151"
            textAnchor="middle"
            fontSize="8"
            fill="#D96516"
          >
            UI COMPONENT
          </text>
        </g>

        {[0, 1].map((item) => (
          <g
            key={item}
            data-bp-widget
            transform={`translate(${86 + item * 66} 213)`}
          >
            <rect
              data-bp-draw
              width="62"
              height="66"
              rx="6"
              fill="#E9DDCE"
              stroke="#B8A38B"
            />

            <rect
              x="8"
              y="9"
              width="46"
              height="28"
              rx="3"
              fill="#D6C5B2"
            />

            <path
              data-bp-draw
              d="M9 47H52M9 55H38"
              stroke="#A99781"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        ))}

        <g data-bp-widget>
          <rect
            data-bp-draw
            x="86"
            y="293"
            width="128"
            height="11"
            rx="3"
            fill="none"
            stroke="#B8A38B"
          />

          <rect
            x="86"
            y="314"
            width="94"
            height="7"
            rx="3"
            fill="#D8C9B6"
          />

          <rect
            x="86"
            y="341"
            width="128"
            height="24"
            rx="12"
            fill="#F97316"
          />

          <text
            x="150"
            y="356"
            fontSize="8"
            textAnchor="middle"
            fill="white"
          >
            ACTION COMPONENT
          </text>
        </g>
      </g>

      {/* ==================== FINISHED APPLICATION ==================== */}

      <g data-bp-app>
        <rect
          x="79"
          y="66"
          width="142"
          height="324"
          rx="13"
          fill="#FFFCF7"
        />

        <text
          x="87"
          y="85"
          fontSize="8"
          letterSpacing="1.5"
          fill="#A08C76"
        >
          GOOD MORNING
        </text>

        <text
          x="87"
          y="106"
          fontSize="19"
          fontWeight="800"
          fill="#141414"
        >
          Discover.
        </text>

        <circle cx="205" cy="94" r="9" fill="#F97316" />

        <path
          d="M201 94L204 97L209 91"
          stroke="white"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Featured application card */}

        <rect
          x="86"
          y="119"
          width="128"
          height="98"
          rx="9"
          fill={`url(#${gradientId})`}
        />

        <circle
          cx="150"
          cy="159"
          r="25"
          fill="#141414"
        />

        <path
          d="M150 139L170 159L150 179L130 159Z"
          fill="#FB923C"
        />

        <circle
          cx="150"
          cy="159"
          r="7"
          fill="#FFDFC5"
        />

        <text
          x="96"
          y="199"
          fontSize="11"
          fontWeight="700"
          fill="white"
        >
          Create Something.
        </text>

        <text
          x="96"
          y="210"
          fontSize="7"
          fill="#FFEDD5"
        >
          Your ideas. Your experience.
        </text>

        <text
          x="86"
          y="235"
          fontSize="10"
          fontWeight="700"
          fill="#141414"
        >
          Explore Features
        </text>

        {[
          { title: "UI Kit", subtitle: "Components" },
          { title: "API Sync", subtitle: "Live Data" },
        ].map((item, index) => (
          <g
            key={item.title}
            transform={`translate(${86 + index * 66} 246)`}
          >
            <rect
              width="62"
              height="65"
              rx="7"
              fill="#EFE5D9"
            />

            <circle
              cx="16"
              cy="16"
              r="7"
              fill={index === 0 ? "#F97316" : "#141414"}
            />

            <text
              x="8"
              y="39"
              fontSize="10"
              fontWeight="700"
              fill="#141414"
            >
              {item.title}
            </text>

            <text
              x="8"
              y="51"
              fontSize="7"
              fill="#77716A"
            >
              {item.subtitle}
            </text>
          </g>
        ))}

        <rect
          x="86"
          y="325"
          width="128"
          height="26"
          rx="13"
          fill="#141414"
        />

        <text
          x="150"
          y="342"
          fontSize="9"
          fontWeight="600"
          textAnchor="middle"
          fill="white"
        >
          Get Started
        </text>

        {/* Bottom navigation */}

        <path d="M86 364H214" stroke="#E4D8CA" />

        {[101, 134, 167, 200].map((x, index) => (
          <circle
            key={x}
            cx={x}
            cy="377"
            r="4"
            fill={index === 0 ? "#F97316" : "none"}
            stroke={index === 0 ? "#F97316" : "#A99781"}
          />
        ))}
      </g>

      {/* Blueprint connection points */}

      <g data-bp-guides fill="#F97316">
        <circle cx="65" cy="125" r="3.5" />
        <circle cx="65" cy="295" r="3.5" />
        <circle cx="235" cy="145" r="3.5" />
        <circle cx="235" cy="315" r="3.5" />
      </g>
    </svg>
  );
}

// ==================== MAIN COMPONENT ====================

export default function MobileAppOverview() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const phoneWrapRef = useRef(null);
  const conceptRefs = useRef([]);
  const [connectorPaths, setConnectorPaths] = useState([]);

  const updateConnectors = useCallback(() => {
    const grid = gridRef.current;
    const phone = phoneWrapRef.current;
    if (!grid || !phone) return;

    const gRect = grid.getBoundingClientRect();
    const pRect = phone.getBoundingClientRect();
    if (!gRect.width || !pRect.width) return;

    const pLeft = pRect.left - gRect.left + pRect.width * 0.2;
    const pRight = pRect.right - gRect.left - pRect.width * 0.2;
    const pTopY = pRect.top - gRect.top + pRect.height * 0.3;
    const pBotY = pRect.top - gRect.top + pRect.height * 0.68;

    const next = [];
    // 0: top-left, 1: bottom-left, 2: top-right, 3: bottom-right
    const targets = [
      { side: "left", py: pTopY },
      { side: "left", py: pBotY },
      { side: "right", py: pTopY },
      { side: "right", py: pBotY },
    ];

    targets.forEach((t, idx) => {
      const el = conceptRefs.current[idx];
      if (!el) return;
      const cRect = el.getBoundingClientRect();
      const cy = cRect.top - gRect.top + 18;

      if (t.side === "left") {
        const sx = cRect.right - gRect.left + 10;
        const mx = sx + Math.max(18, (pLeft - sx) * 0.45);
        next.push({
          d: `M${sx} ${cy} H${mx} L${pLeft} ${t.py}`,
          sx,
          sy: cy,
        });
      } else {
        const sx = cRect.left - gRect.left - 10;
        const mx = sx - Math.max(18, (sx - pRight) * 0.45);
        next.push({
          d: `M${sx} ${cy} H${mx} L${pRight} ${t.py}`,
          sx,
          sy: cy,
        });
      }
    });

    setConnectorPaths(next);
  }, []);

  useEffect(() => {
    updateConnectors();
    const grid = gridRef.current;
    if (!grid || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      updateConnectors();
    });
    observer.observe(grid);
    window.addEventListener("resize", updateConnectors);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateConnectors);
    };
  }, [updateConnectors]);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    try {
      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const select = gsap.utils.selector(section);

          const header = select("[data-bp-header]");
          const canvas = select("[data-bp-canvas]");
          const guides = select("[data-bp-guides]");
          const drawing = select("[data-bp-draw]");
          const widgets = select("[data-bp-widget]");
          const concepts = select("[data-bp-concept]");
          const connectors = select("[data-bp-connector]");
          const wireframe = select("[data-bp-wireframe]");
          const app = select("[data-bp-app]");
          const body = select("[data-bp-body]");
          const finalDetails = select("[data-bp-final]");
          const footer = select("[data-bp-footer]");

          if (
            !canvas.length ||
            !drawing.length ||
            !app.length ||
            !wireframe.length
          ) {
            return;
          }

          const paths = [...drawing, ...connectors].filter(
            (element) =>
              typeof element.getTotalLength === "function"
          );

          // Prepare drawing paths.

          paths.forEach((path) => {
            const length = path.getTotalLength();

            if (length > 0) {
              gsap.set(path, {
                strokeDasharray: `${length} ${length}`,
                strokeDashoffset: length,
              });
            }
          });

          gsap.set(app, { autoAlpha: 0 });
          gsap.set(wireframe, { autoAlpha: 1 });

          gsap.set(body, {
            fill: "#F5F1EC",
          });

          gsap.set(
            [
              ...guides,
              ...widgets,
              ...concepts,
              ...finalDetails,
            ],
            { autoAlpha: 0 }
          );

          gsap.set(concepts, { y: 12 });

          const timeline = gsap.timeline({
            defaults: {
              ease: "power2.out",
            },
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          });

          // Phase 01: Editorial heading.

          timeline.from(header, {
            autoAlpha: 0,
            y: 18,
            duration: 0.65,
            stagger: 0.12,
          });

          // Phase 02: Blueprint sheet.

          timeline.from(
            canvas,
            {
              autoAlpha: 0,
              y: 20,
              duration: 0.65,
            },
            "-=0.25"
          );

          timeline.to(
            guides,
            {
              autoAlpha: 1,
              duration: 0.45,
            },
            "-=0.2"
          );

          // Phase 03: Smartphone outline.

          timeline.to(drawing.slice(0, 2), {
            strokeDashoffset: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power1.inOut",
          });

          // Phase 04: Internal wireframe.

          timeline.to(
            widgets,
            {
              autoAlpha: 1,
              duration: 0.45,
              stagger: 0.12,
            },
            "-=0.15"
          );

          timeline.to(
            drawing.slice(2),
            {
              strokeDashoffset: 0,
              duration: 0.65,
              stagger: 0.07,
              ease: "power1.inOut",
            },
            "<"
          );

          // Phase 05: Technical annotations.

          concepts.forEach((concept, index) => {
            const connector = connectors[index];

            if (connector) {
              timeline.to(connector, {
                strokeDashoffset: 0,
                duration: 0.4,
                ease: "power1.inOut",
              });
            }

            timeline.to(
              concept,
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.4,
              },
              "-=0.1"
            );
          });

          // Restore the intended dashed connector style.

          timeline.set(connectors, {
            strokeDasharray: "5 5",
            strokeDashoffset: 0,
          });

          // Phase 06: Blueprint to finished application.

          timeline.addLabel("transform", "+=0.25");

          timeline.to(
            wireframe,
            {
              autoAlpha: 0,
              duration: 0.55,
            },
            "transform"
          );

          timeline.to(
            body,
            {
              fill: "#141414",
              duration: 0.8,
            },
            "transform"
          );

          timeline.to(
            app,
            {
              autoAlpha: 1,
              duration: 0.8,
            },
            "transform+=0.15"
          );

          timeline.to(
            finalDetails,
            {
              autoAlpha: 1,
              duration: 0.5,
            },
            "transform"
          );

          timeline.from(
            footer,
            {
              autoAlpha: 0,
              y: 10,
              duration: 0.5,
            },
            "-=0.2"
          );

          return () => {
            timeline.scrollTrigger?.kill();
            timeline.kill();
          };
        },
        section
      );
    } catch (error) {
      // Restore the static design if animation setup fails.
      mm.revert();

      console.warn(
        "MobileAppOverview animation could not initialize:",
        error
      );
    }

    return () => mm.revert();
  }, []);

  const scrollToCurriculum = () => {
    const curriculum = document.getElementById(
      "mobile-app-curriculum"
    );

    if (curriculum) {
      curriculum.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-8 lg:py-9"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* ==================== EDITORIAL HEADER ==================== */}

        <div
          data-bp-header
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD6CE] pb-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D96516] sm:text-xs">
            The Science Behind Every App
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77716A] sm:text-xs">
            03 / Course Overview
          </span>
        </div>

        {/* ==================== MAIN HEADING ==================== */}

        <div
          data-bp-header
          className="mx-auto mb-5 mt-5 max-w-4xl text-center"
        >
          <h2 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.04em] text-[#141414] sm:text-[38px] lg:text-[44px]">
            Every Great App{" "}
            <span className="text-[#F97316]">
              Starts Here.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#77716A] lg:text-base">
            Understand the essential building blocks behind
            modern mobile applications.
          </p>
        </div>

        {/* ==================== BLUEPRINT CANVAS ==================== */}

        <div
          data-bp-canvas
          className="relative overflow-hidden rounded-xl border border-[#D8CCBD] bg-[#F5F1EC] px-5 pb-4 pt-4 sm:px-8 lg:px-10"
          style={{
            backgroundImage: `
              linear-gradient(
                to right,
                rgba(170,145,116,0.06) 1px,
                transparent 1px
              ),
              linear-gradient(
                to bottom,
                rgba(170,145,116,0.06) 1px,
                transparent 1px
              )
            `,
            backgroundSize: "28px 28px",
          }}
        >
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#9C8974] lg:text-[11px]">
              Technical Drawing / Mobile Application
            </span>

            <span className="text-[9px] uppercase tracking-widest text-[#9C8974]">
              Blueprint No. 001
            </span>
          </div>

          {/* ==================== MAIN BLUEPRINT GRID ==================== */}

          <div
            ref={gridRef}
            className="relative mx-auto mt-3 grid max-w-[1160px] grid-cols-1 items-center gap-6 md:grid-cols-[1fr_0.95fr_1fr] md:gap-4 lg:gap-8"
          >

            {/* LEFT ANNOTATIONS */}

            <div className="relative z-10 grid grid-cols-2 gap-5 md:grid-cols-1 md:gap-12 lg:gap-14">
              <Concept
                item={concepts[0]}
                innerRef={(el) => {
                  conceptRefs.current[0] = el;
                }}
              />
              <Concept
                item={concepts[1]}
                innerRef={(el) => {
                  conceptRefs.current[1] = el;
                }}
              />
            </div>

            {/* CENTER SMARTPHONE */}

            <div
              ref={phoneWrapRef}
              className="relative z-10 mx-auto w-full max-w-[270px] sm:max-w-[290px] lg:max-w-[315px]"
            >
              <SmartphoneBlueprint />
              <div
                data-bp-final
                aria-hidden="true"
                className="mx-auto -mt-3 h-4 w-48 rounded-full bg-[#141414]/15 blur-md"
              />
            </div>

            {/* RIGHT ANNOTATIONS */}

            <div className="relative z-10 grid grid-cols-2 gap-5 md:grid-cols-1 md:gap-12 lg:gap-14">
              <Concept
                item={concepts[2]}
                innerRef={(el) => {
                  conceptRefs.current[2] = el;
                }}
              />
              <Concept
                item={concepts[3]}
                innerRef={(el) => {
                  conceptRefs.current[3] = el;
                }}
              />
            </div>

            {/* DESKTOP CONNECTOR LINES */}

            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible md:block"
            >
              <g
                fill="none"
                stroke="#F97316"
                strokeWidth="1.4"
                strokeDasharray="5 5"
              >
                {connectorPaths.map((conn, idx) => (
                  <g key={idx}>
                    <path data-bp-connector d={conn.d} />
                    <circle
                      cx={conn.sx}
                      cy={conn.sy}
                      r="3.5"
                      fill="#F97316"
                      stroke="none"
                    />
                  </g>
                ))}
              </g>
            </svg>
          </div>

          {/* ==================== BLUEPRINT CAPTION ==================== */}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#D8CCBD] pt-3">
            <span className="text-[9px] uppercase tracking-[0.16em] text-[#9C8974] lg:text-[10px]">
              Fig. 01 / The Anatomy of a Mobile App
            </span>

            <span className="text-[9px] uppercase tracking-[0.16em] text-[#9C8974] lg:text-[10px]">
              CCWS / Dev Studio
            </span>
          </div>
        </div>

        {/* ==================== BOTTOM STRIP ==================== */}

        <div
          data-bp-footer
          className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#DDD6CE] pt-4 sm:flex-row sm:items-center sm:pr-14 lg:pr-16"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77716A]">
            Design · Develop · Connect · Deploy
          </span>

          <button
            type="button"
            onClick={scrollToCurriculum}
            className="group inline-flex items-center gap-3 rounded-full bg-[#141414] px-6 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#F97316] hover:text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
          >
            Explore the Curriculum

            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
