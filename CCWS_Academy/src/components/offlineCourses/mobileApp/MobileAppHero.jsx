import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

const DART_CODE_LINES = [
  { text: "void main() => runApp(", color: "text-neutral-300" },
  { text: "  const CCWSApp(),", color: "text-[#F97316]" },
  { text: ");", color: "text-neutral-300" },
  { text: "class CCWSApp extends", color: "text-sky-400" },
  { text: "  StatelessWidget {", color: "text-emerald-400" },
  { text: "  Widget build(ctx) =>", color: "text-neutral-300" },
  { text: "    MaterialApp(home:", color: "text-amber-300" },
  { text: "      ExploreScreen());", color: "text-[#F97316]" },
  { text: "}", color: "text-neutral-400" },
];

function IdeateScreen() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-between bg-[#FAF8F5] px-2.5 py-3 text-[#141414]">
      <div className="flex w-full items-center justify-between text-[7px] font-semibold tracking-widest text-[#666666] uppercase">
        <span>CONCEPT</span>
        <span className="text-[#F97316]">01</span>
      </div>

      <div className="relative flex flex-col items-center justify-center">
        <svg
          viewBox="0 0 80 80"
          className="h-16 w-16 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          {/* Idea generation rays */}
          <g className="ideate-rays" stroke="#F97316" strokeWidth="2" strokeLinecap="round">
            <line x1="40" y1="6" x2="40" y2="14" />
            <line x1="16" y1="16" x2="21" y2="21" />
            <line x1="64" y1="16" x2="59" y2="21" />
            <line x1="8" y1="38" x2="15" y2="38" />
            <line x1="65" y1="38" x2="72" y2="38" />
          </g>

          {/* Minimal light bulb outline */}
          <path
            className="ideate-bulb-stroke"
            d="M40 20C30.6 20 23 27.6 23 37C23 42.9 26 48.1 30.6 51.1C32.2 52.2 33.2 54 33.2 56V58.5C33.2 59.9 34.3 61 35.7 61H44.3C45.7 61 46.8 59.9 46.8 58.5V56C46.8 54 47.8 52.2 49.4 51.1C54 48.1 57 42.9 57 37C57 27.6 49.4 20 40 20Z"
            stroke="#F97316"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            className="ideate-bulb-stroke"
            x1="35"
            y1="65.5"
            x2="45"
            y2="65.5"
            stroke="#141414"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            className="ideate-bulb-stroke"
            d="M36 37C36 34.8 37.8 33 40 33"
            stroke="#F97316"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <p className="ideate-text mt-1 text-center text-[10px] font-bold tracking-tight text-[#141414]">
          The Big Idea
        </p>
        <p className="ideate-text mt-0.5 text-center text-[7.5px] text-[#666666]">
          Core Problem &amp; Flow
        </p>
      </div>

      <div className="ideate-text flex w-full items-center justify-center gap-1">
        <span className="h-1 w-4 rounded-full bg-[#F97316]" />
        <span className="h-1 w-1.5 rounded-full bg-[#D1C4B4]" />
        <span className="h-1 w-1.5 rounded-full bg-[#D1C4B4]" />
      </div>
    </div>
  );
}

