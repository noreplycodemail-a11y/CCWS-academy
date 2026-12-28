import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const LAB_CORES = [
  {
    id: "core-01",
    label: "CORE / 01",
    heading: "45 Days",
    subheading: "Structured Learning",
    description: "A focused journey through Python programming fundamentals.",
    side: "left",
    input: "days = 45",
    process: "print(days)",
    output: "45",
  },
  {
    id: "core-02",
    label: "CORE / 02",
    heading: "Start From Zero",
    subheading: "Beginner Friendly",
    description: "Build programming confidence from the fundamentals.",
    side: "left",
    input: 'name = "Developer"',
    process: 'print("Hello", name)',
    output: "Hello Developer",
  },
  {
    id: "core-03",
    label: "CORE / 03",
    heading: "Write Real Code",
    subheading: "Practical Learning",
    description: "Develop skills through hands-on coding and execution.",
    side: "right",
    input: "numbers = [2, 4, 6]",
    process: "print(sum(numbers))",
    output: "12",
  },
  {
    id: "core-04",
    label: "CORE / 04",
    heading: "Think Logically",
    subheading: "Problem Solving",
    description: "Learn to break complex problems into simple solutions.",
    side: "right",
    input: "number = 10",
    process: "print(number % 2 == 0)",
    output: "True",
  },
];

