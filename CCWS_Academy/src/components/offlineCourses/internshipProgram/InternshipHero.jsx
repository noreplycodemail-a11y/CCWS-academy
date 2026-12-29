import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, Compass, Layers, TrendingUp } from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

const HIGHLIGHTS = [
  {
    number: "01",
    title: "Practical Learning",
    subtitle: "Knowledge into action.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Project-Based Experience",
    subtitle: "Learn by building.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Professional Growth",
    subtitle: "Prepare for your future.",
    icon: TrendingUp,
  },
];

// Bridge deck segments from Learning (bottom-left) to Industry (top-right)
// Slight upward isometric slope: dx = +64, dy = -34 per segment
const BRIDGE_SEGMENTS = [
  { x: 148, y: 312 },
  { x: 212, y: 278 },
  { x: 276, y: 244 },
  { x: 340, y: 210 },
  { x: 404, y: 176 },
];

// Support pillars aligned beneath each segment joint
const PILLARS = [
  { x: 176, topY: 325, baseY: 372, h: 47 },
  { x: 240, topY: 291, baseY: 346, h: 55 },
  { x: 304, topY: 257, baseY: 320, h: 63 },
  { x: 368, topY: 223, baseY: 294, h: 71 },
  { x: 432, topY: 189, baseY: 268, h: 79 },
];

