import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function CppLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#00599C" />
      <text
        x="24"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="12"
        fontWeight="800"
        fontFamily="sans-serif"
      >
        C++
      </text>
    </svg>
  );
}

function JavaLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <path
        d="M18 32C14 33.5 22 36 30 34.5C27 37 15 37 14 34C13.5 32.5 16 31.5 18 32Z"
        fill="#5382A1"
      />
      <path
        d="M17 26C17 26 28 28 31 24.5C29 28.5 17 28 17 26Z"
        fill="#5382A1"
      />
      <path
        d="M26 10C29 14 21 17 23 22C20 19 23 14 26 10Z"
        fill="#E76F00"
      />
      <path
        d="M21 14C23 17 18 19 19 23C16.5 20.5 19 16.5 21 14Z"
        fill="#E76F00"
      />
    </svg>
  );
}

function PythonLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <path
        d="M23.8 5C13.5 5 14.2 9.4 14.2 9.4V14H24V15.4H10.3S5 14.7 5 25.1C5 35.5 10.7 35 10.7 35H14.1V30.2S13.9 24.5 19.7 24.5H29.4S34.9 24.6 34.9 19.2V10.3S35.7 5 23.8 5ZM18.4 8.1A1.8 1.8 0 1 1 18.4 11.7A1.8 1.8 0 1 1 18.4 8.1Z"
        fill="#3776AB"
      />
      <path
        d="M24.2 43C34.5 43 33.8 38.6 33.8 38.6V34H24V32.6H37.7S43 33.3 43 22.9C43 12.5 37.3 13 37.3 13H33.9V17.8S34.1 23.5 28.3 23.5H18.6S13.1 23.4 13.1 28.8V37.7S12.3 43 24.2 43ZM29.6 39.9A1.8 1.8 0 1 1 29.6 36.3A1.8 1.8 0 1 1 29.6 39.9Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function VSCodeLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <path
        d="M34 6L16 22.5L9 17L5 19.5V28.5L9 31L16 25.5L34 42L43 37.5V10.5L34 6Z"
        fill="#007ACC"
      />
    </svg>
  );
}

function LeetCodeLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" aria-hidden="true">
      <path
        d="M28 10L14 24L28 38"
        stroke="#FFA116"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 24H37"
        stroke="#171717"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GitHubLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24 6C14 6 6 14 6 24C6 32 11.2 38.7 18.3 41.1C19.2 41.3 19.5 40.7 19.5 40.2V37C14.5 38.1 13.5 34.6 13.5 34.6C12.7 32.5 11.5 32 11.5 32C9.9 30.9 11.6 30.9 11.6 30.9C13.4 31 14.4 32.8 14.4 32.8C16 35.5 18.6 34.7 19.6 34.3C19.8 33.1 20.2 32.3 20.7 31.9C16.7 31.5 12.5 29.9 12.5 23C12.5 21 13.2 19.4 14.4 18.1C14.2 17.6 13.6 15.8 14.6 13.3C14.6 13.3 16.1 12.8 19.5 15.1C20.9 14.7 22.5 14.5 24 14.5C25.5 14.5 27.1 14.7 28.5 15.1C31.9 12.8 33.4 13.3 33.4 13.3C34.4 15.8 33.8 17.6 33.6 18.1C34.8 19.4 35.5 21 35.5 23C35.5 29.9 31.3 31.4 27.3 31.9C27.9 32.4 28.5 33.5 28.5 35.2V40.2C28.5 40.7 28.8 41.3 29.7 41.1C36.8 38.7 42 32 42 24C42 14 34 6 24 6Z"
        fill="#171717"
      />
    </svg>
  );
}

const DSA_TOOLS = [
  {
    id: "cpp",
    name: "C++",
    side: "left",
    role: "High-performance systems language ideal for mastering pointers, STL containers, and competitive algorithms.",
    Logo: CppLogo,
  },
  {
    id: "java",
    name: "Java",
    side: "left",
    role: "Object-oriented language widely used in enterprise backend engineering and structured DSA interviews.",
    Logo: JavaLogo,
  },
  {
    id: "python",
    name: "Python",
    side: "left",
    role: "Clean, expressive syntax that lets you focus directly on algorithmic logic and rapid prototyping.",
    Logo: PythonLogo,
  },
  {
    id: "vscode",
    name: "Visual Studio Code",
    side: "right",
    role: "Lightweight, extensible code editor for writing, debugging, and testing algorithmic solutions.",
    Logo: VSCodeLogo,
  },
  {
    id: "leetcode",
    name: "LeetCode",
    side: "right",
    role: "Structured coding platform for practicing curated DSA problems and optimizing time complexity.",
    Logo: LeetCodeLogo,
  },
  {
    id: "github",
    name: "GitHub",
    side: "right",
    role: "Version control platform to organize your DSA solutions, track progress, and build a coding portfolio.",
    Logo: GitHubLogo,
  },
];

