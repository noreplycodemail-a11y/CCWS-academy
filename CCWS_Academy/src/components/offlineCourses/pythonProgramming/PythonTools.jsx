import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function VSCodeLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <path
        d="M34 6L16 22.5L9 17L5 19.5V28.5L9 31L16 25.5L34 42L43 37.5V10.5L34 6Z"
        fill="#007ACC"
      />
      <path d="M34 6L16 22.5L34 32V6Z" fill="#1F9CF0" opacity="0.85" />
      <path d="M34 42V16L16 25.5L34 42Z" fill="#0065A9" opacity="0.85" />
    </svg>
  );
}

function PyCharmLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <rect x="6" y="6" width="36" height="36" rx="6" fill="#141414" />
      <path d="M6 12C6 8.7 8.7 6 12 6H30L18 24L6 18V12Z" fill="#21D789" />
      <path d="M24 6H36C39.3 6 42 8.7 42 12V26L26 22L24 6Z" fill="#FCF84A" />
      <rect x="11" y="11" width="26" height="26" rx="3" fill="#141414" />
      <text
        x="15"
        y="27"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        PC
      </text>
      <rect x="15" y="31" width="10" height="2" fill="#FFFFFF" />
    </svg>
  );
}

function GitLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <rect
        x="10"
        y="10"
        width="28"
        height="28"
        rx="4"
        transform="rotate(45 24 24)"
        fill="#F05032"
      />
      <circle cx="24" cy="17" r="2.8" fill="#FFFFFF" />
      <circle cx="24" cy="31" r="2.8" fill="#FFFFFF" />
      <circle cx="31" cy="24" r="2.8" fill="#FFFFFF" />
      <path
        d="M24 17V31M24 17L31 24"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function JupyterLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <ellipse
        cx="24"
        cy="24"
        rx="17"
        ry="7"
        transform="rotate(-15 24 24)"
        fill="none"
        stroke="#F37626"
        strokeWidth="3"
      />
      <ellipse
        cx="24"
        cy="24"
        rx="17"
        ry="7"
        transform="rotate(15 24 24)"
        fill="none"
        stroke="#F37626"
        strokeWidth="2.2"
        opacity="0.7"
      />
      <circle cx="36" cy="11" r="3.2" fill="#767677" />
      <circle cx="12" cy="36" r="2.8" fill="#9E9E9E" />
      <circle cx="15" cy="12" r="2" fill="#616161" />
    </svg>
  );
}

function PipLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <polygon points="24,6 40,14 24,22 8,14" fill="#FFD43B" />
      <polygon points="8,14 24,22 24,41 8,33" fill="#3776AB" />
      <polygon points="40,14 24,22 24,41 40,33" fill="#234E70" />
    </svg>
  );
}

const ORBIT_TOOLS = [
  {
    id: "vscode",
    name: "VS Code",
    Logo: VSCodeLogo,
    x: 210,
    y: 120,
    leftPct: "21%",
    topPct: "24%",
  },
  {
    id: "pycharm",
    name: "PyCharm",
    Logo: PyCharmLogo,
    x: 790,
    y: 120,
    leftPct: "79%",
    topPct: "24%",
  },
  {
    id: "git",
    name: "Git",
    Logo: GitLogo,
    x: 185,
    y: 330,
    leftPct: "18.5%",
    topPct: "66%",
  },
  {
    id: "jupyter",
    name: "Jupyter Notebook",
    Logo: JupyterLogo,
    x: 815,
    y: 330,
    leftPct: "81.5%",
    topPct: "66%",
  },
  {
    id: "pip",
    name: "Pip",
    Logo: PipLogo,
    x: 500,
    y: 410,
    leftPct: "50%",
    topPct: "82%",
  },
];

