import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DSA_MODULES = [
  {
    number: "01",
    shortLabel: "01 — Fundamentals",
    title: "Programming Fundamentals",
    description:
      "Establish core programming logic, recursion patterns, and asymptotic complexity analysis.",
    topics: [
      "Variables & Data Types",
      "Conditions & Loops",
      "Functions & Recursion",
      "Time & Space Complexity",
    ],
  },
  {
    number: "02",
    shortLabel: "02 — Linear DS",
    title: "Linear Data Structures",
    description:
      "Organize sequential data in memory and master pointer-based and stack/queue operations.",
    topics: ["Arrays & Strings", "Linked Lists", "Stacks", "Queues"],
  },
  {
    number: "03",
    shortLabel: "03 — Sorting",
    title: "Searching & Sorting",
    description:
      "Compare classic and divide-and-conquer searching and sorting techniques by efficiency.",
    topics: [
      "Linear & Binary Search",
      "Bubble & Selection Sort",
      "Insertion Sort",
      "Merge & Quick Sort",
    ],
  },
  {
    number: "04",
    shortLabel: "04 — Non-Linear DS",
    title: "Non-Linear Structures",
    description:
      "Model hierarchical and networked relationships using trees, heaps, and graphs.",
    topics: ["Trees", "Binary Search Trees", "Heaps", "Graphs"],
  },
  {
    number: "05",
    shortLabel: "05 — Algorithms",
    title: "Advanced Algorithms",
    description:
      "Solve complex optimization and pathfinding problems using structured algorithmic paradigms.",
    topics: [
      "Greedy Algorithms",
      "Backtracking",
      "Dynamic Programming",
      "Graph Traversal",
    ],
  },
  {
    number: "06",
    shortLabel: "06 — Practice",
    title: "Practical Problem Solving",
    description:
      "Apply data structures and algorithms to real coding challenges and technical interviews.",
    topics: [
      "Coding Challenges",
      "Algorithm Optimization",
      "Practice Exercises",
      "Interview Preparation",
    ],
  },
];