function DesignScreen() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-white px-2.5 py-3 text-[#141414]">
      <div className="design-guide flex items-center justify-between border-b border-dashed border-[#F97316]/50 pb-1">
        <span className="text-[7px] font-bold tracking-widest text-[#F97316] uppercase">
          WIREFRAME / 01
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
      </div>

      {/* Dashed image placeholder */}
      <div className="design-el relative mt-1.5 flex h-12 w-full items-center justify-center rounded border border-dashed border-[#B9A48D] bg-[#FAF8F5]">
        <span className="text-[7px] font-medium tracking-wider text-[#9E8871] uppercase">
          Hero Media
        </span>
        {/* Subtle orange selection guides */}
        <span className="design-guide absolute -left-0.5 -top-0.5 h-1.5 w-1.5 border border-[#F97316] bg-white" />
        <span className="design-guide absolute -right-0.5 -bottom-0.5 h-1.5 w-1.5 border border-[#F97316] bg-white" />
      </div>

      {/* Wireframe cards & text placeholders */}
      <div className="design-el mt-1.5 grid grid-cols-2 gap-1.5">
        <div className="rounded border border-[#E4D6C5] bg-[#FAF8F5] p-1.5">
          <div className="h-1.5 w-8 rounded bg-[#141414]/80" />
          <div className="mt-1 h-1 w-10 rounded bg-[#D1C4B4]" />
        </div>
        <div className="rounded border border-[#E4D6C5] bg-[#FAF8F5] p-1.5">
          <div className="h-1.5 w-7 rounded bg-[#F97316]/80" />
          <div className="mt-1 h-1 w-9 rounded bg-[#D1C4B4]" />
        </div>
      </div>

      {/* Text lines */}
      <div className="design-el mt-1.5 space-y-1">
        <div className="h-1.5 w-4/5 rounded bg-[#E4D6C5]" />
        <div className="h-1.5 w-3/5 rounded bg-[#E4D6C5]" />
      </div>

      {/* Button outline */}
      <div className="design-el mt-1.5 flex items-center justify-center rounded-full border border-[#141414] py-1">
        <span className="text-[7px] font-semibold tracking-wider text-[#141414] uppercase">
          Action CTA
        </span>
      </div>
    </div>
  );
}

function DevelopScreen() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#141414] px-2.5 py-3 text-white">
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <div className="flex items-center gap-1">
          <Terminal className="h-2.5 w-2.5 text-[#F97316]" />
          <span className="font-mono text-[7.5px] font-medium text-neutral-300">
            main.dart
          </span>
        </div>
        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-600" />
        </div>
      </div>

      {/* Miniature Dart/Flutter code */}
      <div className="my-1.5 space-y-[3px] font-mono text-[6.8px] leading-[1.35]">
        {DART_CODE_LINES.map((line, index) => (
          <div key={index} className={`develop-code-line truncate ${line.color}`}>
            {line.text}
          </div>
        ))}
      </div>

      {/* Progress & build success */}
      <div className="space-y-1.5 pt-1">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div className="develop-progress h-full w-full origin-left rounded-full bg-[#F97316]" />
        </div>
        <div className="develop-status flex items-center justify-between rounded bg-emerald-500/15 px-1.5 py-1 text-[7px] font-semibold text-emerald-400">
          <span>Build Succeeded</span>
          <Check className="h-2.5 w-2.5" />
        </div>
      </div>
    </div>
  );
}

function LaunchScreen() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#FAF5EE] px-2.5 py-3 text-[#141414]">
      <div className="launch-el flex items-center justify-between">
        <span className="text-[11px] font-bold tracking-tight text-[#141414]">
          Explore
        </span>
        <span className="launch-check flex h-4 w-4 items-center justify-center rounded-full bg-[#F97316] text-white">
          <Check className="h-2.5 w-2.5" strokeWidth={3} />
        </span>
      </div>

      {/* Featured content card */}
      <div className="launch-featured relative mt-1.5 overflow-hidden rounded-lg bg-[#F97316] p-2 text-white">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-0.5 rounded-full bg-white/20 px-1.5 py-0.5 text-[6px] font-semibold uppercase">
            <Sparkles className="h-2 w-2" /> Featured
          </span>
          <p className="mt-1 text-[9px] font-bold leading-tight">
            Studio App v1.0
          </p>
          <p className="text-[6.5px] text-white/85">Ready for users</p>
        </div>
        {/* Minimal abstract illustration */}
        <div className="absolute -right-2 -bottom-2 h-10 w-10 rounded-full border-2 border-white/25" />
        <div className="absolute -right-1 bottom-2 h-5 w-5 rounded-full bg-white/20" />
      </div>

      {/* Two small application content cards */}
      <div className="launch-el mt-1.5 grid grid-cols-2 gap-1.5">
        <div className="rounded-md border border-[#E4D6C5] bg-white p-1.5">
          <div className="h-2 w-2 rounded-sm bg-[#F97316]" />
          <p className="mt-1 text-[7px] font-bold text-[#141414]">UI Kit</p>
          <p className="text-[6px] text-[#666666]">Components</p>
        </div>
        <div className="rounded-md border border-[#E4D6C5] bg-white p-1.5">
          <div className="h-2 w-2 rounded-sm bg-[#141414]" />
          <p className="mt-1 text-[7px] font-bold text-[#141414]">API Sync</p>
          <p className="text-[6px] text-[#666666]">Live Data</p>
        </div>
      </div>

      {/* Primary action button */}
      <div className="launch-el mt-1.5 flex items-center justify-center rounded-full bg-[#141414] py-1.5 text-[7.5px] font-semibold text-white">
        Get Started
      </div>
    </div>
  );
}