const BINARY_SEARCH_LINES = [
  { num: "01", code: "int binarySearch(vector<int>& a, int t) {", accent: false },
  { num: "02", code: "  int l = 0, r = a.size() - 1;", accent: false },
  { num: "03", code: "  while (l <= r) {", accent: true },
  { num: "04", code: "    int mid = l + (r - l) / 2;", accent: false },
  { num: "05", code: "    if (a[mid] == t) return mid;", accent: true },
  { num: "06", code: "    if (a[mid] < t) l = mid + 1;", accent: false },
  { num: "07", code: "    else r = mid - 1;", accent: false },
  { num: "08", code: "  }", accent: false },
  { num: "09", code: "  return -1;", accent: true },
  { num: "10", code: "}", accent: false },
];

export default function DSATools() {
  const sectionRef = useRef(null);
  const infoRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTool = DSA_TOOLS[activeIndex];
  const ActiveLogo = activeTool.Logo;
  const leftTools = DSA_TOOLS.slice(0, 3);
  const rightTools = DSA_TOOLS.slice(3, 6);

  const handleSelect = (idx) => {
    setActiveIndex(idx);
    const el = infoRef.current;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el && !prefersReducedMotion) {
      gsap.fromTo(
        el,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
  };

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const foundation = root.querySelector(".ws-foundation");
      const monitor = root.querySelector(".ws-monitor");
      const leftPedestals = root.querySelectorAll(".ws-ped-left");
      const rightPedestals = root.querySelectorAll(".ws-ped-right");
      const codeLines = root.querySelectorAll(".ws-code-line");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (foundation) {
        tl.from(foundation, { y: 20, opacity: 0, duration: 0.65 }, 0);
      }
      if (monitor) {
        tl.from(monitor, { y: 24, opacity: 0, duration: 0.8 }, 0.45);
      }
      if (leftPedestals.length) {
        tl.from(
          leftPedestals,
          { x: -24, opacity: 0, stagger: 0.16, duration: 0.55, clearProps: "transform,opacity" },
          1.0
        );
      }
      if (rightPedestals.length) {
        tl.from(
          rightPedestals,
          { x: 24, opacity: 0, stagger: 0.16, duration: 0.55, clearProps: "transform,opacity" },
          1.0
        );
      }
      if (codeLines.length) {
        tl.from(
          codeLines,
          { opacity: 0, x: -6, stagger: 0.08, duration: 0.25 },
          1.8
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
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">EQUIPPED FOR BETTER PROBLEM SOLVING</span>
          <span className="text-[#777777]">05 / TOOLS &amp; TECHNOLOGIES</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#D6CBB9]" />

        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
            The Right Tools.{" "}
            <span className="text-[#F47B20]">The Smarter Approach.</span>
          </h2>
          <p className="mt-2 text-sm text-[#777777] sm:text-base">
            Explore the languages, development tools and coding platforms that
            support your problem-solving journey.
          </p>
        </div>

        {/* Main Architectural Workstation */}
        <div className="relative mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.26fr_0.48fr_0.26fr]">
          {/* Left-Side Programming Languages */}
          <div className="order-2 grid grid-cols-3 gap-3 lg:order-1 lg:grid-cols-1 lg:gap-4">
            {leftTools.map((tool, idx) => {
              const { Logo } = tool;
              const isSelected = activeIndex === idx;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  aria-pressed={isSelected}
                  className={`ws-ped-left group flex flex-col items-center rounded-xl border p-3 text-center transition-all duration-300 lg:flex-row lg:gap-3.5 lg:text-left ${
                    isSelected
                      ? "-translate-y-1 border-[#F47B20] bg-[#F47B20] text-white shadow-md"
                      : "border-[#D6CBB9] bg-[#F3F0E8] text-[#171717] hover:-translate-y-0.5 hover:border-[#F47B20]"
                  }`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                    <Logo />
                  </span>
                  <span className="mt-1.5 text-xs font-extrabold lg:mt-0 lg:text-sm">
                    {tool.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center 3D Workstation */}
          <div className="order-1 flex flex-col items-center lg:order-2">
            <div className="w-full max-w-[460px]">
              <div className="mb-2 flex justify-between text-[9px] font-bold tracking-[0.16em] text-[#777777] uppercase">
                <span>DEVELOPMENT ENVIRONMENT / 001</span>
                <span>THE ALGORITHM WORKSTATION</span>
              </div>

              {/* Monitor Frame */}
              <div className="ws-monitor relative rounded-xl border-4 border-[#D6C3A6] bg-[#171717] p-3.5 shadow-[0_20px_40px_rgba(23,23,23,0.18)]">
                {/* Editor Top Bar */}
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                  </div>
                  <span className="font-mono text-[10px] text-[#AAAAAA]">
                    algorithm.cpp
                  </span>
                </div>

                {/* Binary Search Code */}
                <div className="space-y-0.5 font-mono text-[10.5px] leading-relaxed sm:text-[11px]">
                  {BINARY_SEARCH_LINES.map((line) => (
                    <div
                      key={line.num}
                      className="ws-code-line flex items-center gap-3"
                    >
                      <span className="w-4 select-none text-right text-white/30">
                        {line.num}
                      </span>
                      <code
                        className={
                          line.accent ? "text-[#F47B20]" : "text-neutral-200"
                        }
                      >
                        {line.code}
                      </code>
                    </div>
                  ))}
                </div>
              </div>

              {/* Monitor Stand & Architectural Foundation */}
              <div className="ws-foundation flex flex-col items-center">
                <div className="h-5 w-12 bg-[#A58C6C]" />
                <div className="h-2.5 w-28 rounded-t-sm bg-[#D6C3A6]" />
                <div className="mt-2 flex h-9 w-full items-center justify-between rounded-b-lg border-t-2 border-[#F8ECD8] bg-[#E4D3B7] px-5 shadow-md">
                  <span className="text-[9px] font-bold tracking-[0.18em] text-[#5C4D3A] uppercase">
                    ENGINEERED FOR LOGIC
                  </span>
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-2 w-12 rounded-sm bg-[#A58C6C]" />
                    <span className="h-2 w-3 rounded-full bg-[#8E7758]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right-Side Development Tools */}
          <div className="order-3 grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
            {rightTools.map((tool, idx) => {
              const { Logo } = tool;
              const isSelected = activeIndex === idx + 3;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleSelect(idx + 3)}
                  aria-pressed={isSelected}
                  className={`ws-ped-right group flex flex-col items-center rounded-xl border p-3 text-center transition-all duration-300 lg:flex-row lg:gap-3.5 lg:text-left ${
                    isSelected
                      ? "-translate-y-1 border-[#F47B20] bg-[#F47B20] text-white shadow-md"
                      : "border-[#D6CBB9] bg-[#F3F0E8] text-[#171717] hover:-translate-y-0.5 hover:border-[#F47B20]"
                  }`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
                    <Logo />
                  </span>
                  <span className="mt-1.5 text-xs font-extrabold lg:mt-0 lg:text-sm">
                    {tool.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Ivory Information Strip */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#D6CBB9] bg-[#F3F0E8] px-5 py-3.5 sm:flex-row sm:items-center">
          <div ref={infoRef} className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm">
              <ActiveLogo />
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-[#171717] sm:text-base">
                {activeTool.name}
              </h3>
              <p className="text-xs text-[#777777] sm:text-sm">
                {activeTool.role}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleSelect((activeIndex + 1) % DSA_TOOLS.length)}
            aria-label="Next technology"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D6CBB9] bg-white text-[#171717] transition-colors hover:border-[#F47B20] hover:text-[#F47B20]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Three Open Editorial Columns */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="border-t border-[#D6CBB9] pt-3">
            <span className="text-[10px] font-bold tracking-[0.16em] text-[#F47B20] uppercase">
              01 / Programming
            </span>
            <p className="mt-1 text-sm font-bold text-[#171717]">
              C++, Java, Python
            </p>
          </div>
          <div className="border-t border-[#D6CBB9] pt-3">
            <span className="text-[10px] font-bold tracking-[0.16em] text-[#F47B20] uppercase">
              02 / Code &amp; Build
            </span>
            <p className="mt-1 text-sm font-bold text-[#171717]">
              Visual Studio Code
            </p>
          </div>
          <div className="border-t border-[#D6CBB9] pt-3">
            <span className="text-[10px] font-bold tracking-[0.16em] text-[#F47B20] uppercase">
              03 / Solve &amp; Improve
            </span>
            <p className="mt-1 text-sm font-bold text-[#171717]">
              LeetCode, GitHub
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