export default function DSACurriculum() {
  const sectionRef = useRef(null);
  const panelContentRef = useRef(null);
  const switchTweenRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeModule = DSA_MODULES[activeIndex];
  const progressPct = ((activeIndex + 1) / DSA_MODULES.length) * 100;

  const handleSelectModule = (nextIdx) => {
    if (
      nextIdx === activeIndex ||
      nextIdx < 0 ||
      nextIdx >= DSA_MODULES.length
    ) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const el = panelContentRef.current;
    if (prefersReducedMotion || !el) {
      setActiveIndex(nextIdx);
      return;
    }

    if (switchTweenRef.current) {
      switchTweenRef.current.kill();
    }

    switchTweenRef.current = gsap.to(el, {
      opacity: 0,
      y: 8,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        setActiveIndex(nextIdx);
        switchTweenRef.current = gsap.fromTo(
          el,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.32,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      },
    });
  };

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const foundation = root.querySelector(".asm-foundation");
      const blueprint = root.querySelector(".asm-blueprint");
      const layers = root.querySelectorAll(".asm-layer");
      const panel = root.querySelector(".asm-panel");
      const nav = root.querySelector(".asm-nav");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (foundation) {
        tl.from(foundation, { y: 24, opacity: 0, duration: 0.65 }, 0);
      }
      if (blueprint) {
        tl.from(blueprint, { opacity: 0, duration: 0.55 }, 0.45);
      }
      if (layers.length) {
        const offsets = [
          { y: 24, x: 0 },
          { x: -24, y: 0 },
          { x: 24, y: 0 },
          { y: -24, x: 0 },
          { x: -24, y: 0 },
          { y: -24, x: 0 },
        ];
        layers.forEach((layer, idx) => {
          const off = offsets[idx] || { y: 16, x: 0 };
          tl.from(
            layer,
            {
              x: off.x,
              y: off.y,
              opacity: 0,
              duration: 0.55,
              clearProps: "opacity",
            },
            0.85 + idx * 0.28
          );
        });
      }
      if (panel) {
        tl.from(panel, { y: 18, opacity: 0, duration: 0.6 }, 2.2);
      }
      if (nav) {
        tl.from(nav, { y: 12, opacity: 0, duration: 0.45 }, 2.7);
      }
    }, sectionRef);

    return () => {
      if (switchTweenRef.current) switchTweenRef.current.kill();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="dsa-curriculum"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#F3F0E8] py-9 text-[#171717] lg:py-11"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">BUILD YOUR KNOWLEDGE, LAYER BY LAYER</span>
          <span className="text-[#666666]">04 / COURSE CURRICULUM</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#D6CBB9]" />

        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
            From Foundations.{" "}
            <span className="text-[#F47B20]">To Advanced Thinking.</span>
          </h2>
          <p className="mt-2 text-sm text-[#666666] sm:text-base">
            A structured learning journey from fundamental concepts to efficient
            algorithmic solutions.
          </p>
        </div>

        {/* Two-Column Assembly & Curriculum Panel */}
        <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.48fr_0.52fr] lg:gap-10">
          {/* Left Side — 3D Exploded Architectural Assembly */}
          <div className="relative flex flex-col items-center">
            <div
              aria-hidden="true"
              className="asm-blueprint pointer-events-none absolute inset-0 rounded-2xl opacity-45"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(214,203,185,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(214,203,185,0.45) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />

            <svg
              viewBox="0 0 420 380"
              className="relative z-10 h-auto w-full max-w-[420px]"
              role="img"
              aria-label="Exploded 3D Data Structure Assembly"
            >
              <text
                x="14"
                y="22"
                fill="#666666"
                fontSize="8.5"
                fontWeight="700"
                letterSpacing="1.6"
              >
                EXPLODED STRUCTURAL VIEW / 001
              </text>

              {/* Diamond Architectural Foundation */}
              <g className="asm-foundation">
                <ellipse cx="210" cy="356" rx="126" ry="12" fill="#171717" opacity="0.14" />
                <polygon points="210,294 334,322 210,350 86,322" fill="#E4D3B7" />
                <polygon points="86,322 210,350 210,366 86,338" fill="#D6C3A6" />
                <polygon points="334,322 210,350 210,366 334,338" fill="#8E7758" />
              </g>

              {/* Six Floating Architectural Layers (01 bottom -> 06 top) */}
              {DSA_MODULES.map((mod, idx) => {
                const isActive = idx === activeIndex;
                const y = 278 - idx * 42;
                const shiftX = isActive ? -14 : 0;

                const topFill = isActive ? "#FFB477" : "#F7ECD9";
                const leftFill = isActive ? "#F47B20" : "#D6C3A6";
                const rightFill = isActive ? "#BF5819" : "#A58C6C";

                return (
                  <g
                    key={mod.number}
                    onClick={() => handleSelectModule(idx)}
                    style={{
                      transform: `translateX(${shiftX}px)`,
                      transition: "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)",
                      cursor: "pointer",
                    }}
                    className="asm-layer"
                  >
                    {/* Top surface */}
                    <polygon
                      points={`210,${y - 22} 302,${y} 210,${y + 22} 118,${y}`}
                      fill={topFill}
                      className="transition-colors duration-300"
                    />
                    {/* Left surface */}
                    <polygon
                      points={`118,${y} 210,${y + 22} 210,${y + 33} 118,${y + 11}`}
                      fill={leftFill}
                      className="transition-colors duration-300"
                    />
                    {/* Right surface */}
                    <polygon
                      points={`302,${y} 210,${y + 22} 210,${y + 33} 302,${y + 11}`}
                      fill={rightFill}
                      className="transition-colors duration-300"
                    />
                    {/* Module Number */}
                    <text
                      x="210"
                      y={y + 4}
                      textAnchor="middle"
                      fill={isActive ? "#171717" : "#5C4D3A"}
                      fontSize="10"
                      fontWeight="800"
                    >
                      {mod.number}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Side — Matte-Black Curriculum Panel */}
          <div className="asm-panel flex min-h-[360px] flex-col justify-between rounded-xl bg-[#171717] p-6 text-white shadow-lg sm:p-7">
            <div ref={panelContentRef}>
              <div className="flex items-center justify-between text-[11px] font-bold tracking-[0.18em] uppercase">
                <span className="text-[#F47B20]">LEARNING MODULE</span>
                <span className="text-[#AAAAAA]">
                  <span className="text-white">{activeModule.number}</span> / 06
                </span>
              </div>

              {/* Thin orange progress indicator */}
              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[#F47B20] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-white">
                {activeModule.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#AAAAAA]">
                {activeModule.description}
              </p>

              <p className="mt-5 text-[10px] font-bold tracking-[0.18em] text-[#AAAAAA] uppercase">
                TOPICS COVERED
              </p>

              <div className="mt-2.5 divide-y divide-white/10 border-t border-white/10">
                {activeModule.topics.map((topic, idx) => (
                  <div
                    key={topic}
                    className="flex items-center justify-between py-2.5 text-sm text-neutral-200"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-bold text-[#F47B20]">
                        0{idx + 1}
                      </span>
                      <span>{topic}</span>
                    </div>
                    <Check className="h-4 w-4 text-[#F47B20]" />
                  </div>
                ))}
              </div>
            </div>

            {/* Previous & Next Arrows */}
            <div className="mt-5 flex items-center justify-end gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => handleSelectModule(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous module"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F47B20] hover:text-[#F47B20] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectModule(activeIndex + 1)}
                disabled={activeIndex === DSA_MODULES.length - 1}
                aria-label="Next module"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F47B20] hover:text-[#F47B20] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Module Navigation */}
        <div className="asm-nav mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {DSA_MODULES.map((mod, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={mod.number}
                type="button"
                onClick={() => handleSelectModule(idx)}
                aria-pressed={isActive}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B20] ${
                  isActive
                    ? "border-[#F47B20] bg-[#F47B20] text-white"
                    : "border-[#D6CBB9] bg-[#E4D3B7]/60 text-[#171717] hover:border-[#F47B20]"
                }`}
              >
                {mod.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Bottom Technical Labels */}
        <div className="mt-6">
          <div className="h-px w-full bg-[#D6CBB9]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#666666]">
              FIG. 04 / THE DATA STRUCTURE ASSEMBLY
            </p>
            <p className="text-[#F47B20]">LEARN &middot; BUILD &middot; MASTER</p>
          </div>
        </div>
      </div>
    </section>
  );
}
