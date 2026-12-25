import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Folder,
  FolderOpen,
  GitBranch,
  Terminal,
} from "lucide-react";
import { mernCurriculumData } from "../../../data/mernCurriculumData";

gsap.registerPlugin(ScrollTrigger);

const highlightLine = (line) => {
  const tokenRegex =
    /(\/\/.*$|"(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`|\b(?:import|from|export|default|function|return|const|let|async|await|if|throw|new|true|false)\b|\b\d+(?:\.\d+)?\b)/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push({
        text: line.slice(lastIndex, match.index),
        className: "text-[#E5E7EB]",
      });
    }

    const token = match[0];
    let className;

    if (token.startsWith("//")) {
      className = "text-[#6B7280] italic";
    } else if (token.startsWith('"') || token.startsWith("`")) {
      className = "text-[#A7F3D0]";
    } else if (/^\d/.test(token)) {
      className = "text-[#FDBA74]";
    } else {
      className = "text-[#FB923C] font-medium";
    }

    parts.push({ text: token, className });
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push({
      text: line.slice(lastIndex),
      className: "text-[#E5E7EB]",
    });
  }

  return parts.length > 0 ? parts : [{ text: line, className: "text-[#E5E7EB]" }];
};

const MERNCurriculum = () => {
  const sectionRef = useRef(null);
  const detailsRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [typedCode, setTypedCode] = useState("");
  const [typingDone, setTypingDone] = useState(false);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const activeModule = mernCurriculumData[activeIndex];
  const displayedCode = prefersReducedMotion ? activeModule.code : typedCode;
  const isTypingComplete = prefersReducedMotion ? true : typingDone;

  const selectModule = (idx) => {
    setActiveIndex(idx);
    setTypedCode("");
    setTypingDone(false);
  };

  // Section entry animations
  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".mc-header-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".mc-workspace-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".mc-col-reveal", {
        y: 14,
        opacity: 0,
        duration: 0.6,
        stagger: 0.14,
        delay: 0.35,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Module details transition + code typing animation
  useEffect(() => {
    if (detailsRef.current && !prefersReducedMotion) {
      gsap.fromTo(
        detailsRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" }
      );
    }

    if (prefersReducedMotion) return;

    const fullCode = activeModule.code;
    let charIndex = 0;
    const timer = window.setInterval(() => {
      charIndex += 3;
      if (charIndex >= fullCode.length) {
        setTypedCode(fullCode);
        setTypingDone(true);
        window.clearInterval(timer);
      } else {
        setTypedCode(fullCode.slice(0, charIndex));
      }
    }, 18);

    return () => window.clearInterval(timer);
  }, [activeIndex, activeModule.code, prefersReducedMotion]);

  const codeLines = displayedCode.split("\n");

  const handlePrev = () => {
    selectModule(Math.max(0, activeIndex - 1));
  };

  const handleNext = () => {
    selectModule(Math.min(mernCurriculumData.length - 1, activeIndex + 1));
  };

  return (
    <section
      id="mern-curriculum"
      ref={sectionRef}
      className="w-full bg-white text-[#141414] scroll-mt-20 py-10 lg:py-12"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Top Eyebrow Row */}
        <div className="mc-header-reveal flex items-center justify-between gap-4 pb-3 border-b border-[#E5E7EB]">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#655F59]">
            YOUR LEARNING BLUEPRINT
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#141414]">
            04 / THE CURRICULUM
          </span>
        </div>

        {/* Two-Column Heading Layout */}
        <div className="mc-header-reveal grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end mt-5 mb-6">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(26px,3vw,40px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#141414]">
              <span className="block">Don&apos;t Just Learn Code.</span>
              <span className="block text-[#F97316]">
                Think Like a Developer.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-0.5">
            <p className="text-[14.5px] text-[#655F59] leading-relaxed">
              A carefully structured journey from programming fundamentals to
              real-world MERN applications.
            </p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
              06 MONTHS / 06 LEARNING PHASES
            </p>
          </div>
        </div>

        {/* Unified Dark Developer Workspace */}
        <div className="mc-workspace-reveal rounded-[12px] overflow-hidden border border-[#262626] bg-[#141414] shadow-lg">
          {/* Editor Title Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#1C1C1C] border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            </div>
            <span className="text-[12px] font-mono text-[#9CA3AF] tracking-wide">
              CCWS / mern-development
            </span>
            <Code2 size={15} className="text-[#9CA3AF]" aria-hidden="true" />
          </div>

          {/* Three-Column Workspace Body */}
          <div className="flex flex-col lg:flex-row lg:h-[370px]">
            {/* Left Column — Course Explorer (22%) */}
            <aside
              aria-label="Course Modules"
              className="mc-col-reveal w-full lg:w-[22%] bg-[#141414] border-b lg:border-b-0 lg:border-r border-white/10 p-2.5 shrink-0"
            >
              <p className="hidden lg:block px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#6B7280]">
                Explorer
              </p>
              <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-x-visible pb-1 lg:pb-0">
                {mernCurriculumData.map((mod, idx) => {
                  const isActive = idx === activeIndex;
                  const FolderIcon = isActive ? FolderOpen : Folder;

                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => selectModule(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={`relative flex items-center gap-2.5 px-3 py-2 rounded-md text-left text-[12.5px] font-medium whitespace-nowrap lg:whitespace-normal transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        isActive
                          ? "bg-[#F97316]/12 text-white"
                          : "text-[#9CA3AF] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="hidden lg:block absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[#F97316]"
                        />
                      )}
                      <FolderIcon
                        size={15}
                        className={
                          isActive
                            ? "text-[#F97316] shrink-0"
                            : "text-[#6B7280] shrink-0"
                        }
                      />
                      <span className="font-mono text-[11px] text-[#6B7280]">
                        {mod.number}.
                      </span>
                      <span className="truncate">{mod.name}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Tablet & Desktop Split for Center + Right */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-w-0">
              {/* Center Column — Module Details (38% of total -> ~49% of remaining) */}
              <div className="mc-col-reveal md:col-span-6 bg-[#F5F1EC] text-[#141414] p-5 lg:p-6 flex flex-col justify-between overflow-y-auto">
                <div ref={detailsRef}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
                      {activeModule.category}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#655F59]">
                      Phase {activeModule.number}
                    </span>
                  </div>

                  <h3 className="mt-2 text-[22px] lg:text-[24px] font-extrabold tracking-tight text-[#141414]">
                    {activeModule.title}
                  </h3>

                  <p className="mt-2 text-[13.5px] text-[#655F59] leading-relaxed">
                    {activeModule.description}
                  </p>

                  <ul className="mt-4 divide-y divide-[#E5D9CB] border-t border-b border-[#E5D9CB]">
                    {activeModule.topics.map((topic, tIdx) => (
                      <li
                        key={topic}
                        className="py-2 flex items-center gap-3 text-[13px] font-medium text-[#141414]"
                      >
                        <span className="font-mono text-[11px] font-bold text-[#F97316] w-5 shrink-0">
                          0{tIdx + 1}
                        </span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column — Animated Code Editor (40% of total -> ~51% of remaining) */}
              <div className="mc-col-reveal md:col-span-6 bg-[#0E0E0E] text-[#E5E7EB] flex flex-col justify-between min-w-0 border-t md:border-t-0 md:border-l border-white/10">
                {/* Editor Tab */}
                <div className="flex items-center justify-between px-4 py-2 bg-[#161616] border-b border-white/10">
                  <div className="inline-flex items-center gap-2 text-[12px] font-mono text-white">
                    <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                    <span>{activeModule.filename}</span>
                  </div>
                  <span className="text-[10.5px] font-mono text-[#6B7280]">
                    Preview
                  </span>
                </div>

                {/* Code Area */}
                <div className="flex-1 p-4 font-mono text-[12px] leading-[1.6] overflow-auto">
                  {codeLines.map((line, lineIdx) => (
                    <div key={lineIdx} className="flex items-start gap-3">
                      <span className="select-none text-[#4B5563] w-5 text-right shrink-0">
                        {lineIdx + 1}
                      </span>
                      <pre className="whitespace-pre-wrap break-words flex-1">
                        {highlightLine(line).map((part, pIdx) => (
                          <span key={pIdx} className={part.className}>
                            {part.text}
                          </span>
                        ))}
                        {lineIdx === codeLines.length - 1 && (
                          <span className="inline-block w-[7px] h-[14px] bg-[#F97316] align-middle ml-0.5 animate-pulse" />
                        )}
                      </pre>
                    </div>
                  ))}
                </div>

                {/* Simulated Terminal Panel */}
                <div className="px-4 py-2.5 bg-[#141414] border-t border-white/10 font-mono text-[11.5px]">
                  <div className="flex items-center gap-1.5 text-[#6B7280] mb-1">
                    <Terminal size={12} className="text-[#F97316]" />
                    <span className="uppercase tracking-wider text-[10px]">
                      Terminal Demo
                    </span>
                  </div>
                  {isTypingComplete ? (
                    <div className="space-y-0.5">
                      <p className="text-[#10B981]">
                        Module loaded successfully.
                      </p>
                      <p className="text-[#9CA3AF]">$ ready_to_learn</p>
                    </div>
                  ) : (
                    <p className="text-[#6B7280]">Loading module...</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Orange Status Bar */}
          <div className="bg-[#F97316] text-white px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-medium">
            <div className="flex items-center gap-1.5">
              <GitBranch size={13} aria-hidden="true" />
              <span>mern / phase-{activeModule.number}</span>
            </div>
            <span>UTF-8 · JavaScript · Learning Mode</span>
          </div>
        </div>

        {/* Curriculum Navigation Below Workspace */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Six-Segment Roadmap Indicator */}
          <div
            className="flex items-center gap-2 w-full sm:w-auto"
            role="group"
            aria-label="Curriculum Phase Selector"
          >
            {mernCurriculumData.map((mod, idx) => {
              const isCompletedOrActive = idx <= activeIndex;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select Phase ${mod.number}: ${mod.name}`}
                  className={`h-2 flex-1 sm:w-10 rounded-full transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                    isCompletedOrActive
                      ? "bg-[#F97316]"
                      : "bg-[#E5E7EB] hover:bg-[#D1D5DB]"
                  }`}
                />
              );
            })}
          </div>

          {/* Previous / Next Module Buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E5E7EB] text-[12.5px] font-semibold text-[#141414] hover:border-[#141414] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              <ChevronLeft size={15} />
              <span>Previous Module</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={activeIndex === mernCurriculumData.length - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#141414] text-white text-[12.5px] font-semibold hover:bg-[#2A2A2A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              <span>Next Module</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MERNCurriculum;
