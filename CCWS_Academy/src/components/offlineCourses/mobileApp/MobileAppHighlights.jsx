import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LEFT_CORES = [
  {
    id: "core-01",
    label: "01 / LEARNING CORE",
    heading: "6 Months",
    description: "Structured Learning",
    pinSide: "right",
  },
  {
    id: "core-02",
    label: "02 / LEARNING CORE",
    heading: "Practical Learning",
    description: "Application Development",
    pinSide: "right",
  },
];

const RIGHT_CORES = [
  {
    id: "core-03",
    label: "03 / LEARNING CORE",
    heading: "Cross-platform",
    description: "Mobile Development",
    pinSide: "left",
  },
  {
    id: "core-04",
    label: "04 / LEARNING CORE",
    heading: "Build Apps",
    description: "Hands-on Experience",
    pinSide: "left",
  },
];

function HighlightPanel({
  core,
  onHoverChange,
  isHighlighted,
  pinPosition = "side",
}) {
  const isRightPin = core.pinSide === "right";

  return (
    <div className={`chip-panel-${core.id} relative`}>
      <div
        onMouseEnter={() => onHoverChange(core.id)}
        onMouseLeave={() => onHoverChange(null)}
        className={`group relative flex min-h-[76px] items-center rounded-[7px] border bg-[#202020] px-4 py-3 transition-all duration-300 ease-out hover:-translate-y-1 ${
          isHighlighted
            ? "border-[#F97316]"
            : "border-[#4A4A4A] hover:border-[#F97316]"
        }`}
      >
        {/* Small orange vertical accent line */}
        <span
          aria-hidden="true"
          className="mr-3.5 h-10 w-[3px] shrink-0 rounded-full bg-[#F97316]"
        />

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold tracking-[0.16em] text-[#F97316] uppercase">
            {core.label}
          </p>
          <h3 className="mt-0.5 text-base font-bold tracking-tight text-white sm:text-lg">
            {core.heading}
          </h3>
          <p className="text-xs text-[#AAAAAA]">{core.description}</p>
        </div>

        {/* Circular circuit connection point */}
        {pinPosition === "side" && (
          <span
            aria-hidden="true"
            className={`chip-node-${core.id} hidden h-2.5 w-2.5 rounded-full border-2 border-[#F97316] transition-all duration-300 md:block ${
              isRightPin ? "-mr-5.5" : "-order-1 -ml-5.5 mr-3"
            } ${
              isHighlighted
                ? "scale-125 bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.7)]"
                : "bg-[#141414] group-hover:scale-125 group-hover:bg-[#F97316]"
            }`}
          />
        )}
      </div>
    </div>
  );
}

function ProcessorChip() {
  const pins = Array.from({ length: 7 });

  return (
    <div className="chip-processor-wrap relative flex items-center justify-center">
      {/* Subtle ground shadow */}
      <div
        aria-hidden="true"
        className="chip-shadow pointer-events-none absolute -bottom-3 h-5 w-40 rounded-full bg-black/70 blur-md"
      />

      {/* Hover wrapper */}
      <div className="group relative transition-transform duration-300 ease-out hover:-translate-y-0.5">
        {/* Bottom 3D depth layer */}
        <div
          aria-hidden="true"
          className="chip-base-layer absolute inset-0 translate-y-2 rounded-[14px] bg-[#0B0B0B] shadow-xl"
        />

        {/* Golden connector pins on all 4 sides */}
        {/* Top pins */}
        <div
          aria-hidden="true"
          className="chip-pins-top absolute -top-2.5 left-5 right-5 flex justify-between"
        >
          {pins.map((_, i) => (
            <span
              key={`t-${i}`}
              className="h-2.5 w-1.5 rounded-t-[1px] bg-[#B48A60]"
            />
          ))}
        </div>
        {/* Bottom pins */}
        <div
          aria-hidden="true"
          className="chip-pins-bottom absolute -bottom-2.5 left-5 right-5 flex justify-between"
        >
          {pins.map((_, i) => (
            <span
              key={`b-${i}`}
              className="h-2.5 w-1.5 rounded-b-[1px] bg-[#B48A60]"
            />
          ))}
        </div>
        {/* Left pins */}
        <div
          aria-hidden="true"
          className="chip-pins-left absolute -left-2.5 top-5 bottom-5 flex flex-col justify-between"
        >
          {pins.map((_, i) => (
            <span
              key={`l-${i}`}
              className="h-1.5 w-2.5 rounded-l-[1px] bg-[#B48A60]"
            />
          ))}
        </div>
        {/* Right pins */}
        <div
          aria-hidden="true"
          className="chip-pins-right absolute -right-2.5 top-5 bottom-5 flex flex-col justify-between"
        >
          {pins.map((_, i) => (
            <span
              key={`r-${i}`}
              className="h-1.5 w-2.5 rounded-r-[1px] bg-[#B48A60]"
            />
          ))}
        </div>

        {/* Main metallic processor body */}
        <div
          className="chip-body relative flex h-[180px] w-[180px] items-center justify-center rounded-[12px] border border-[#555555] p-3.5 transition-colors duration-300 group-hover:border-[#B48A60]/70 sm:h-[192px] sm:w-[192px]"
          style={{
            background:
              "linear-gradient(145deg, #3D3D3D 0%, #2C2C2C 55%, #222222 100%)",
          }}
        >
          {/* Small metallic corner details */}
          <span
            aria-hidden="true"
            className="absolute left-2 top-2 h-1.5 w-1.5 rounded-full bg-[#B48A60]/80"
          />
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#B48A60]/80"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-2 h-1.5 w-1.5 rounded-full bg-[#B48A60]/80"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-[#B48A60]/80"
          />

          {/* Recessed matte-black inner surface */}
          <div className="chip-inner-surface relative flex h-full w-full flex-col items-center justify-center rounded-[8px] border border-[#F97316]/60 bg-[#141414] px-2 text-center shadow-inner transition-colors duration-300 group-hover:border-[#F97316]">
            {/* Custom orange smartphone outline with code symbol */}
            <svg
              viewBox="0 0 48 56"
              className="chip-phone-icon h-10 w-10"
              fill="none"
              aria-hidden="true"
            >
              <rect
                className="chip-icon-stroke"
                x="11"
                y="4"
                width="26"
                height="48"
                rx="5"
                stroke="#F97316"
                strokeWidth="2.2"
              />
              <line
                x1="20"
                y1="9"
                x2="28"
                y2="9"
                stroke="#666666"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                className="chip-icon-stroke"
                d="M19 24L15.5 28L19 32"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="chip-icon-stroke"
                d="M29 24L32.5 28L29 32"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                className="chip-icon-stroke"
                x1="25.5"
                y1="22.5"
                x2="22.5"
                y2="33.5"
                stroke="#F97316"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <p className="chip-title mt-1.5 text-[11px] font-extrabold tracking-[0.14em] text-white uppercase">
              MOBILE DEV
            </p>
            <p className="chip-subtitle mt-0.5 text-[8.5px] font-bold tracking-[0.16em] text-[#F97316] uppercase">
              CCWS ACADEMY
            </p>
            <p className="chip-subtitle mt-0.5 text-[7.5px] font-medium tracking-[0.14em] text-[#AAAAAA] uppercase">
              DEVELOPMENT CORE
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MobileAppHighlights() {
  const sectionRef = useRef(null);
  const [hoveredCore, setHoveredCore] = useState(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const editorial = root.querySelector(".highlights-editorial");
      const divider = root.querySelector(".highlights-divider");
      const heading = root.querySelector(".highlights-heading");
      const desc = root.querySelector(".highlights-desc");
      const bgPattern = root.querySelector(".motherboard-bg");

      const baseLayer = root.querySelector(".chip-base-layer");
      const chipBody = root.querySelector(".chip-body");
      const innerSurface = root.querySelector(".chip-inner-surface");
      const chipShadow = root.querySelector(".chip-shadow");
      const pinsTop = root.querySelector(".chip-pins-top");
      const pinsBottom = root.querySelector(".chip-pins-bottom");
      const pinsLeft = root.querySelector(".chip-pins-left");
      const pinsRight = root.querySelector(".chip-pins-right");

      const iconStrokes = root.querySelectorAll(".chip-icon-stroke");
      const chipTitle = root.querySelector(".chip-title");
      const chipSubtitles = root.querySelectorAll(".chip-subtitle");

      const bottomStrip = root.querySelector(".highlights-bottom-strip");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      // Phase 01 — Header Reveal (0 - 0.7s)
      if (editorial) {
        tl.from(editorial, { y: 10, opacity: 0, duration: 0.4 }, 0);
      }
      if (divider) {
        tl.from(
          divider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.45 },
          0.1
        );
      }
      if (heading) {
        tl.from(heading, { y: 18, opacity: 0, duration: 0.5 }, 0.15);
      }
      if (desc) {
        tl.from(desc, { y: 10, opacity: 0, duration: 0.4 }, 0.3);
      }
      if (bgPattern) {
        tl.from(bgPattern, { opacity: 0, duration: 0.6 }, 0.25);
      }

      // Phase 02 — Processor Assembly (0.6 - 1.5s)
      if (baseLayer) {
        tl.from(baseLayer, { opacity: 0, scale: 0.9, duration: 0.45 }, 0.6);
      }
      if (chipShadow) {
        tl.from(chipShadow, { opacity: 0, scale: 0.85, duration: 0.45 }, 0.65);
      }
      if (chipBody) {
        tl.from(
          chipBody,
          { y: -16, opacity: 0, scale: 0.94, duration: 0.55, ease: "power3.out" },
          0.7
        );
      }
      if (innerSurface) {
        tl.from(innerSurface, { opacity: 0, scale: 0.92, duration: 0.4 }, 0.95);
      }
      if (pinsTop) tl.from(pinsTop, { y: 6, opacity: 0, duration: 0.35 }, 1.1);
      if (pinsBottom) tl.from(pinsBottom, { y: -6, opacity: 0, duration: 0.35 }, 1.1);
      if (pinsLeft) tl.from(pinsLeft, { x: 6, opacity: 0, duration: 0.35 }, 1.15);
      if (pinsRight) tl.from(pinsRight, { x: -6, opacity: 0, duration: 0.35 }, 1.15);

      // Phase 03 — Processor Activation (1.4 - 2.0s)
      if (iconStrokes.length) {
        tl.from(
          iconStrokes,
          {
            strokeDasharray: 140,
            strokeDashoffset: 140,
            duration: 0.5,
            stagger: 0.06,
          },
          1.4
        );
      }
      if (chipTitle) {
        tl.from(chipTitle, { y: 6, opacity: 0, duration: 0.3 }, 1.65);
      }
      if (chipSubtitles.length) {
        tl.from(chipSubtitles, { y: 5, opacity: 0, stagger: 0.08, duration: 0.3 }, 1.75);
      }

      // Phase 04 — Sequential Circuit Connections (2.0 - 4.2s)
      const sequenceIds = ["core-01", "core-02", "core-03", "core-04"];
      sequenceIds.forEach((id, idx) => {
        const startAt = 2.0 + idx * 0.5;
        const trace = root.querySelector(`.circuit-trace-${id}`);
        const node = root.querySelector(`.chip-node-${id}`);
        const panel = root.querySelector(`.chip-panel-${id}`);

        if (trace) {
          tl.from(
            trace,
            {
              strokeDasharray: 400,
              strokeDashoffset: 400,
              duration: 0.55,
              ease: "power3.inOut",
            },
            startAt
          );
        }
        if (node) {
          tl.from(node, { scale: 0, opacity: 0, duration: 0.25 }, startAt + 0.35);
        }
        if (panel) {
          tl.from(
            panel,
            { y: 12, opacity: 0, duration: 0.45, ease: "power2.out" },
            startAt + 0.3
          );
        }
      });

      // Phase 05 — Final Composition (4.2 - 4.6s)
      if (bottomStrip) {
        tl.from(bottomStrip, { y: 8, opacity: 0, duration: 0.4 }, 4.2);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getTraceClass = (id) =>
    hoveredCore === id
      ? "stroke-[#F97316] opacity-100"
      : "stroke-[#F97316]/65 opacity-80";

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141414] py-7 text-white sm:py-8"
    >
      {/* Subtle motherboard background pattern */}
      <div
        aria-hidden="true"
        className="motherboard-bg pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto w-[92%] max-w-[1440px]">
        {/* Section Editorial Header */}
        <div className="highlights-editorial flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F97316]">ENGINEERED FOR YOUR FUTURE</span>
          <span className="text-[#AAAAAA]">02 / COURSE HIGHLIGHTS</span>
        </div>
        <div className="highlights-divider mt-3 h-px w-full bg-[#292929]" />

        {/* Centered Main Heading */}
        <div className="mt-5 text-center">
          <h2 className="highlights-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Small Devices.{" "}
            <span className="text-[#F97316]">Powerful Possibilities.</span>
          </h2>
          <p className="highlights-desc mx-auto mt-2 max-w-xl text-sm text-[#AAAAAA]">
            Everything you need to begin building modern mobile applications.
          </p>
        </div>

        {/* Desktop & Tablet 3-Column Motherboard Layout */}
        <div className="relative mt-6 hidden md:block">
          {/* Responsive SVG Circuit Overlay */}
          <svg
            viewBox="0 0 1200 240"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Secondary subtle motherboard traces */}
            <path
              d="M490 60 H430 L405 35 H340"
              stroke="#292929"
              strokeWidth="1.5"
            />
            <path
              d="M710 180 H770 L795 205 H860"
              stroke="#292929"
              strokeWidth="1.5"
            />

            {/* Core 01 (Top Left) */}
            <path
              d="M505 92 H445 L410 56 H350"
              strokeWidth="2"
              className={`circuit-trace-core-01 transition-colors duration-300 ${getTraceClass(
                "core-01"
              )}`}
            />
            {/* Core 02 (Bottom Left) */}
            <path
              d="M505 148 H445 L410 184 H350"
              strokeWidth="2"
              className={`circuit-trace-core-02 transition-colors duration-300 ${getTraceClass(
                "core-02"
              )}`}
            />
            {/* Core 03 (Top Right) */}
            <path
              d="M695 92 H755 L790 56 H850"
              strokeWidth="2"
              className={`circuit-trace-core-03 transition-colors duration-300 ${getTraceClass(
                "core-03"
              )}`}
            />
            {/* Core 04 (Bottom Right) */}
            <path
              d="M695 148 H755 L790 184 H850"
              strokeWidth="2"
              className={`circuit-trace-core-04 transition-colors duration-300 ${getTraceClass(
                "core-04"
              )}`}
            />
          </svg>

          <div className="relative z-10 grid grid-cols-[1fr_auto_1fr] items-center gap-6 lg:gap-12">
            {/* Left Column */}
            <div className="flex flex-col gap-5">
              {LEFT_CORES.map((core) => (
                <HighlightPanel
                  key={core.id}
                  core={core}
                  onHoverChange={setHoveredCore}
                  isHighlighted={hoveredCore === core.id}
                />
              ))}
            </div>

            {/* Center Column: 3D Mobile Processor */}
            <div className="flex items-center justify-center py-2">
              <ProcessorChip />
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-5">
              {RIGHT_CORES.map((core) => (
                <HighlightPanel
                  key={core.id}
                  core={core}
                  onHoverChange={setHoveredCore}
                  isHighlighted={hoveredCore === core.id}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Motherboard Composition */}
        <div className="relative mt-6 flex flex-col items-center gap-3 md:hidden">
          <div className="grid w-full grid-cols-1 gap-3">
            {LEFT_CORES.map((core) => (
              <HighlightPanel
                key={core.id}
                core={core}
                onHoverChange={setHoveredCore}
                isHighlighted={hoveredCore === core.id}
                pinPosition="none"
              />
            ))}
          </div>

          <div className="h-5 w-0.5 bg-[#F97316]/70" aria-hidden="true" />
          <ProcessorChip />
          <div className="h-5 w-0.5 bg-[#F97316]/70" aria-hidden="true" />

          <div className="grid w-full grid-cols-1 gap-3">
            {RIGHT_CORES.map((core) => (
              <HighlightPanel
                key={core.id}
                core={core}
                onHoverChange={setHoveredCore}
                isHighlighted={hoveredCore === core.id}
                pinPosition="none"
              />
            ))}
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="highlights-bottom-strip mt-6">
          <div className="h-px w-full bg-[#292929]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#AAAAAA]">LEARN &middot; CONNECT &middot; DEVELOP</p>
            <p className="text-[#F97316]">BUILT FOR THE MOBILE WORLD</p>
          </div>
        </div>
      </div>
    </section>
  );
}