export default function InternshipHero() {
  const heroRef = useRef(null);
  const journeyPathRef = useRef(null);
  const journeyDotRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();

  const handleExploreClick = () => {
    const overviewEl = document.getElementById("program-overview");
    if (overviewEl) {
      overviewEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const pathEl = journeyPathRef.current;
      const dotEl = journeyDotRef.current;
      const pathLength = pathEl ? pathEl.getTotalLength() : 0;

      if (prefersReducedMotion) {
        gsap.set(
          [
            ".hero-eyebrow",
            ".hero-line",
            ".hero-desc",
            ".hero-btn",
            ".hero-duration",
            "#bridge-foundation",
            ".bridge-pillar",
            ".bridge-segment",
            ".bridge-railing",
            ".bridge-detail-line",
            "#dest-learning",
            "#dest-industry",
            "#dest-flag",
            ".bridge-annotation",
            ".bridge-caption",
          ],
          { opacity: 1, clearProps: "transform,clipPath" }
        );
        if (pathEl) {
          gsap.set(pathEl, { strokeDashoffset: 0, opacity: 1 });
        }
        if (dotEl && pathEl && pathLength > 0) {
          const endPt = pathEl.getPointAtLength(pathLength);
          dotEl.setAttribute("transform", `translate(${endPt.x}, ${endPt.y})`);
          gsap.set(dotEl, { opacity: 1 });
        }
        return;
      }

      // 1. Independent Hero Text Entrance Animation (immediate)
      const textTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      textTl
        .from(".hero-eyebrow", {
          opacity: 0,
          y: 10,
          duration: 0.45,
        })
        .from(
          ".hero-line",
          {
            yPercent: 105,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          },
          "-=0.25"
        )
        .from(
          ".hero-desc",
          {
            opacity: 0,
            y: 16,
            duration: 0.55,
          },
          "-=0.35"
        )
        .from(
          ".hero-btn",
          {
            opacity: 0,
            y: 14,
            duration: 0.45,
            stagger: 0.1,
          },
          "-=0.3"
        )
        .from(
          ".hero-duration",
          {
            opacity: 0,
            y: 12,
            duration: 0.5,
          },
          "-=0.2"
        );

      // 2. Sequential Architectural Bridge Construction (~6.3s)
      const bridgeTl = gsap.timeline({
        defaults: { ease: "power2.out" },
      });

      // Prepare stroke-dashoffset for technical lines & railings
      const detailLines = gsap.utils.toArray(".bridge-detail-line");
      detailLines.forEach((line) => {
        if (typeof line.getTotalLength === "function") {
          const len = line.getTotalLength();
          gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      if (pathEl && pathLength > 0) {
        gsap.set(pathEl, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
          opacity: 1,
        });
      }

      // Phase 01 — Foundation Reveal (0.6s)
      bridgeTl.from("#bridge-foundation", {
        opacity: 0,
        y: 22,
        duration: 0.6,
      });

      // Phase 02 — Structural Pillars (0.8s)
      bridgeTl.from(
        ".bridge-pillar",
        {
          opacity: 0,
          scaleY: 0,
          transformOrigin: "bottom center",
          duration: 0.55,
          stagger: 0.08,
        },
        "-=0.1"
      );

      // Phase 03 — Bridge Assembly (1.5s)
      bridgeTl.from(
        ".bridge-segment",
        {
          opacity: 0,
          y: -14,
          duration: 0.6,
          stagger: 0.22,
        },
        "-=0.15"
      );

      // Phase 04 — Railings and Details (0.8s)
      bridgeTl
        .from(
          ".bridge-railing",
          {
            opacity: 0,
            y: -6,
            duration: 0.5,
            stagger: 0.08,
          },
          "-=0.2"
        )
        .to(
          ".bridge-detail-line",
          {
            strokeDashoffset: 0,
            duration: 0.6,
            stagger: 0.06,
          },
          "<"
        );

      // Phase 05 — Destination Construction (1.0s)
      bridgeTl
        .from(
          "#dest-learning",
          {
            opacity: 0,
            y: 12,
            duration: 0.55,
          },
          "-=0.15"
        )
        .from(
          "#dest-industry",
          {
            opacity: 0,
            y: 20,
            scaleY: 0.2,
            transformOrigin: "bottom center",
            duration: 0.8,
          },
          "-=0.45"
        );

      // Phase 06 — Professional Journey (1.2s)
      const journeyProxy = { progress: 0 };
      bridgeTl
        .to(
          pathEl,
          {
            strokeDashoffset: 0,
            duration: 1.0,
            ease: "power1.inOut",
          },
          "-=0.1"
        )
        .to(
          journeyDotRef.current,
          {
            opacity: 1,
            duration: 0.15,
          },
          "<"
        )
        .to(
          journeyProxy,
          {
            progress: 1,
            duration: 1.15,
            ease: "power1.inOut",
            onUpdate: () => {
              if (!pathEl || !dotEl || pathLength === 0) return;
              const pt = pathEl.getPointAtLength(
                journeyProxy.progress * pathLength
              );
              dotEl.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
            },
          },
          "<"
        )
        .from(
          "#dest-flag",
          {
            opacity: 0,
            scaleY: 0,
            transformOrigin: "bottom center",
            duration: 0.35,
          },
          "-=0.15"
        );

      // Phase 07 — Final Details
      bridgeTl
        .from(
          ".bridge-annotation",
          {
            opacity: 0,
            y: 8,
            duration: 0.45,
            stagger: 0.1,
          },
          "-=0.1"
        )
        .from(
          ".bridge-caption",
          {
            opacity: 0,
            y: 6,
            duration: 0.4,
          },
          "-=0.2"
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F3F0E8] text-[#171717] pt-8 pb-6 lg:pt-10 lg:pb-8"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Top Section Header */}
        <div className="flex items-center justify-between gap-4 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#706B63]">
          <span>WHERE LEARNING MEETS EXPERIENCE</span>
          <span className="shrink-0">01 / INTERNSHIP PROGRAM</span>
        </div>
        <div className="h-px w-full bg-[#D6C3A6]/70" />

        {/* Main Two-Column Hero Layout */}
        <div className="grid grid-cols-1 items-center gap-10 py-6 lg:grid-cols-12 lg:gap-8 lg:py-6">
          {/* Left Column (~45%) */}
          <div className="lg:col-span-5">
            <div className="hero-eyebrow mb-4 inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#706B63]">
              <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
              <span>CCWS ACADEMY · INTERNSHIP PROGRAM</span>
            </div>

            <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#171717] sm:text-[52px] lg:text-[58px] xl:text-[64px]">
              <span className="block overflow-hidden">
                <span className="hero-line block">Beyond the</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block">Classroom.</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-line block text-[#F47B20]">
                  Into the Real World.
                </span>
              </span>
            </h1>

            <p className="hero-desc mt-5 max-w-[460px] text-[15px] leading-[1.65] text-[#706B63] sm:text-[16px]">
              Transform your knowledge into experience. Build practical skills,
              collaborate on meaningful projects and take your first step into
              the technology industry.
            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={openEnquiry}
                className="hero-btn inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#F47B20]"
              >
                <span>Apply for Internship</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleExploreClick}
                className="hero-btn inline-flex items-center gap-2 rounded-full border border-[#D6C3A6] bg-transparent px-6 py-3.5 text-[14px] font-semibold text-[#171717] transition-colors duration-300 hover:border-[#171717] hover:bg-[#E4D3B7]/35"
              >
                <span>Explore Program</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Internship Duration — Open Editorial Layout */}
            <div className="hero-duration mt-8 border-t border-[#D6C3A6]/70 pt-5">
              <div className="flex items-center gap-7 sm:gap-10">
                <div>
                  <div className="text-[26px] font-extrabold leading-none tracking-tight text-[#171717] sm:text-[30px]">
                    3 Months
                  </div>
                  <div className="mt-1.5 text-[12.5px] font-medium text-[#706B63]">
                    Internship Program
                  </div>
                </div>

                <div className="h-10 w-px bg-[#D6C3A6]/80" />

                <div>
                  <div className="text-[26px] font-extrabold leading-none tracking-tight text-[#171717] sm:text-[30px]">
                    6 Months
                  </div>
                  <div className="mt-1.5 text-[12.5px] font-medium text-[#706B63]">
                    Internship Program
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (~55%) — 3D Architectural Bridge */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto w-full max-w-[680px]">
              <svg
                viewBox="0 0 680 460"
                className="h-auto w-full select-none overflow-visible"
                role="img"
                aria-label="3D architectural bridge connecting academic learning to professional industry experience"
              >
                <defs>
                  <pattern
                    id="arch-grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#D6CBB9"
                      strokeWidth="0.6"
                      strokeOpacity="0.55"
                    />
                  </pattern>
                  <linearGradient
                    id="shadow-grad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#8E7758" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#8E7758" stopOpacity="0.04" />
                  </linearGradient>
                </defs>

                {/* Architectural Background Details (Only behind bridge) */}
                <g aria-hidden="true">
                  <rect
                    x="36"
                    y="24"
                    width="608"
                    height="390"
                    fill="url(#arch-grid)"
                  />
                  {/* Concentric Blueprint Circles */}
                  <circle
                    cx="340"
                    cy="235"
                    r="165"
                    fill="none"
                    stroke="#D6CBB9"
                    strokeWidth="0.8"
                    strokeDasharray="4 4"
                    opacity="0.7"
                  />
                  <circle
                    cx="340"
                    cy="235"
                    r="112"
                    fill="none"
                    stroke="#D6CBB9"
                    strokeWidth="0.7"
                    opacity="0.55"
                  />
                  {/* Subtle Technical Labels */}
                  <text
                    x="48"
                    y="44"
                    fill="#706B63"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.16em"
                    opacity="0.7"
                  >
                    ISOMETRIC PROJECTION · 30°
                  </text>
                  <text
                    x="530"
                    y="404"
                    fill="#706B63"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.16em"
                    opacity="0.7"
                  >
                    ELEV. +12.4M
                  </text>
                </g>

                {/* Phase 01: Architectural Foundation */}
                <g id="bridge-foundation">
                  {/* Soft ground shadow */}
                  <polygon
                    points="62,380 340,430 622,276 344,226"
                    fill="url(#shadow-grad)"
                  />
                  {/* Foundation Top Surface */}
                  <polygon
                    points="70,364 340,414 612,262 342,212"
                    fill="#F8ECD8"
                    stroke="#D6C3A6"
                    strokeWidth="1"
                  />
                  {/* Foundation Front-Left Bevel */}
                  <polygon
                    points="70,364 340,414 340,430 70,380"
                    fill="#E4D3B7"
                    stroke="#A58C6C"
                    strokeWidth="0.8"
                  />
                  {/* Foundation Front-Right Depth */}
                  <polygon
                    points="340,414 612,262 612,278 340,430"
                    fill="#D6C3A6"
                    stroke="#A58C6C"
                    strokeWidth="0.8"
                  />
                  {/* Foundation Surface Grid Lines */}
                  <line
                    x1="158"
                    y1="380"
                    x2="430"
                    y2="228"
                    stroke="#D6C3A6"
                    strokeWidth="0.7"
                    opacity="0.6"
                  />
                  <line
                    x1="248"
                    y1="397"
                    x2="520"
                    y2="245"
                    stroke="#D6C3A6"
                    strokeWidth="0.7"
                    opacity="0.6"
                  />
                </g>

                {/* Phase 02: Structural Support Pillars */}
                <g id="bridge-pillars">
                  {PILLARS.map((p, idx) => (
                    <g key={idx} className="bridge-pillar">
                      {/* Pillar Left Face */}
                      <polygon
                        points={`${p.x - 9},${p.topY} ${p.x},${p.topY + 5} ${p.x},${p.baseY + 5} ${p.x - 9},${p.baseY}`}
                        fill="#E4D3B7"
                        stroke="#A58C6C"
                        strokeWidth="0.7"
                      />
                      {/* Pillar Right Face */}
                      <polygon
                        points={`${p.x},${p.topY + 5} ${p.x + 9},${p.topY} ${p.x + 9},${p.baseY} ${p.x},${p.baseY + 5}`}
                        fill="#A58C6C"
                        stroke="#8E7758"
                        strokeWidth="0.7"
                      />
                      {/* Pillar Base Footing */}
                      <polygon
                        points={`${p.x - 13},${p.baseY} ${p.x},${p.baseY + 7} ${p.x + 13},${p.baseY} ${p.x},${p.baseY - 6}`}
                        fill="#D6C3A6"
                        stroke="#8E7758"
                        strokeWidth="0.6"
                      />
                    </g>
                  ))}
                </g>

                {/* Phase 03: Continuous Architectural Bridge Deck Segments */}
                <g id="bridge-deck">
                  {BRIDGE_SEGMENTS.map((seg, idx) => {
                    const x0 = seg.x;
                    const y0 = seg.y;
                    const x1 = seg.x + 64;
                    const y1 = seg.y - 34;
                    const wX = 36;
                    const wY = 19;
                    const depth = 11;

                    return (
                      <g key={idx} className="bridge-segment">
                        {/* Deck Top Surface */}
                        <polygon
                          points={`${x0},${y0} ${x1},${y1} ${x1 + wX},${y1 + wY} ${x0 + wX},${y0 + wY}`}
                          fill="#F8ECD8"
                          stroke="#D6C3A6"
                          strokeWidth="0.9"
                        />
                        {/* Deck Front-Right Side */}
                        <polygon
                          points={`${x0 + wX},${y0 + wY} ${x1 + wX},${y1 + wY} ${x1 + wX},${y1 + wY + depth} ${x0 + wX},${y0 + wY + depth}`}
                          fill="#D6C3A6"
                          stroke="#A58C6C"
                          strokeWidth="0.8"
                        />
                        {/* Deck Underside Shadow */}
                        <polygon
                          points={`${x0},${y0} ${x0 + wX},${y0 + wY} ${x0 + wX},${y0 + wY + depth} ${x0},${y0 + depth}`}
                          fill="#A58C6C"
                          stroke="#8E7758"
                          strokeWidth="0.7"
                        />
                        {/* Panel Division Line */}
                        <line
                          x1={x0 + 32}
                          y1={y0 - 17}
                          x2={x0 + 32 + wX}
                          y2={y0 - 17 + wY}
                          stroke="#D6C3A6"
                          strokeWidth="0.6"
                          opacity="0.7"
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Phase 04: Railings & Architectural Edge Details */}
                <g id="bridge-railings">
                  {/* Back-Left Railing */}
                  <line
                    x1="148"
                    y1="300"
                    x2="468"
                    y2="130"
                    stroke="#8E7758"
                    strokeWidth="1.4"
                    className="bridge-railing bridge-detail-line"
                  />
                  {/* Front-Right Railing */}
                  <line
                    x1="184"
                    y1="319"
                    x2="504"
                    y2="149"
                    stroke="#8E7758"
                    strokeWidth="1.6"
                    className="bridge-railing bridge-detail-line"
                  />
                  {/* Railing Stanchions */}
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const rx = 184 + i * 64;
                    const ry = 331 - i * 34;
                    return (
                      <line
                        key={i}
                        x1={rx}
                        y1={ry}
                        x2={rx}
                        y2={ry - 12}
                        stroke="#8E7758"
                        strokeWidth="1.1"
                        className="bridge-railing"
                      />
                    );
                  })}
                </g>

                {/* Phase 05A: Starting Destination — Learning (3D Graduation Cap) */}
                <g id="dest-learning" transform="translate(110, 316)">
                  {/* Pedestal */}
                  <polygon
                    points="0,24 28,38 56,24 28,10"
                    fill="#E4D3B7"
                    stroke="#A58C6C"
                    strokeWidth="0.8"
                  />
                  <polygon
                    points="0,24 28,38 28,46 0,32"
                    fill="#D6C3A6"
                    stroke="#A58C6C"
                    strokeWidth="0.7"
                  />
                  <polygon
                    points="28,38 56,24 56,32 28,46"
                    fill="#A58C6C"
                    stroke="#8E7758"
                    strokeWidth="0.7"
                  />
                  {/* Cap Base */}
                  <polygon
                    points="14,14 28,21 42,14 42,22 28,29 14,22"
                    fill="#171717"
                  />
                  {/* Mortarboard Top */}
                  <polygon
                    points="4,10 28,-2 52,10 28,22"
                    fill="#2A2825"
                    stroke="#171717"
                    strokeWidth="0.8"
                  />
                  {/* Orange Tassel */}
                  <polyline
                    points="28,10 44,15 44,27"
                    fill="none"
                    stroke="#F47B20"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="44" cy="28" r="2.2" fill="#F47B20" />
                </g>

                {/* Phase 05B: Final Destination — Industry (3D Corporate Building) */}
                <g id="dest-industry" transform="translate(474, 88)">
                  {/* Building Left Facade */}
                  <polygon
                    points="0,42 46,66 46,142 0,118"
                    fill="#F8ECD8"
                    stroke="#A58C6C"
                    strokeWidth="0.9"
                  />
                  {/* Building Right Facade */}
                  <polygon
                    points="46,66 94,40 94,116 46,142"
                    fill="#E4D3B7"
                    stroke="#A58C6C"
                    strokeWidth="0.9"
                  />
                  {/* Building Roof */}
                  <polygon
                    points="0,42 48,16 94,40 46,66"
                    fill="#D6C3A6"
                    stroke="#A58C6C"
                    strokeWidth="0.9"
                  />
                  {/* Minimal Dark Windows (Left Facade) */}
                  {[0, 1, 2].map((row) =>
                    [0, 1].map((col) => {
                      const wx = 10 + col * 16;
                      const wy = 56 + row * 20 + col * 8;
                      return (
                        <polygon
                          key={`l-${row}-${col}`}
                          points={`${wx},${wy} ${wx + 10},${wy + 5} ${wx + 10},${wy + 15} ${wx},${wy + 10}`}
                          fill="#2A2825"
                        />
                      );
                    })
                  )}
                  {/* Minimal Dark Windows (Right Facade) */}
                  {[0, 1, 2].map((row) =>
                    [0, 1].map((col) => {
                      const wx = 56 + col * 16;
                      const wy = 66 + row * 20 - col * 9;
                      return (
                        <polygon
                          key={`r-${row}-${col}`}
                          points={`${wx},${wy} ${wx + 10},${wy - 5} ${wx + 10},${wy + 5} ${wx},${wy + 10}`}
                          fill="#171717"
                        />
                      );
                    })
                  )}
                  {/* Small Orange Entrance */}
                  <polygon
                    points="18,116 30,122 30,134 18,128"
                    fill="#F47B20"
                  />
                  {/* Small Orange Destination Flag */}
                  <g id="dest-flag" transform="translate(46, 16)">
                    <line
                      x1="0"
                      y1="24"
                      x2="0"
                      y2="0"
                      stroke="#171717"
                      strokeWidth="1.5"
                    />
                    <polygon points="0,0 18,6 0,12" fill="#F47B20" />
                  </g>
                </g>

                {/* Phase 06: Journey Path & Animated Indicator */}
                <path
                  ref={journeyPathRef}
                  id="journey-path"
                  d="M 166 321 L 486 151"
                  fill="none"
                  stroke="#F47B20"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                />
                <g
                  ref={journeyDotRef}
                  id="journey-dot"
                  transform="translate(166, 321)"
                  opacity="0"
                >
                  <circle r="7" fill="#FFB477" opacity="0.55" />
                  <circle r="4.2" fill="#F47B20" stroke="#FFFFFF" strokeWidth="1.2" />
                </g>

                {/* Phase 07: Technical Annotations */}
                <g className="bridge-annotation">
                  {/* 01 / LEARNING */}
                  <line
                    x1="138"
                    y1="296"
                    x2="138"
                    y2="254"
                    stroke="#A58C6C"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <circle cx="138" cy="296" r="2.2" fill="#171717" />
                  <text
                    x="74"
                    y="234"
                    fill="#171717"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="0.12em"
                  >
                    01 / LEARNING
                  </text>
                  <text
                    x="74"
                    y="247"
                    fill="#706B63"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.1em"
                  >
                    YOUR STARTING POINT
                  </text>
                </g>

                <g className="bridge-annotation">
                  {/* 02 / EXPERIENCE */}
                  <line
                    x1="316"
                    y1="234"
                    x2="316"
                    y2="178"
                    stroke="#A58C6C"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <circle cx="316" cy="234" r="2.2" fill="#F47B20" />
                  <text
                    x="266"
                    y="158"
                    fill="#171717"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="0.12em"
                  >
                    02 / EXPERIENCE
                  </text>
                  <text
                    x="266"
                    y="171"
                    fill="#706B63"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.1em"
                  >
                    BUILD. COLLABORATE.
                  </text>
                </g>

                <g className="bridge-annotation">
                  {/* 03 / INDUSTRY */}
                  <line
                    x1="520"
                    y1="88"
                    x2="520"
                    y2="58"
                    stroke="#A58C6C"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <circle cx="520" cy="88" r="2.2" fill="#171717" />
                  <text
                    x="472"
                    y="40"
                    fill="#171717"
                    fontSize="10"
                    fontWeight="700"
                    letterSpacing="0.12em"
                  >
                    03 / INDUSTRY
                  </text>
                  <text
                    x="472"
                    y="53"
                    fill="#706B63"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="0.1em"
                  >
                    YOUR NEXT CHAPTER
                  </text>
                </g>
              </svg>

              {/* Visualization Caption */}
              <div className="bridge-caption mt-1 text-center text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#706B63]">
                THE BRIDGE TO YOUR FUTURE
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Highlights */}
        <div className="border-t border-[#D6C3A6]/70 py-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-8">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.number} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F47B20]/10 text-[#F47B20]">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-[13.5px] font-bold text-[#171717]">
                      {item.number} — {item.title}
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-[#706B63]">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Technical Labels */}
        <div className="border-t border-[#D6C3A6]/70 pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#706B63]">
            <span>FIG. 01 / THE PROFESSIONAL JOURNEY</span>
            <span>LEARN · EXPERIENCE · EVOLVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
