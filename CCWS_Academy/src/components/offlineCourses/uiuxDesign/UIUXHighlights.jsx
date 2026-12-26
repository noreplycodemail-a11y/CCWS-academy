import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    id: "duration",
    heading: (
      <>
        <span className="text-white">45</span>{" "}
        <span className="text-[#F97316]">Days</span>
      </>
    ),
    supporting: "Focused Learning",
    description: "A structured creative journey.",
  },
  {
    id: "fundamentals",
    heading: (
      <>
        <span className="text-white">UI</span>{" "}
        <span className="text-[#F97316]">/</span>{" "}
        <span className="text-white">UX</span>
      </>
    ),
    supporting: "Design Fundamentals",
    description: "Think, research and create.",
  },
  {
    id: "tools",
    heading: <span className="text-[#F97316]">Figma</span>,
    supporting: "Creative Design Tools",
    description: "Work with modern design tools.",
  },
  {
    id: "practical",
    heading: (
      <>
        <span className="text-white">Live</span>{" "}
        <span className="text-[#F97316]">Design</span>
      </>
    ),
    supporting: "Hands-on Practice",
    description: "Turn concepts into designs.",
  },
];

function HighlightIllustration({ id }) {
  if (id === "duration") {
    return (
      <svg
        viewBox="0 0 88 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[72px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1"
        aria-hidden="true"
      >
        {/* Subtle grey outer tick marks */}
        <circle
          cx="44"
          cy="38"
          r="31"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="2 6"
        />
        {/* Thin circular outline */}
        <circle
          data-clock-outline
          cx="44"
          cy="38"
          r="26"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.25"
          strokeDasharray="163.36"
          strokeDashoffset="0"
        />
        {/* Orange circular progress indicator */}
        <circle
          data-clock-progress
          cx="44"
          cy="38"
          r="26"
          stroke="#F97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="163.36"
          strokeDashoffset="40"
          transform="rotate(-90 44 38)"
          className="transition-all duration-300 group-hover:stroke-[#FB923C]"
        />
        {/* Hour hand */}
        <line
          data-clock-hour
          x1="44"
          y1="38"
          x2="44"
          y2="24"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        {/* Minute hand */}
        <line
          data-clock-minute
          x1="44"
          y1="38"
          x2="56"
          y2="38"
          stroke="#B5B5B5"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Small orange center point */}
        <circle
          data-clock-center
          cx="44"
          cy="38"
          r="2.75"
          fill="#F97316"
          className="transition-colors duration-300 group-hover:fill-[#FB923C]"
        />
      </svg>
    );
  }

  if (id === "fundamentals") {
    return (
      <svg
        viewBox="0 0 96 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[72px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1"
        aria-hidden="true"
      >
        {/* Dashed control lines */}
        <line
          data-bezier-control
          x1="16"
          y1="56"
          x2="32"
          y2="18"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          data-bezier-control
          x1="80"
          y1="20"
          x2="62"
          y2="58"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Orange Bézier curve */}
        <path
          data-bezier-curve
          d="M16 56 C32 18, 62 58, 80 20"
          stroke="#F97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="96"
          strokeDashoffset="0"
          className="transition-all duration-300 group-hover:stroke-[#FB923C]"
        />

        {/* Small square selection handles */}
        <rect
          data-bezier-handle
          x="29.5"
          y="15.5"
          width="5"
          height="5"
          fill="#141414"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.2"
        />
        <rect
          data-bezier-handle
          x="59.5"
          y="55.5"
          width="5"
          height="5"
          fill="#141414"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.2"
        />

        {/* Vector anchor points */}
        <circle
          data-bezier-anchor
          cx="16"
          cy="56"
          r="3.25"
          fill="#141414"
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <circle
          data-bezier-anchor
          cx="80"
          cy="20"
          r="3.25"
          fill="#141414"
          stroke="#F97316"
          strokeWidth="1.5"
        />

        {/* Pen-tool nib */}
        <g data-bezier-nib transform="translate(45, 22)">
          <path
            d="M8 0 L15 11 L10 15 L6 15 L1 11 Z"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <line
            x1="8"
            y1="0"
            x2="8"
            y2="8"
            stroke="#F97316"
            strokeWidth="1.25"
          />
          <circle cx="8" cy="9.5" r="1.3" fill="#F97316" />
        </g>
      </svg>
    );
  }

  if (id === "tools") {
    return (
      <svg
        viewBox="0 0 96 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[72px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1"
        aria-hidden="true"
      >
        {/* Minimal application window */}
        <rect
          data-figma-window
          x="8"
          y="10"
          width="80"
          height="56"
          rx="4"
          fill="#191919"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        {/* Top bar */}
        <line
          data-figma-outline
          x1="8"
          y1="20"
          x2="88"
          y2="20"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <circle cx="14" cy="15" r="1.3" fill="rgba(255,255,255,0.35)" />
        <circle cx="19" cy="15" r="1.3" fill="rgba(255,255,255,0.22)" />
        <circle cx="24" cy="15" r="1.3" fill="rgba(255,255,255,0.15)" />

        {/* Small left toolbar */}
        <rect
          data-figma-component
          x="13"
          y="25"
          width="8"
          height="35"
          rx="2"
          fill="#222222"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <rect x="15.5" y="28.5" width="3" height="3" rx="0.5" fill="#F97316" />
        <rect
          x="15.5"
          y="34.5"
          width="3"
          height="3"
          rx="0.5"
          fill="rgba(255,255,255,0.35)"
        />
        <rect
          x="15.5"
          y="40.5"
          width="3"
          height="3"
          rx="0.5"
          fill="rgba(255,255,255,0.25)"
        />

        {/* Mobile wireframe */}
        <rect
          data-figma-component
          x="29"
          y="25"
          width="24"
          height="36"
          rx="3"
          fill="#141414"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.1"
        />
        {/* Orange design element inside wireframe */}
        <rect
          data-figma-accent
          x="33"
          y="30"
          width="16"
          height="10"
          rx="1.5"
          fill="#F97316"
          className="transition-colors duration-300 group-hover:fill-[#FB923C]"
        />
        {/* Secondary wireframe lines */}
        <rect
          data-figma-component
          x="33"
          y="44"
          width="16"
          height="2.5"
          rx="1"
          fill="rgba(255,255,255,0.32)"
        />
        <rect
          data-figma-component
          x="33"
          y="49"
          width="11"
          height="2.5"
          rx="1"
          fill="rgba(255,255,255,0.18)"
        />

        {/* Secondary interface components & thin selection outline */}
        <rect
          data-figma-outline
          x="60"
          y="26"
          width="22"
          height="16"
          rx="2"
          stroke="#F97316"
          strokeWidth="1"
          strokeDasharray="2.5 2"
          className="transition-all duration-300 group-hover:stroke-[#FB923C]"
        />
        <rect
          data-figma-component
          x="63"
          y="29"
          width="16"
          height="10"
          rx="1.5"
          fill="rgba(255,255,255,0.1)"
        />
        <rect
          data-figma-component
          x="60"
          y="47"
          width="22"
          height="13"
          rx="2"
          fill="#222222"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
      </svg>
    );
  }

  // id === "practical"
  return (
    <svg
      viewBox="0 0 96 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[72px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1"
      aria-hidden="true"
    >
      {/* Bottom layer: dark grey */}
      <path
        data-layer-bottom
        d="M48 44 L80 56 L48 68 L16 56 Z"
        fill="#262626"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Middle layer: charcoal with orange outline */}
      <path
        data-layer-middle
        d="M48 30 L80 42 L48 54 L16 42 Z"
        fill="#1C1C1C"
        stroke="#F97316"
        strokeWidth="1.35"
        strokeLinejoin="round"
        className="transition-all duration-300 group-hover:stroke-[#FB923C]"
      />
      {/* Top layer: orange */}
      <path
        data-layer-top
        d="M48 16 L80 28 L48 40 L16 28 Z"
        fill="#F97316"
        stroke="#FB923C"
        strokeWidth="1.2"
        strokeLinejoin="round"
        className="transition-colors duration-300 group-hover:fill-[#FB923C]"
      />
    </svg>
  );
}

