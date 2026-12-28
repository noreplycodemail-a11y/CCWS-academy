import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PYTHON_MODULES = [
  {
    number: "01",
    shortTitle: "Fundamentals",
    title: "Python Fundamentals",
    description:
      "Build a rock-solid foundation in Python syntax, data types, and core input/output operations.",
    topics: [
      "Introduction to Python",
      "Variables and Data Types",
      "Operators and Expressions",
      "Input and Output",
    ],
    heightPx: 54,
  },
  {
    number: "02",
    shortTitle: "Control Flow",
    title: "Control Flow & Loops",
    description:
      "Direct program execution using conditional branching, iteration, and structured problem solving.",
    topics: [
      "Conditional Statements",
      "For and While Loops",
      "Break and Continue",
      "Logical Problem Solving",
    ],
    heightPx: 82,
  },
  {
    number: "03",
    shortTitle: "Data Structures",
    title: "Data Structures",
    description:
      "Organize, slice, and manipulate collections efficiently with Python's built-in data structures.",
    topics: [
      "Lists and Tuples",
      "Sets and Dictionaries",
      "Indexing and Slicing",
      "Data Manipulation",
    ],
    heightPx: 110,
  },
  {
    number: "04",
    shortTitle: "Functions",
    title: "Functions & Modules",
    description:
      "Write clean, reusable, and modular Python code using functions, packages, and standard libraries.",
    topics: [
      "Defining Functions",
      "Parameters and Return Values",
      "Built-in Functions",
      "Modules and Packages",
    ],
    heightPx: 138,
  },
  {
    number: "05",
    shortTitle: "OOP",
    title: "Object-Oriented Programming",
    description:
      "Model real-world systems using classes, constructors, inheritance, and clean encapsulation.",
    topics: [
      "Classes and Objects",
      "Constructors",
      "Inheritance",
      "Encapsulation",
    ],
    heightPx: 166,
  },
  {
    number: "06",
    shortTitle: "Practical",
    title: "Practical Programming",
    description:
      "Apply everything to file handling, exception safety, debugging, and real-world Python projects.",
    topics: [
      "File Handling",
      "Exception Handling",
      "Debugging and Testing",
      "Practical Python Projects",
    ],
    heightPx: 194,
  },
];