function EditorialHighlight({ item, isActive, onSelect, innerRef }) {
  const isLeft = item.side === "left";

  return (
    <button
      ref={innerRef}
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`py-lab-highlight group relative w-full border-b pb-3.5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B20] ${
        isActive
          ? "border-[#F47B20]"
          : "border-[#2A2A2A] hover:border-[#F47B20]/60"
      }`}
    >
      {/* Inner-edge connection dot (desktop) */}
      <span
        aria-hidden="true"
        className={`hidden h-2.5 w-2.5 rounded-full border-2 border-[#F47B20] transition-all duration-300 lg:absolute lg:top-3 lg:block ${
          isLeft ? "-right-3" : "-left-3"
        } ${
          isActive
            ? "scale-110 bg-[#F47B20]"
            : "bg-[#141414] group-hover:bg-[#F47B20]/70"
        }`}
      />

      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-bold tracking-[0.18em] text-[#F47B20] uppercase">
          {item.label}
        </span>
      </div>

      <h3 className="mt-1.5 text-[22px] font-extrabold leading-tight tracking-tight text-[#F5F2EB] sm:text-2xl">
        {item.heading}
      </h3>
      <p className="mt-0.5 text-sm font-semibold text-[#D8CBB7] sm:text-[15px]">
        {item.subheading}
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-[#A3A3A3] sm:text-sm">
        {item.description}
      </p>
    </button>
  );
}

export default function PythonHighlights() {
  const sectionRef = useRef(null);
  const labGridRef = useRef(null);
  const machineBoxRef = useRef(null);
  const highlightRefs = useRef([]);
  const displayRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [connectorPaths, setConnectorPaths] = useState([]);

  const activeCore = LAB_CORES[activeIndex];
  const leftCores = LAB_CORES.slice(0, 2);
  const rightCores = LAB_CORES.slice(2, 4);

  const updateConnectors = useCallback(() => {
    const grid = labGridRef.current;
    const machine = machineBoxRef.current;
    if (!grid || !machine) return;

    const gRect = grid.getBoundingClientRect();
    const mRect = machine.getBoundingClientRect();
    if (!gRect.width || !mRect.width) return;

    const mLeft = mRect.left - gRect.left;
    const mRight = mRect.right - gRect.left;
    const mTopY = mRect.top - gRect.top + mRect.height * 0.34;
    const mBotY = mRect.top - gRect.top + mRect.height * 0.66;

    const next = LAB_CORES.map((core, idx) => {
      const el = highlightRefs.current[idx];
      if (!el) return null;
      const hRect = el.getBoundingClientRect();
      const hy = hRect.top - gRect.top + 16;
      const targetY = idx % 2 === 0 ? mTopY : mBotY;

      if (core.side === "left") {
        const sx = hRect.right - gRect.left + 12;
        const mx = sx + Math.max(16, (mLeft - sx) * 0.45);
        return {
          id: core.id,
          d: `M${sx} ${hy} H${mx} L${mLeft} ${targetY}`,
        };
      }
      const sx = hRect.left - gRect.left - 12;
      const mx = sx - Math.max(16, (sx - mRight) * 0.45);
      return {
        id: core.id,
        d: `M${sx} ${hy} H${mx} L${mRight} ${targetY}`,
      };
    }).filter(Boolean);

    setConnectorPaths(next);
  }, []);

  useEffect(() => {
    updateConnectors();
    const grid = labGridRef.current;
    if (!grid || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(updateConnectors);
    observer.observe(grid);
    window.addEventListener("resize", updateConnectors);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateConnectors);
    };
  }, [updateConnectors]);

  // Auto-cycle every 5s when in viewport and not paused
  useEffect(() => {
    if (!inView || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LAB_CORES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [inView, isPaused]);

  // Sequential display execution animation on active highlight change
  useEffect(() => {
    const el = displayRef.current;
    if (!el) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const inputEl = el.querySelector(".py-stage-input");
    const arrow1 = el.querySelector(".py-stage-arrow-1");
    const processEl = el.querySelector(".py-stage-process");
    const arrow2 = el.querySelector(".py-stage-arrow-2");
    const outputEl = el.querySelector(".py-stage-output");

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    if (inputEl) {
      tl.fromTo(
        inputEl,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.45, clearProps: "transform,opacity" },
        0
      );
    }
    if (arrow1) {
      tl.fromTo(arrow1, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.3 }, 0.4);
    }
    if (processEl) {
      tl.fromTo(
        processEl,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.45, clearProps: "transform,opacity" },
        0.65
      );
    }
    if (arrow2) {
      tl.fromTo(arrow2, { opacity: 0, y: -4 }, { opacity: 1, y: 0, duration: 0.3 }, 1.1);
    }
    if (outputEl) {
      tl.fromTo(
        outputEl,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.5, clearProps: "transform,opacity" },
        1.35
      );
    }

    return () => tl.kill();
  }, [activeIndex]);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const headerEls = root.querySelectorAll(".py-lab-header");
      const platform = root.querySelector(".py-lab-platform");
      const machine = root.querySelector(".py-lab-machine");
      const machineFloat = root.querySelector(".py-lab-machine-float");
      const display = root.querySelector(".py-lab-display");
      const blueprints = root.querySelectorAll(".py-lab-blueprint");
      const connectors = root.querySelectorAll(".py-lab-connector");
      const highlights = root.querySelectorAll(".py-lab-highlight");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
          onEnter: () => setInView(true),
        },
        defaults: { ease: "power2.out" },
      });

      if (headerEls.length) {
        tl.from(headerEls, { y: 12, opacity: 0, stagger: 0.08, duration: 0.45 }, 0);
      }
      if (platform) {
        tl.from(platform, { y: 20, opacity: 0, scale: 0.95, duration: 0.55 }, 0.35);
      }
      if (machine) {
        tl.from(machine, { y: 26, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.65);
      }
      if (display) {
        tl.from(display, { opacity: 0, duration: 0.45 }, 1.2);
      }
      if (blueprints.length) {
        tl.from(blueprints, { opacity: 0, scale: 0.92, duration: 0.6, stagger: 0.1 }, 1.35);
      }
      if (connectors.length) {
        tl.from(
          connectors,
          { strokeDasharray: 280, strokeDashoffset: 280, duration: 0.65, stagger: 0.1 },
          1.55
        );
      }
      if (highlights.length) {
        tl.from(
          highlights,
          { y: 14, opacity: 0, stagger: 0.12, duration: 0.45, clearProps: "transform,opacity" },
          1.85
        );
      }
      if (machineFloat) {
        tl.to(
          machineFloat,
          { y: -5, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut" },
          2.7
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative overflow-hidden bg-[#141414] py-8 text-[#F5F2EB] lg:py-9"
    >
      {/* Clearly visible subtle technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      <div className="relative z-10 mx-auto w-[92%] max-w-[1440px]">
        {/* Editorial Header */}
        <div className="py-lab-header flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">ENGINEERED FOR LOGICAL THINKING</span>
          <span className="text-[#A3A3A3]">02 / COURSE HIGHLIGHTS</span>
        </div>
        <div className="py-lab-header mt-3 h-px w-full bg-[#292929]" />

        {/* Centered Heading */}
        <div className="mx-auto mt-5 max-w-2xl text-center">
          <h2 className="py-lab-header text-3xl font-extrabold tracking-tight text-[#F5F2EB] sm:text-4xl">
            Think Smarter. <span className="text-[#F47B20]">Code Better.</span>
          </h2>
          <p className="py-lab-header mt-2 text-sm text-[#A3A3A3]">
            Build the logic, confidence and practical skills to turn ideas into
            working programs.
          </p>
        </div>

        {/* Main 3-Column Laboratory */}
        <div
          ref={labGridRef}
          className="relative mt-6 grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.88fr_1.14fr_0.88fr] lg:gap-10"
        >
          {/* Responsive Desktop Connector Lines */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block"
            fill="none"
          >
            {connectorPaths.map((conn) => {
              const isActive = activeCore.id === conn.id;
              return (
                <path
                  key={conn.id}
                  d={conn.d}
                  strokeWidth={isActive ? "1.8" : "1.3"}
                  strokeDasharray="5 5"
                  className={`py-lab-connector transition-colors duration-300 ${
                    isActive ? "stroke-[#F47B20]" : "stroke-[#F47B20]/30"
                  }`}
                />
              );
            })}
          </svg>

          {/* Left Column */}
          <div className="order-2 relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
            {leftCores.map((item, idx) => (
              <EditorialHighlight
                key={item.id}
                item={item}
                isActive={activeIndex === idx}
                onSelect={() => setActiveIndex(idx)}
                innerRef={(el) => {
                  highlightRefs.current[idx] = el;
                }}
              />
            ))}
          </div>

          {/* Center Column: 3D Python Logic Laboratory Machine */}
          <div className="order-1 relative z-10 flex flex-col items-center justify-center lg:order-2">
            {/* Concentric blueprint circles & alignment guides */}
            <div
              aria-hidden="true"
              className="py-lab-blueprint pointer-events-none absolute h-72 w-72 rounded-full border border-[#292929]"
            />
            <div
              aria-hidden="true"
              className="py-lab-blueprint pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-[#333333]"
            />

            <div
              ref={machineBoxRef}
              className="py-lab-machine-float relative z-10 w-full max-w-[340px]"
            >
              {/* 3D Machine Body */}
              <div className="py-lab-machine relative">
                {/* Subtle Top Beveled Surface */}
                <div
                  aria-hidden="true"
                  className="mx-1.5 h-2.5 rounded-t-lg border-x border-t border-[#444444] bg-[#2F2F2F]"
                />

                <div className="relative rounded-xl border-2 border-[#3A3A3A] bg-[#242424] p-3.5 shadow-[0_24px_45px_rgba(0,0,0,0.6)]">
                  {/* Visible Right-Side Metallic Panel with Ventilation Slots */}
                  <div
                    aria-hidden="true"
                    className="absolute -right-2.5 top-2.5 bottom-2.5 flex w-2.5 flex-col justify-center gap-1.5 rounded-r-md border-y border-r border-[#3A3A3A] bg-[#1A1A1A] px-0.5"
                  >
                    <span className="h-2.5 w-full rounded-full bg-[#0F0F0F]" />
                    <span className="h-2.5 w-full rounded-full bg-[#0F0F0F]" />
                    <span className="h-2.5 w-full rounded-full bg-[#0F0F0F]" />
                  </div>

                  {/* Corner Metallic Screws */}
                  <span aria-hidden="true" className="absolute left-2 top-2 h-1.5 w-1.5 rounded-full bg-[#555555]" />
                  <span aria-hidden="true" className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#555555]" />
                  <span aria-hidden="true" className="absolute bottom-2 left-2 h-1.5 w-1.5 rounded-full bg-[#555555]" />
                  <span aria-hidden="true" className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-[#555555]" />

                  {/* Top Machine Header */}
                  <div className="mb-2.5 flex items-center justify-between border-b border-[#333333] px-2 pb-2">
                    <span className="text-[9px] font-bold tracking-[0.18em] text-[#D8CBB7] uppercase">
                      PYTHON / CORE SYSTEM
                    </span>
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
                      <span className="text-[8px] font-semibold tracking-wider text-[#A3A3A3]">
                        RUN
                      </span>
                    </div>
                  </div>

                  {/* Recessed Digital Display */}
                  <div
                    ref={displayRef}
                    className="py-lab-display rounded-lg border border-[#F47B20]/40 bg-[#101010] p-3 font-mono text-xs shadow-[inset_0_2px_10px_rgba(0,0,0,0.85)]"
                  >
                    {/* Stage 01 — INPUT */}
                    <div className="py-stage-input rounded bg-[#181818] px-2.5 py-1.5">
                      <span className="block text-[8px] font-bold tracking-[0.16em] text-[#A3A3A3] uppercase">
                        STAGE 01 — INPUT
                      </span>
                      <code className="mt-0.5 block text-[11px] text-sky-300">
                        {activeCore.input}
                      </code>
                    </div>

                    <div className="py-stage-arrow-1 my-1 flex justify-center text-[#F47B20]">
                      <ArrowDown className="h-3 w-3" />
                    </div>

                    {/* Stage 02 — PROCESS */}
                    <div className="py-stage-process rounded bg-[#181818] px-2.5 py-1.5">
                      <span className="block text-[8px] font-bold tracking-[0.16em] text-[#A3A3A3] uppercase">
                        STAGE 02 — PROCESS
                      </span>
                      <code className="mt-0.5 block text-[11px] text-[#F47B20]">
                        {activeCore.process}
                      </code>
                    </div>

                    <div className="py-stage-arrow-2 my-1 flex justify-center text-[#F47B20]">
                      <ArrowDown className="h-3 w-3" />
                    </div>

                    {/* Stage 03 — OUTPUT */}
                    <div className="py-stage-output flex items-center justify-between rounded bg-emerald-500/10 px-2.5 py-1.5">
                      <div>
                        <span className="block text-[8px] font-bold tracking-[0.16em] text-emerald-400 uppercase">
                          STAGE 03 — OUTPUT
                        </span>
                        <code className="mt-0.5 block text-[11px] font-semibold text-white">
                          {activeCore.output}
                        </code>
                      </div>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3D Champagne Beige Architectural Platform */}
              <div className="py-lab-platform relative mx-auto -mt-1 w-[106%] -translate-x-[3%]">
                {/* Top Surface */}
                <div className="mx-2 h-3 rounded-t-sm border-t border-[#F47B20]/45 bg-[#E6DAC8]" />
                {/* Front Surface */}
                <div className="flex h-8 items-center justify-center rounded-b-lg border-b border-[#B9A48D] bg-[#D8CBB7] shadow-lg">
                  <span className="text-[9px] font-extrabold tracking-[0.18em] text-[#141414] uppercase">
                    CCWS / PYTHON LOGIC LAB
                  </span>
                </div>
                {/* Soft Ground Shadow */}
                <div
                  aria-hidden="true"
                  className="mx-auto -mt-1 h-3 w-[88%] rounded-full bg-black/70 blur-md"
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="order-3 relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {rightCores.map((item, idx) => (
              <EditorialHighlight
                key={item.id}
                item={item}
                isActive={activeIndex === idx + 2}
                onSelect={() => setActiveIndex(idx + 2)}
                innerRef={(el) => {
                  highlightRefs.current[idx + 2] = el;
                }}
              />
            ))}
          </div>
        </div>

        {/* Section Footer */}
        <div className="mt-6">
          <div className="h-px w-full bg-[#292929]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#A3A3A3]">
              THINK &middot; PROCESS &middot; EXECUTE &middot; CREATE
            </p>
            <p className="inline-flex items-center gap-2 text-[#F5F2EB]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>SYSTEM / ACTIVE</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