export default function PythonTools() {
  const sectionRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const pedestal = root.querySelector(".orbit-pedestal");
      const core = root.querySelector(".orbit-core");
      const rings = root.querySelectorAll(".orbit-ring");
      const nodes = root.querySelectorAll(".orbit-node");
      const connectors = root.querySelectorAll(".orbit-connector");
      const names = root.querySelectorAll(".orbit-name");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (pedestal) {
        tl.from(pedestal, { y: 20, opacity: 0, scale: 0.9, duration: 0.65 }, 0);
      }
      if (core) {
        tl.from(core, { y: 28, opacity: 0, duration: 0.85 }, 0.35);
      }
      if (rings.length) {
        tl.from(
          rings,
          { opacity: 0, scale: 0.9, stagger: 0.25, duration: 0.7 },
          0.95
        );
      }
      if (nodes.length) {
        tl.from(
          nodes,
          {
            scale: 0.82,
            y: 16,
            opacity: 0,
            stagger: 0.2,
            duration: 0.6,
            clearProps: "transform,opacity",
          },
          1.75
        );
      }
      if (connectors.length) {
        tl.from(
          connectors,
          { strokeDasharray: 400, strokeDashoffset: 400, stagger: 0.14, duration: 0.6 },
          2.65
        );
      }
      if (names.length) {
        tl.from(
          names,
          { y: 6, opacity: 0, stagger: 0.1, duration: 0.4 },
          3.35
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-9 text-[#171717] lg:py-11"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">CONNECTED BY TECHNOLOGY</span>
          <span className="text-[#777777]">05 / TOOLS &amp; TECHNOLOGIES</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#E4DFD5]" />

        {/* Centered Heading */}
        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
            One Language.{" "}
            <span className="text-[#F47B20]">A Complete Ecosystem.</span>
          </h2>
        </div>

        {/* Desktop & Tablet Shared SVG Coordinate Orbital Composition */}
        <div className="relative mx-auto mt-4 hidden h-[470px] w-full max-w-[1000px] md:block">
          {/* Subtle Ivory Radial Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, #F3F0E8 0%, rgba(243,240,232,0) 72%)",
            }}
          />

          {/* Shared SVG: Orbital Rings, Connection Lines & Diamond 3D Pedestal */}
          <svg
            viewBox="0 0 1000 500"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Three Elliptical Orbital Paths */}
            <ellipse
              cx="500"
              cy="245"
              rx="380"
              ry="155"
              stroke="#D5C8B5"
              strokeWidth="1.4"
              strokeDasharray="6 6"
              className="orbit-ring"
            />
            <ellipse
              cx="500"
              cy="245"
              rx="290"
              ry="118"
              stroke="#D5C8B5"
              strokeWidth="1.4"
              className="orbit-ring"
            />
            <ellipse
              cx="500"
              cy="245"
              rx="200"
              ry="82"
              stroke="#D5C8B5"
              strokeWidth="1.3"
              strokeDasharray="5 5"
              className="orbit-ring"
            />

            {/* Dashed Connection Lines to Central Core */}
            {ORBIT_TOOLS.map((tool) => {
              const isHovered = hoveredId === tool.id;
              return (
                <line
                  key={tool.id}
                  x1="500"
                  y1="220"
                  x2={tool.x}
                  y2={tool.y}
                  stroke={isHovered ? "#F47B20" : "#D5C8B5"}
                  strokeWidth={isHovered ? "2" : "1.3"}
                  strokeDasharray="5 5"
                  className="orbit-connector transition-colors duration-300"
                />
              );
            })}

            {/* Champagne Beige Diamond-Shaped 3D Pedestal */}
            <g className="orbit-pedestal">
              {/* Top surface */}
              <polygon
                points="500,248 565,274 500,300 435,274"
                fill="#E5D7C1"
              />
              {/* Left surface */}
              <polygon
                points="435,274 500,300 500,324 435,298"
                fill="#D6C3A6"
              />
              {/* Right surface */}
              <polygon
                points="565,274 500,300 500,324 565,298"
                fill="#B8A283"
              />
            </g>
          </svg>

          {/* Central Python Logo */}
          <div className="orbit-core pointer-events-none absolute left-1/2 top-[34%] z-20 -translate-x-1/2 -translate-y-1/2">
            <svg
              viewBox="0 0 128 128"
              className="h-28 w-28 drop-shadow-[0_14px_20px_rgba(23,23,23,0.16)] lg:h-32 lg:w-32"
              role="img"
              aria-label="Python Core Logo"
            >
              <path
                d="M63.4 7c-28.9 0-27.1 12.5-27.1 12.5l.1 13h27.5v3.9H25.5S7 34.3 7 63.6s16.1 28.2 16.1 28.2h9.6V78.2s-.5-16.1 15.9-16.1h27.3s15.4.2 15.4-14.9V22.1S93.7 7 63.4 7zm-15.2 8.7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"
                fill="#3776AB"
              />
              <path
                d="M64.6 121c28.9 0 27.1-12.5 27.1-12.5l-.1-13H64.1v-3.9h38.4s18.5 2.1 18.5-27.2-16.1-28.2-16.1-28.2h-9.6v13.6s.5 16.1-15.9 16.1H52.1s-15.4-.2-15.4 14.9v25.1S34.3 121 64.6 121zm15.2-8.7a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"
                fill="#FFD43B"
              />
            </svg>
          </div>

          <p className="orbit-pedestal pointer-events-none absolute left-1/2 top-[67%] -translate-x-1/2 text-[10px] font-bold tracking-[0.2em] text-[#777777] uppercase">
            PYTHON ECOSYSTEM
          </p>

          {/* Five Surrounding Technology Platforms */}
          {ORBIT_TOOLS.map((tool) => {
            const { Logo } = tool;
            const isHovered = hoveredId === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onMouseEnter={() => setHoveredId(tool.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(tool.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() =>
                  setHoveredId(isHovered ? null : tool.id)
                }
                style={{ left: tool.leftPct, top: tool.topPct }}
                className="orbit-node group absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B20]"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-xl border-b-[3px] border bg-white shadow-[0_10px_22px_rgba(23,23,23,0.1)] transition-all duration-300 ${
                    isHovered
                      ? "-translate-y-1.5 border-[#F47B20]"
                      : "border-[#E4DFD5] border-b-[#D5C8B5]"
                  }`}
                >
                  <Logo />
                </div>
                <span
                  className={`orbit-name mt-2 text-xs font-bold transition-colors duration-300 ${
                    isHovered ? "text-[#F47B20]" : "text-[#171717]"
                  }`}
                >
                  {tool.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Compact Orbital Layout */}
        <div className="mt-6 flex flex-col items-center gap-5 md:hidden">
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 128 128"
              className="h-24 w-24"
              role="img"
              aria-label="Python Core Logo"
            >
              <path
                d="M63.4 7c-28.9 0-27.1 12.5-27.1 12.5l.1 13h27.5v3.9H25.5S7 34.3 7 63.6s16.1 28.2 16.1 28.2h9.6V78.2s-.5-16.1 15.9-16.1h27.3s15.4.2 15.4-14.9V22.1S93.7 7 63.4 7zm-15.2 8.7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"
                fill="#3776AB"
              />
              <path
                d="M64.6 121c28.9 0 27.1-12.5 27.1-12.5l-.1-13H64.1v-3.9h38.4s18.5 2.1 18.5-27.2-16.1-28.2-16.1-28.2h-9.6v13.6s.5 16.1-15.9 16.1H52.1s-15.4-.2-15.4 14.9v25.1S34.3 121 64.6 121zm15.2-8.7a5 5 0 1 1 0-10 5 5 0 0 1 0 10z"
                fill="#FFD43B"
              />
            </svg>
            <span className="mt-1 text-[10px] font-bold tracking-[0.18em] text-[#777777] uppercase">
              PYTHON ECOSYSTEM
            </span>
          </div>

          <div className="grid w-full grid-cols-2 gap-3">
            {ORBIT_TOOLS.map((tool) => {
              const { Logo } = tool;
              const isHovered = hoveredId === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setHoveredId(isHovered ? null : tool.id)}
                  className={`flex flex-col items-center rounded-xl border bg-white p-3 text-center shadow-sm transition-colors ${
                    isHovered ? "border-[#F47B20]" : "border-[#E4DFD5]"
                  }`}
                >
                  <Logo />
                  <span
                    className={`mt-2 text-xs font-bold ${
                      isHovered ? "text-[#F47B20]" : "text-[#171717]"
                    }`}
                  >
                    {tool.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Technical Labels */}
        <div className="mt-4">
          <div className="h-px w-full bg-[#E4DFD5]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#777777]">FIG. 02 / TECHNOLOGY ORBIT</p>
            <p className="text-[#F47B20]">
              CONNECTED. POWERFUL. PRACTICAL.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