export default function PythonCurriculum() {
  const sectionRef = useRef(null);
  const detailsRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeModule = PYTHON_MODULES[activeIndex];

  useEffect(() => {
    const el = detailsRef.current;
    if (!el) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.35,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );
    return () => tween.kill();
  }, [activeIndex]);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const headers = root.querySelectorAll(".py-curr-header");
      const canvas = root.querySelector(".py-curr-canvas");
      const stepBodies = root.querySelectorAll(".py-step-body");
      const stepLabels = root.querySelectorAll(".py-step-label");
      const selector = root.querySelector(".py-curr-selector");
      const panel = root.querySelector(".py-curr-panel");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (headers.length) {
        tl.from(headers, { y: 12, opacity: 0, stagger: 0.08, duration: 0.45 }, 0);
      }
      if (canvas) {
        tl.from(canvas, { opacity: 0, y: 14, duration: 0.5 }, 0.3);
      }

      // Sequentially rise each step from ground height (40px) to its target height
      stepBodies.forEach((body, idx) => {
        const targetH = PYTHON_MODULES[idx]?.heightPx || 60;
        const startAt = 0.75 + idx * 0.48;
        tl.fromTo(
          body,
          { height: 40, opacity: 0.4 },
          { height: targetH, opacity: 1, duration: 0.55, ease: "power2.out" },
          startAt
        );
        if (stepLabels[idx]) {
          tl.from(
            stepLabels[idx],
            { y: 8, opacity: 0, duration: 0.35 },
            startAt + 0.25
          );
        }
      });

      if (selector) {
        tl.from(selector, { y: 10, opacity: 0, duration: 0.4 }, 3.6);
      }
      if (panel) {
        tl.from(panel, { y: 14, opacity: 0, duration: 0.45 }, 3.8);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="python-curriculum"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#F3F0E8] py-9 text-[#171717] lg:py-11"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Editorial Header */}
        <div className="py-curr-header flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">ONE STEP CLOSER TO MASTERY</span>
          <span className="text-[#666666]">04 / COURSE CURRICULUM</span>
        </div>
        <div className="py-curr-header mt-3 h-px w-full bg-[#D1C4B4]" />

        {/* Centered Heading */}
        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h2 className="py-curr-header text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
            Start with the Basics.{" "}
            <span className="text-[#F47B20]">Rise with Every Line.</span>
          </h2>
          <p className="py-curr-header mt-2 text-sm text-[#666666] sm:text-base">
            A step-by-step learning journey designed to turn curiosity into
            programming confidence.
          </p>
        </div>

        {/* Technical Canvas — 3D Learning Staircase */}
        <div
          className="py-curr-canvas relative mt-6 overflow-hidden rounded-2xl border border-[#D8CCBD] bg-[#EFE9DE] px-4 pt-8 pb-5 sm:px-8 lg:px-10"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(23,23,23,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        >
          {/* Desktop / Tablet 6-Step Ascending 3D Staircase */}
          <div className="relative hidden items-end justify-between gap-3 border-b border-[#C8B699] pb-1 md:grid md:grid-cols-6 lg:gap-5">
            {PYTHON_MODULES.map((mod, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={mod.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className="group flex flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B20]"
                >
                  {/* Floating Module Name + Dashed Connector */}
                  <div className="py-step-label mb-2 flex flex-col items-center">
                    <span
                      className={`text-[10px] font-bold tracking-[0.12em] uppercase transition-colors ${
                        isActive
                          ? "text-[#F47B20]"
                          : "text-[#171717] group-hover:text-[#F47B20]"
                      }`}
                    >
                      {mod.shortTitle}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`mt-1 h-4 w-px border-l border-dashed transition-colors ${
                        isActive ? "border-[#F47B20]" : "border-[#A58F70]"
                      }`}
                    />
                  </div>

                  {/* 3D Step Block */}
                  <div className="relative w-full transition-transform duration-300 group-hover:-translate-y-1">
                    {/* Top Surface */}
                    <div
                      className={`relative z-20 mx-1 flex h-7 items-center justify-center rounded-t-sm border-t transition-colors duration-300 ${
                        isActive
                          ? "border-[#FF9D4D] bg-[#F47B20] text-white"
                          : "border-[#F2E6D2] bg-[#E4D5BD] text-[#171717]"
                      }`}
                    >
                      <span className="text-[11px] font-extrabold tracking-wider">
                        {mod.number}
                      </span>
                    </div>

                    {/* Front & Side Surfaces */}
                    <div
                      className="py-step-body relative flex w-full items-end justify-center shadow-md transition-colors duration-300"
                      style={{
                        height: `${mod.heightPx}px`,
                        backgroundColor: isActive ? "#D96516" : "#C8B699",
                      }}
                    >
                      {/* Right Side 3D Depth Strip */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-y-0 right-0 w-2.5 transition-colors duration-300"
                        style={{
                          backgroundColor: isActive ? "#B44F0D" : "#A58F70",
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile Compact Staircase */}
          <div className="grid grid-cols-3 gap-2.5 md:hidden">
            {PYTHON_MODULES.map((mod, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={mod.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`flex flex-col items-center rounded-lg border px-2 py-2.5 text-center transition-colors ${
                    isActive
                      ? "border-[#F47B20] bg-[#F47B20] text-white"
                      : "border-[#C8B699] bg-[#E4D5BD] text-[#171717]"
                  }`}
                >
                  <span className="text-xs font-extrabold">{mod.number}</span>
                  <span className="mt-0.5 text-[10px] font-semibold">
                    {mod.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Module Selector */}
        <div className="py-curr-selector mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {PYTHON_MODULES.map((mod, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={mod.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-lg border px-3 py-2 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F47B20] ${
                  isActive
                    ? "border-[#171717] bg-[#171717] text-white"
                    : "border-[#D8CCBD] bg-white/60 text-[#171717] hover:border-[#F47B20]"
                }`}
              >
                <span
                  className={`block text-[10px] font-bold tracking-wider ${
                    isActive ? "text-[#F47B20]" : "text-[#666666]"
                  }`}
                >
                  MODULE {mod.number}
                </span>
                <span className="mt-0.5 block truncate text-xs font-bold">
                  {mod.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Matte-Black Curriculum Details Panel */}
        <div className="py-curr-panel mt-4 rounded-2xl bg-[#171717] p-6 text-white shadow-lg sm:p-7">
          <div
            ref={detailsRef}
            className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.45fr_0.55fr] lg:gap-10"
          >
            {/* Left Side */}
            <div>
              <span className="inline-block rounded-full bg-[#F47B20]/15 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#F47B20] uppercase">
                MODULE {activeModule.number}
              </span>
              <h3 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white">
                {activeModule.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                {activeModule.description}
              </p>
            </div>

            {/* Right Side: 4 Topics */}
            <div className="divide-y divide-white/10 border-t border-white/10 lg:border-t-0">
              {activeModule.topics.map((topic, idx) => (
                <div
                  key={topic}
                  className="flex items-center gap-3 py-2.5 text-sm text-neutral-200"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F47B20] text-[10px] font-extrabold text-white">
                    0{idx + 1}
                  </span>
                  <span className="font-medium">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
