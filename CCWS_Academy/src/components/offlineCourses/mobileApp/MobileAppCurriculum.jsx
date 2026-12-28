import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Battery,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Layers,
  LayoutGrid,
  Rocket,
  Wifi,
} from "lucide-react";
import { mobileAppCurriculumData } from "../../../data/mobileAppCurriculumData";

gsap.registerPlugin(ScrollTrigger);

const MODULE_ICONS = {
  dart: Code2,
  flutter: Layers,
  "mobile-ui": LayoutGrid,
  "app-logic": Cpu,
  "api-data": Database,
  launch: Rocket,
};

export default function MobileAppCurriculum() {
  const sectionRef = useRef(null);
  const panelContentRef = useRef(null);
  const switchTweenRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeModule = mobileAppCurriculumData[activeIndex];
  const ActiveIcon = MODULE_ICONS[activeModule.id] || Code2;
  const progressPercent =
    ((activeIndex + 1) / mobileAppCurriculumData.length) * 100;

  const handleSelectModule = (nextIndex) => {
    if (
      nextIndex === activeIndex ||
      nextIndex < 0 ||
      nextIndex >= mobileAppCurriculumData.length
    ) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const contentEl = panelContentRef.current;
    if (prefersReducedMotion || !contentEl) {
      setActiveIndex(nextIndex);
      return;
    }

    if (switchTweenRef.current) {
      switchTweenRef.current.kill();
    }

    switchTweenRef.current = gsap.to(contentEl, {
      opacity: 0,
      y: 8,
      duration: 0.18,
      ease: "power2.in",
      onComplete: () => {
        setActiveIndex(nextIndex);
        const topics = contentEl.querySelectorAll("[data-curr-topic]");
        switchTweenRef.current = gsap.fromTo(
          contentEl,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.32,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
        if (topics.length) {
          gsap.fromTo(
            topics,
            { opacity: 0, x: -6 },
            {
              opacity: 1,
              x: 0,
              stagger: 0.05,
              duration: 0.28,
              ease: "power2.out",
              clearProps: "transform,opacity",
            }
          );
        }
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
      const phone = root.querySelector(".curr-phone");
      const phoneShadow = root.querySelector(".curr-phone-shadow");
      const bootOverlay = root.querySelector(".curr-boot-overlay");
      const bootBar = root.querySelector(".curr-boot-bar");
      const dashHeader = root.querySelector(".curr-dash-header");
      const appIcons = root.querySelectorAll(".curr-app-icon");
      const rightPanel = root.querySelector(".curr-right-panel");
      const topics = root.querySelectorAll("[data-curr-topic]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 85%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      // Stage 01 — Device Entrance (0 - 0.7s)
      if (phoneShadow) {
        tl.from(phoneShadow, { opacity: 0, scale: 0.85, duration: 0.6 }, 0);
      }
      if (phone) {
        tl.from(phone, { y: 30, opacity: 0, duration: 0.7 }, 0);
      }

      // Stage 02 — Power On (0.6 - 1.6s)
      if (bootOverlay && bootBar) {
        tl.set(bootOverlay, { autoAlpha: 1 }, 0);
        tl.fromTo(
          bootBar,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.95, ease: "power2.inOut" },
          0.65
        );
        tl.to(bootOverlay, { autoAlpha: 0, duration: 0.4 }, 1.65);
      }

      // Stage 03 — Dashboard Launch (1.7 - 2.3s)
      if (dashHeader) {
        tl.from(dashHeader, { y: 10, opacity: 0, duration: 0.5 }, 1.75);
      }

      // Stage 04 — Application Icons (2.1 - 3.1s)
      if (appIcons.length) {
        tl.from(
          appIcons,
          {
            y: 12,
            scale: 0.85,
            opacity: 0,
            stagger: 0.12,
            duration: 0.4,
            clearProps: "transform,opacity",
          },
          2.1
        );
      }

      // Stage 05 — Curriculum Reveal (2.8 - 4.0s)
      if (rightPanel) {
        tl.from(rightPanel, { y: 16, opacity: 0, duration: 0.55 }, 2.8);
      }
      if (topics.length) {
        tl.from(
          topics,
          {
            x: -8,
            opacity: 0,
            stagger: 0.08,
            duration: 0.35,
            clearProps: "transform,opacity",
          },
          3.15
        );
      }
    }, sectionRef);

    return () => {
      if (switchTweenRef.current) {
        switchTweenRef.current.kill();
      }
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="mobile-app-curriculum"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#F5F1EC] py-9 text-[#141414] lg:py-11"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F97316]">YOUR MOBILE LEARNING EXPERIENCE</span>
          <span className="text-[#666666]">04 / COURSE CURRICULUM</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#D1C4B4]" />

        {/* Centered Main Heading */}
        <div className="mx-auto mt-6 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#141414] sm:text-4xl lg:text-[42px]">
            Six Months.{" "}
            <span className="text-[#F97316]">Infinite Possibilities.</span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#666666] sm:text-base">
            Unlock a new skill with every step of your mobile development
            journey.
          </p>
        </div>

        {/* Interactive Learning Studio Canvas */}
        <div
          className="relative mt-7 rounded-2xl border border-[#D1C4B4] bg-[#E8DFD3] px-4 py-5 shadow-sm sm:px-6 lg:px-9 lg:py-7"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(20,20,20,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.035) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        >
          {/* Top Canvas Labels */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.18em] text-[#666666] uppercase sm:text-[11px]">
            <span>THE INTERACTIVE LEARNING STUDIO</span>
            <span>CCWS / 06 MODULES</span>
          </div>

          {/* 40 / 60 Two-Column Studio */}
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.4fr_0.6fr] lg:gap-10">
            {/* Left Column: Realistic Smartphone Dashboard */}
            <div className="flex flex-col items-center">
              <div className="curr-phone relative">
                {/* Side Volume & Power Buttons */}
                <span
                  aria-hidden="true"
                  className="absolute -left-1 top-20 h-7 w-1 rounded-l bg-[#2A2A2A]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-1 top-30 h-7 w-1 rounded-l bg-[#2A2A2A]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-1 top-24 h-10 w-1 rounded-r bg-[#2A2A2A]"
                />

                {/* Matte-black Smartphone Frame */}
                <div className="relative h-[360px] w-[205px] rounded-[30px] border-[4px] border-[#141414] bg-[#141414] p-1.5 shadow-[0_22px_45px_rgba(20,20,20,0.22)] sm:h-[375px] sm:w-[214px]">
                  {/* Screen */}
                  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[22px] bg-[#FCFAF6] px-3 py-2.5 text-[#141414]">
                    {/* Boot-Up Overlay (GSAP Stage 02) */}
                    <div
                      aria-hidden="true"
                      className="curr-boot-overlay pointer-events-none invisible absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#141414] px-6 text-center text-white"
                    >
                      <p className="text-xs font-extrabold tracking-[0.18em] uppercase">
                        CCWS <span className="text-[#F97316]">ACADEMY</span>
                      </p>
                      <div className="mt-3 h-1 w-24 overflow-hidden rounded-full bg-white/15">
                        <div className="curr-boot-bar h-full w-full origin-left rounded-full bg-[#F97316]" />
                      </div>
                    </div>

                    {/* Status Bar */}
                    <div className="flex items-center justify-between text-[9px] font-semibold text-[#141414]">
                      <span>9:41</span>
                      {/* Dynamic Island */}
                      <span
                        aria-hidden="true"
                        className="h-3 w-14 rounded-full bg-[#141414]"
                      />
                      <div className="flex items-center gap-1">
                        <Wifi className="h-2.5 w-2.5" />
                        <Battery className="h-3 w-3" />
                      </div>
                    </div>

                    {/* Dashboard Header */}
                    <div className="curr-dash-header mt-1.5">
                      <p className="text-[7.5px] font-bold tracking-[0.16em] text-[#F97316] uppercase">
                        WELCOME, DEVELOPER
                      </p>
                      <h3 className="text-sm font-extrabold tracking-tight text-[#141414]">
                        My Learning.
                      </h3>
                      <p className="text-[9px] text-[#666666]">
                        Explore your curriculum.
                      </p>

                      {/* Compact Black Module Indicator */}
                      <div className="mt-2 rounded-lg bg-[#141414] px-2.5 py-1.5 text-white">
                        <div className="flex items-center justify-between text-[8px] font-semibold">
                          <span>{activeModule.month}</span>
                          <span className="text-[#F97316]">
                            {activeModule.moduleNumber} / 06
                          </span>
                        </div>
                        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/15">
                          <div
                            className="h-full rounded-full bg-[#F97316] transition-all duration-300"
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2x3 Interactive Application Icons Grid */}
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {mobileAppCurriculumData.map((mod, idx) => {
                        const Icon = MODULE_ICONS[mod.id] || Code2;
                        const isSelected = idx === activeIndex;
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => handleSelectModule(idx)}
                            aria-pressed={isSelected}
                            className={`curr-app-icon flex flex-col items-center justify-center rounded-xl px-1.5 py-2 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                              isSelected
                                ? "scale-[1.03] bg-[#F97316] text-white shadow-md"
                                : "bg-[#EFE7DC] text-[#141414] hover:bg-[#E4D6C5]"
                            }`}
                          >
                            <Icon className="h-4 w-4" strokeWidth={2.2} />
                            <span className="mt-1 text-[8.5px] font-bold leading-tight">
                              {mod.appLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Bottom Home Indicator */}
                    <div className="mt-1.5 flex justify-center">
                      <span
                        aria-hidden="true"
                        className="h-1 w-16 rounded-full bg-[#141414]/25"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Ground Shadow */}
              <div
                aria-hidden="true"
                className="curr-phone-shadow mt-2 h-3.5 w-36 rounded-full bg-[#141414]/20 blur-md"
              />

              <p className="mt-2 text-[10px] font-bold tracking-[0.18em] text-[#666666] uppercase">
                YOUR PERSONAL LEARNING DEVICE
              </p>
            </div>

            {/* Right Column: Dynamic Curriculum Panel */}
            <div className="curr-right-panel flex min-h-[360px] flex-col justify-between rounded-2xl bg-[#141414] p-6 text-white shadow-lg sm:min-h-[375px] sm:p-7">
              <div ref={panelContentRef}>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F97316]/15 text-[#F97316]">
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold tracking-[0.16em] text-[#F97316] uppercase">
                        {activeModule.month} &middot; MODULE{" "}
                        {activeModule.moduleNumber}
                      </p>
                      <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                        {activeModule.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-[#AAAAAA]">
                  {activeModule.description}
                </p>

                <div className="my-5 h-px w-full bg-white/10" />

                <p className="text-[10px] font-bold tracking-[0.18em] text-[#AAAAAA] uppercase">
                  WHAT YOU WILL LEARN
                </p>

                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeModule.topics.map((topic) => (
                    <li
                      key={topic}
                      data-curr-topic
                      className="flex items-start gap-2.5 text-sm text-neutral-200"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F97316]/20 text-[#F97316]">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Panel Footer: Prev / Next & Counter */}
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-bold tracking-[0.16em] text-[#AAAAAA]">
                  <span className="text-white">
                    {activeModule.moduleNumber}
                  </span>{" "}
                  / 06
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectModule(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous module"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F97316] hover:text-[#F97316] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectModule(activeIndex + 1)}
                    disabled={activeIndex === mobileAppCurriculumData.length - 1}
                    aria-label="Next module"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#F97316] hover:text-[#F97316] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-white/15 disabled:hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Month Navigation */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {mobileAppCurriculumData.map((mod, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(idx)}
                className="group flex flex-col items-start text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
              >
                <span
                  className={`h-1 w-full rounded-full transition-colors duration-300 ${
                    isSelected
                      ? "bg-[#F97316]"
                      : "bg-[#D1C4B4] group-hover:bg-[#B9A48D]"
                  }`}
                />
                <span
                  className={`mt-2 text-[10px] font-bold tracking-[0.14em] uppercase transition-colors ${
                    isSelected
                      ? "text-[#141414]"
                      : "text-[#666666] group-hover:text-[#141414]"
                  }`}
                >
                  {mod.shortMonth}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-6">
          <div className="h-px w-full bg-[#D1C4B4]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#666666]">
              LEARN &middot; PRACTICE &middot; BUILD &middot; LAUNCH
            </p>
            <p className="text-[#F97316]">YOUR SIX-MONTH JOURNEY</p>
          </div>
        </div>
      </div>
    </section>
  );
}