export default function UIUXHighlights() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !section.isConnected) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(section);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      // 1. Reveal section header and draw horizontal divider
      const headerItems = select("[data-hl-header]");
      if (headerItems.length) {
        tl.from(headerItems, { y: 12, opacity: 0, duration: 0.55 }, 0);
      }

      const topDivider = select("[data-hl-divider-top]");
      if (topDivider.length) {
        tl.from(
          topDivider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.7 },
          0.1
        );
      }

      // 2. Reveal vertical divider lines
      const vDividers = select("[data-hl-v-divider]");
      if (vDividers.length) {
        tl.from(
          vDividers,
          {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.65,
            stagger: 0.1,
          },
          0.2
        );
      }

      // 3. Animate the four custom SVG illustrations sequentially from left to right
      // Clock (01)
      const clockOutline = select("[data-clock-outline]");
      const clockProgress = select("[data-clock-progress]");
      const clockHour = select("[data-clock-hour]");
      const clockMinute = select("[data-clock-minute]");
      const clockCenter = select("[data-clock-center]");

      if (clockOutline.length) {
        tl.from(
          clockOutline,
          { strokeDashoffset: 163.36, duration: 0.85, ease: "power2.out" },
          0.35
        );
      }
      if (clockProgress.length) {
        tl.from(
          clockProgress,
          { strokeDashoffset: 163.36, duration: 0.9, ease: "power2.out" },
          0.45
        );
      }
      if (clockHour.length) {
        tl.from(
          clockHour,
          {
            rotation: -60,
            svgOrigin: "44 38",
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          0.6
        );
      }
      if (clockMinute.length) {
        tl.from(
          clockMinute,
          {
            rotation: -120,
            svgOrigin: "44 38",
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
          },
          0.65
        );
      }
      if (clockCenter.length) {
        tl.from(
          clockCenter,
          { scale: 0, svgOrigin: "44 38", duration: 0.35 },
          0.75
        );
      }

      // Bézier Pen Tool (02)
      const bezierAnchors = select("[data-bezier-anchor]");
      const bezierCurve = select("[data-bezier-curve]");
      const bezierControls = select("[data-bezier-control]");
      const bezierHandles = select("[data-bezier-handle]");
      const bezierNib = select("[data-bezier-nib]");

      if (bezierAnchors.length) {
        tl.from(
          bezierAnchors,
          { scale: 0, opacity: 0, duration: 0.4, stagger: 0.1 },
          0.55
        );
      }
      if (bezierCurve.length) {
        tl.from(
          bezierCurve,
          { strokeDashoffset: 96, duration: 0.85, ease: "power2.out" },
          0.65
        );
      }
      if (bezierControls.length) {
        tl.from(bezierControls, { opacity: 0, duration: 0.45 }, 0.85);
      }
      if (bezierHandles.length) {
        tl.from(
          bezierHandles,
          { scale: 0, opacity: 0, duration: 0.35, stagger: 0.08 },
          0.9
        );
      }
      if (bezierNib.length) {
        tl.from(
          bezierNib,
          { y: -8, opacity: 0, duration: 0.55, ease: "power2.out" },
          1.0
        );
      }

      // Figma Workspace (03)
      const figmaWindow = select("[data-figma-window]");
      const figmaOutlines = select("[data-figma-outline]");
      const figmaComponents = select("[data-figma-component]");
      const figmaAccent = select("[data-figma-accent]");

      if (figmaWindow.length) {
        tl.from(
          figmaWindow,
          { scale: 0.94, opacity: 0, transformOrigin: "center center", duration: 0.55 },
          0.75
        );
      }
      if (figmaOutlines.length) {
        tl.from(figmaOutlines, { opacity: 0, duration: 0.45, stagger: 0.1 }, 0.9);
      }
      if (figmaComponents.length) {
        tl.from(
          figmaComponents,
          { y: 4, opacity: 0, duration: 0.45, stagger: 0.07 },
          0.95
        );
      }
      if (figmaAccent.length) {
        tl.from(
          figmaAccent,
          { scale: 0.85, opacity: 0, transformOrigin: "center center", duration: 0.45 },
          1.15
        );
      }

      // Isometric Layers (04)
      const layerBottom = select("[data-layer-bottom]");
      const layerMiddle = select("[data-layer-middle]");
      const layerTop = select("[data-layer-top]");

      if (layerBottom.length) {
        tl.from(
          layerBottom,
          { y: 10, opacity: 0, duration: 0.5, ease: "power2.out" },
          0.95
        );
      }
      if (layerMiddle.length) {
        tl.from(
          layerMiddle,
          { y: 10, opacity: 0, duration: 0.5, ease: "power2.out" },
          1.1
        );
      }
      if (layerTop.length) {
        tl.from(
          layerTop,
          { y: 10, opacity: 0, duration: 0.55, ease: "power2.out" },
          1.25
        );
      }

      // 4. Reveal main headings with subtle upward movement
      const mainHeadings = select("[data-hl-title]");
      if (mainHeadings.length) {
        tl.from(
          mainHeadings,
          { y: 16, opacity: 0, duration: 0.65, stagger: 0.12 },
          0.7
        );
      }

      // 5. Reveal supporting headings and descriptions
      const supportingText = select("[data-hl-support]");
      if (supportingText.length) {
        tl.from(
          supportingText,
          { y: 10, opacity: 0, duration: 0.55, stagger: 0.08 },
          0.95
        );
      }

      // 6. Reveal bottom editorial footer
      const bottomDivider = select("[data-hl-divider-bottom]");
      if (bottomDivider.length) {
        tl.from(
          bottomDivider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.7 },
          1.15
        );
      }

      const footerItems = select("[data-hl-footer]");
      if (footerItems.length) {
        tl.from(footerItems, { y: 10, opacity: 0, duration: 0.55 }, 1.25);
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Course Highlights"
      className="bg-[#141414] py-8 text-white sm:py-9 lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span
            data-hl-header
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F97316]"
          >
            THE CREATIVE EXPERIENCE
          </span>
          <span
            data-hl-header
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50"
          >
            02 / COURSE HIGHLIGHTS
          </span>
        </div>

        <div
          data-hl-divider-top
          className="h-px w-full bg-white/10"
          aria-hidden="true"
        />

        {/* Four Highlight Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <div
              key={item.id}
              className={`group relative flex flex-col justify-between py-6 md:px-6 lg:py-7 ${
                index === 0 ? "md:pl-0 lg:pl-0" : ""
              } ${index === highlights.length - 1 ? "lg:pr-0" : ""} ${
                index < highlights.length - 1
                  ? "border-b border-white/10 md:border-b-0"
                  : ""
              } ${
                index < 2 ? "md:border-b md:border-white/10 lg:border-b-0" : ""
              }`}
            >
              {/* Vertical divider for Tablet (2-col) and Desktop (4-col) */}
              {index % 2 === 0 && (
                <div
                  data-hl-v-divider
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-5 bottom-5 hidden w-px bg-white/10 md:block lg:hidden"
                />
              )}
              {index < highlights.length - 1 && (
                <div
                  data-hl-v-divider
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-5 bottom-5 hidden w-px bg-white/10 lg:block"
                />
              )}

              {/* Custom Animated SVG Illustration */}
              <div className="mb-4 flex items-center">
                <HighlightIllustration id={item.id} />
              </div>

              {/* Typography */}
              <div>
                <h3
                  data-hl-title
                  className="text-[32px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[36px] xl:text-[40px]"
                >
                  {item.heading}
                </h3>
                <p
                  data-hl-support
                  className="mt-2 text-[14px] font-semibold tracking-tight text-[#B5B5B5] transition-colors duration-300 group-hover:text-white sm:text-[15px]"
                >
                  {item.supporting}
                </p>
                <p
                  data-hl-support
                  className="mt-1 text-[12px] leading-relaxed text-[#888888] sm:text-[13px]"
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Footer */}
        <div
          data-hl-divider-bottom
          className="h-px w-full bg-white/10"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-4">
          <span
            data-hl-footer
            className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/50 sm:text-[11px]"
          >
            THINK · CREATE · REFINE · EXPERIENCE
          </span>
          <span
            data-hl-footer
            className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316] sm:text-[11px]"
          >
            DESIGNED FOR YOUR FUTURE
          </span>
        </div>
      </div>
    </section>
  );
}