const STATIONS = [
  {
    id: "ideate",
    stage: "STAGE 01",
    title: "IDEATE",
    description: "Every app starts with an idea.",
    isFinal: false,
    Screen: IdeateScreen,
  },
  {
    id: "design",
    stage: "STAGE 02",
    title: "DESIGN",
    description: "Shape the user experience.",
    isFinal: false,
    Screen: DesignScreen,
  },
  {
    id: "develop",
    stage: "STAGE 03",
    title: "DEVELOP",
    description: "Bring functionality to life.",
    isFinal: false,
    Screen: DevelopScreen,
  },
  {
    id: "launch",
    stage: "STAGE 04",
    title: "LAUNCH",
    description: "Create a working application.",
    isFinal: true,
    Screen: LaunchScreen,
  },
];

export default function MobileAppHero() {
  const heroRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();

  const handleExploreSyllabus = () => {
    const target = document.getElementById("mobile-app-curriculum");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useLayoutEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const editorial = root.querySelector(".hero-editorial");
      const divider = root.querySelector(".hero-divider");
      const headingLines = root.querySelectorAll(".hero-heading-line");
      const description = root.querySelector(".hero-description");
      const ctas = root.querySelectorAll(".hero-cta");
      const grid = root.querySelector(".studio-grid");
      const platform = root.querySelector(".studio-platform");
      const platformShadow = root.querySelector(".studio-platform-shadow");
      const devPath = root.querySelector(".studio-dev-path");
      const bottomStrip = root.querySelector(".hero-bottom-strip");

      const stations = STATIONS.map((s) => ({
        phone: root.querySelector(`.station-phone-${s.id}`),
        label: root.querySelector(`.station-label-${s.id}`),
        arrow: root.querySelector(`.station-arrow-${s.id}`),
      }));

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      // Phase 01 — Hero Entrance (0 - 0.8s)
      if (editorial) {
        tl.from(editorial, { y: 12, opacity: 0, duration: 0.45 }, 0);
      }
      if (divider) {
        tl.from(
          divider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.5 },
          0.1
        );
      }
      if (headingLines.length) {
        tl.from(
          headingLines,
          { yPercent: 100, opacity: 0, stagger: 0.12, duration: 0.55 },
          0.15
        );
      }
      if (description) {
        tl.from(description, { y: 14, opacity: 0, duration: 0.45 }, 0.35);
      }
      if (ctas.length) {
        tl.fromTo(
          ctas,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.45,
            clearProps: "transform,opacity",
          },
          0.4
        );
      }

      // Phase 02 — Platform Formation (0.6 - 1.5s)
      if (grid) {
        tl.from(grid, { opacity: 0, duration: 0.6 }, 0.6);
      }
      if (platformShadow) {
        tl.from(platformShadow, { opacity: 0, scale: 0.96, duration: 0.6 }, 0.65);
      }
      if (platform) {
        tl.from(platform, { y: 24, opacity: 0, duration: 0.7 }, 0.65);
      }
      if (devPath) {
        tl.from(
          devPath,
          { strokeDashoffset: 800, opacity: 0, duration: 0.8, ease: "power2.out" },
          0.95
        );
      }

      // Phase 03 — Idea Generation (1.3 - 2.2s)
      if (stations[0]?.phone) {
        tl.from(stations[0].phone, { y: 22, opacity: 0, duration: 0.5 }, 1.3);
      }
      const bulbStrokes = root.querySelectorAll(".ideate-bulb-stroke");
      if (bulbStrokes.length) {
        tl.from(
          bulbStrokes,
          {
            strokeDasharray: 140,
            strokeDashoffset: 140,
            duration: 0.6,
            stagger: 0.08,
          },
          1.5
        );
      }
      const ideateRays = root.querySelector(".ideate-rays");
      if (ideateRays) {
        tl.from(ideateRays, { opacity: 0, scale: 0.8, duration: 0.35 }, 1.75);
      }
      const ideateText = root.querySelectorAll(".ideate-text");
      if (ideateText.length) {
        tl.from(ideateText, { y: 6, opacity: 0, duration: 0.35, stagger: 0.06 }, 1.85);
      }
      if (stations[0]?.label) {
        tl.from(stations[0].label, { y: 10, opacity: 0, duration: 0.35 }, 1.9);
      }

      // Phase 04 — Design Construction (2.1 - 3.1s)
      if (stations[0]?.arrow) {
        tl.from(stations[0].arrow, { opacity: 0, x: -8, duration: 0.35 }, 2.1);
      }
      if (stations[1]?.phone) {
        tl.from(stations[1].phone, { y: 22, opacity: 0, duration: 0.5 }, 2.2);
      }
      const designEls = root.querySelectorAll(".design-el");
      if (designEls.length) {
        tl.from(designEls, { y: 8, opacity: 0, stagger: 0.1, duration: 0.35 }, 2.45);
      }
      const designGuides = root.querySelectorAll(".design-guide");
      if (designGuides.length) {
        tl.from(designGuides, { opacity: 0, duration: 0.3 }, 2.75);
      }
      if (stations[1]?.label) {
        tl.from(stations[1].label, { y: 10, opacity: 0, duration: 0.35 }, 2.85);
      }

      // Phase 05 — Application Development (3.0 - 4.2s)
      if (stations[1]?.arrow) {
        tl.from(stations[1].arrow, { opacity: 0, x: -8, duration: 0.35 }, 3.0);
      }
      if (stations[2]?.phone) {
        tl.from(stations[2].phone, { y: 22, opacity: 0, duration: 0.5 }, 3.1);
      }
      const codeLines = root.querySelectorAll(".develop-code-line");
      if (codeLines.length) {
        tl.from(codeLines, { opacity: 0, x: -6, stagger: 0.055, duration: 0.25 }, 3.35);
      }
      const developProgress = root.querySelector(".develop-progress");
      if (developProgress) {
        tl.from(developProgress, { scaleX: 0, duration: 0.5 }, 3.65);
      }
      const developStatus = root.querySelector(".develop-status");
      if (developStatus) {
        tl.from(developStatus, { y: 6, opacity: 0, duration: 0.3 }, 3.95);
      }
      if (stations[2]?.label) {
        tl.from(stations[2].label, { y: 10, opacity: 0, duration: 0.35 }, 4.0);
      }

      // Phase 06 — Final Application Launch (4.1 - 5.2s)
      if (stations[2]?.arrow) {
        tl.from(stations[2].arrow, { opacity: 0, x: -8, duration: 0.35 }, 4.1);
      }
      if (stations[3]?.phone) {
        tl.from(stations[3].phone, { y: 22, opacity: 0, duration: 0.5 }, 4.2);
      }
      const launchFeatured = root.querySelector(".launch-featured");
      if (launchFeatured) {
        tl.from(launchFeatured, { y: 10, opacity: 0, duration: 0.35 }, 4.45);
      }
      const launchEls = root.querySelectorAll(".launch-el");
      if (launchEls.length) {
        tl.from(launchEls, { y: 8, opacity: 0, stagger: 0.1, duration: 0.35 }, 4.6);
      }
      const launchCheck = root.querySelector(".launch-check");
      if (launchCheck) {
        tl.from(launchCheck, { scale: 0, opacity: 0, duration: 0.35, ease: "back.out(1.7)" }, 4.95);
      }
      if (stations[3]?.label) {
        tl.from(stations[3].label, { y: 10, opacity: 0, duration: 0.35 }, 5.0);
      }

      // Phase 07 — Final Composition (5.1 - 5.5s)
      if (bottomStrip) {
        tl.from(bottomStrip, { y: 10, opacity: 0, duration: 0.4 }, 5.15);
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F5F1EC] pt-10 pb-7 text-[#141414] sm:pt-11 sm:pb-8 lg:pt-12 lg:pb-9"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Top Editorial Header */}
        <div className="hero-editorial flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F97316]">FROM AN IDEA TO AN APPLICATION</span>
          <span className="text-[#666666]">MOBILE APP DEVELOPMENT / 06 MONTHS</span>
        </div>
        <div className="hero-divider mt-3 h-px w-full bg-[#D1C4B4]" />

        {/* Heading, Description & CTA Buttons */}
        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-tight text-[#141414] sm:text-5xl lg:text-[56px]">
              <span className="block overflow-hidden">
                <span className="hero-heading-line block">
                  Great Apps Aren&apos;t Found.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-heading-line block text-[#F97316]">
                  They&apos;re Built.
                </span>
              </span>
            </h1>
            <p className="hero-description mt-3.5 max-w-xl text-sm leading-relaxed text-[#666666] sm:text-base">
              Turn your ideas into powerful mobile applications. Learn to
              design, develop, and build meaningful mobile experiences with CCWS
              Academy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0 lg:flex-col lg:items-stretch">
            <button
              type="button"
              onClick={() => openEnquiry("Mobile App Development")}
              className="hero-cta inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-white transition-colors transition-shadow duration-300 hover:bg-[#F97316] hover:shadow-md"
            >
              <span>Apply for Admission</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleExploreSyllabus}
              className="hero-cta inline-flex items-center justify-center gap-2 rounded-full border border-[#D1C4B4] bg-transparent px-6 py-3 text-sm font-semibold text-[#141414] transition-colors duration-300 hover:border-[#141414] hover:bg-white/60"
            >
              <span>Explore Syllabus</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Middle: Full-width 3D Application Development Studio */}
        <div className="relative mt-7 rounded-2xl border border-[#D1C4B4]/70 bg-[#FAF7F2]/60 px-4 py-6 sm:px-6 lg:mt-8 lg:px-10 lg:py-7">
          {/* Subtle Architectural Grid */}
          <div
            aria-hidden="true"
            className="studio-grid pointer-events-none absolute inset-0 rounded-2xl opacity-45"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(209,196,180,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(209,196,180,0.35) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          {/* Top-left studio label */}
          <div className="relative z-10 mb-5 flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#666666] uppercase sm:text-[11px]">
              THE APPLICATION DEVELOPMENT STUDIO
            </span>
          </div>

          {/* Desktop & Tablet Horizontal 3D Platform */}
          <div className="relative z-10 hidden md:block">
            <div className="relative mx-auto pb-7 lg:pb-8">
              {/* 3D Architectural Platform Base */}
              <div
                aria-hidden="true"
                className="studio-platform-shadow pointer-events-none absolute inset-x-4 bottom-0 h-8 rounded-full bg-[#141414]/15 blur-xl"
              />
              <div
                aria-hidden="true"
                className="studio-platform pointer-events-none absolute inset-x-2 bottom-2 h-20 lg:h-24"
              >
                <svg
                  viewBox="0 0 1200 120"
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible"
                >
                  {/* Top surface */}
                  <polygon
                    points="38,10 1162,10 1192,72 8,72"
                    fill="#E4D6C5"
                  />
                  {/* Front surface */}
                  <polygon
                    points="8,72 1192,72 1192,102 8,102"
                    fill="#B9A48D"
                  />
                  {/* Side surface */}
                  <polygon
                    points="1162,10 1192,72 1192,102 1162,40"
                    fill="#9E8871"
                  />
                  {/* Thin orange dashed development path */}
                  <line
                    className="studio-dev-path"
                    x1="140"
                    y1="42"
                    x2="1060"
                    y2="42"
                    stroke="#F97316"
                    strokeWidth="2.5"
                    strokeDasharray="8 6"
                  />
                </svg>
              </div>

              {/* Four Equally Spaced Smartphone Stations */}
              <div className="relative z-10 grid grid-cols-4 items-end gap-4 px-4 lg:gap-8 lg:px-10">
                {STATIONS.map((station, idx) => {
                  const { Screen } = station;
                  return (
                    <div
                      key={station.id}
                      className="group relative flex flex-col items-center"
                    >
                      {/* Connecting Arrow to next station */}
                      {idx < STATIONS.length - 1 && (
                        <div
                          aria-hidden="true"
                          className={`station-arrow-${station.id} pointer-events-none absolute -right-4 top-[125px] z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#F97316]/70 bg-white p-1.5 text-[#F97316] shadow-sm md:flex lg:-right-6`}
                        >
                          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                        </div>
                      )}

                      {/* GSAP Entrance Wrapper */}
                      <div className={`station-phone-${station.id} relative`}>
                        {/* Independent Hover Wrapper */}
                        <div className="relative transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                          {/* Smartphone Frame */}
                          <div className="relative z-10 mx-auto h-[246px] w-[128px] rounded-[22px] border-[3px] border-[#141414] bg-[#141414] p-1 shadow-[0_14px_28px_rgba(20,20,20,0.16)] transition-all duration-300 group-hover:border-[#F97316]/80 group-hover:shadow-[0_20px_34px_rgba(20,20,20,0.22)] lg:h-[278px] lg:w-[144px]">
                            {/* Top speaker notch */}
                            <div className="mx-auto mb-1 h-1 w-7 rounded-full bg-neutral-700" />
                            {/* Screen */}
                            <div className="h-[calc(100%-8px)] w-full overflow-hidden rounded-[15px]">
                              <Screen />
                            </div>
                          </div>
                          {/* Contact shadow on platform top surface */}
                          <div
                            aria-hidden="true"
                            className="mx-auto -mt-1.5 h-3 w-28 rounded-full bg-[#141414]/25 blur-[3px] transition-all duration-300 group-hover:w-32 group-hover:bg-[#141414]/35"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Station Labels */}
            <div className="mt-3 grid grid-cols-4 gap-4 px-4 lg:gap-8 lg:px-10">
              {STATIONS.map((station) => (
                <div
                  key={station.id}
                  className={`station-label-${station.id} flex flex-col items-center text-center`}
                >
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase transition-colors duration-300 ${
                      station.isFinal
                        ? "bg-[#F97316] text-[#141414]"
                        : "bg-[#141414] text-white"
                    }`}
                  >
                    {station.stage}
                  </span>
                  <h3 className="mt-2 text-sm font-extrabold tracking-wide text-[#141414] uppercase">
                    {station.title}
                  </h3>
                  <p className="mt-0.5 max-w-[170px] text-xs leading-snug text-[#666666]">
                    {station.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Vertical Application Development Journey */}
          <div className="relative z-10 flex flex-col items-center gap-4 md:hidden">
            {STATIONS.map((station, idx) => {
              const { Screen } = station;
              return (
                <div key={station.id} className="flex w-full flex-col items-center">
                  <div className="flex w-full max-w-xs flex-col items-center rounded-xl border border-[#D1C4B4]/70 bg-[#F5F1EC]/80 p-4">
                    <div className="h-[236px] w-[124px] rounded-[20px] border-[3px] border-[#141414] bg-[#141414] p-1 shadow-md">
                      <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-neutral-700" />
                      <div className="h-[calc(100%-8px)] w-full overflow-hidden rounded-[14px]">
                        <Screen />
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col items-center text-center">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${
                          station.isFinal
                            ? "bg-[#F97316] text-[#141414]"
                            : "bg-[#141414] text-white"
                        }`}
                      >
                        {station.stage}
                      </span>
                      <h3 className="mt-1.5 text-sm font-extrabold tracking-wide text-[#141414] uppercase">
                        {station.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#666666]">
                        {station.description}
                      </p>
                    </div>
                  </div>

                  {idx < STATIONS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="my-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#F97316]/40 bg-white text-[#F97316]"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Course Information Strip */}
        <div className="hero-bottom-strip mt-6">
          <div className="h-px w-full bg-[#D1C4B4]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#666666]">
              <span className="text-[#F97316]">06 MONTHS</span> &middot;{" "}
              PRACTICAL LEARNING &middot; CROSS-PLATFORM DEVELOPMENT
            </p>
            <p className="text-[#F97316]">IMAGINE &middot; BUILD &middot; LAUNCH</p>
          </div>
        </div>
      </div>
    </section>
  );
}
