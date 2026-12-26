import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Sparkles,
} from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

const CODE_SNIPPETS = {
  html: `<header class="nav">studio.</header>
<section class="hero">
  <span>DESIGNED TO BE DIFFERENT.</span>
  <h1>Create Something.</h1>
  <button id="cta">Explore Work</button>
</section>`,
  css: `.hero {
  background: #F5F1EC;
  border-radius: 16px;
}
#cta {
  background: #F97316;
  color: #FFFFFF;
}`,
  js: `const btn = document.querySelector('#cta');
btn.addEventListener('click', () => {
  btn.classList.toggle('active');
  sphere.animatePulse();
});`,
};

const STAGE_TABS = [
  {
    id: "html",
    label: "HTML5",
    file: "index.html",
    dotColor: "#E34F26",
    activeBg: "bg-[#E34F26]/10 border-[#E34F26]/40 text-[#141414]",
  },
  {
    id: "css",
    label: "CSS3",
    file: "style.css",
    dotColor: "#1572B6",
    activeBg: "bg-[#1572B6]/10 border-[#1572B6]/40 text-[#141414]",
  },
  {
    id: "js",
    label: "JavaScript",
    file: "script.js",
    dotColor: "#EAB308",
    activeBg: "bg-[#EAB308]/15 border-[#EAB308]/50 text-[#141414]",
  },
];

const highlightLine = (line, lang) => {
  if (!line) return "\u00A0";

  if (lang === "html") {
    return line.split(/(<[^>]+>)/g).map((part, idx) => {
      if (part.startsWith("<") && part.endsWith(">")) {
        return (
          <span key={idx} className="text-[#FB923C]">
            {part}
          </span>
        );
      }
      return (
        <span key={idx} className="text-[#E5E7EB]">
          {part}
        </span>
      );
    });
  }

  if (lang === "css") {
    if (line.includes(":")) {
      const [prop, val] = line.split(":");
      return (
        <>
          <span className="text-[#93C5FD]">{prop}</span>
          <span className="text-[#9CA3AF]">:</span>
          <span className="text-[#FDE047]">{val}</span>
        </>
      );
    }
    return <span className="text-[#FB923C]">{line}</span>;
  }

  // js
  return line
    .split(/(\b(?:const|let|document|querySelector|addEventListener|classList|toggle)\b|'[^']*')/g)
    .map((part, idx) => {
      if (/^(const|let)$/.test(part)) {
        return (
          <span key={idx} className="text-[#C084FC]">
            {part}
          </span>
        );
      }
      if (/^(document|querySelector|addEventListener|classList|toggle)$/.test(part)) {
        return (
          <span key={idx} className="text-[#60A5FA]">
            {part}
          </span>
        );
      }
      if (part.startsWith("'")) {
        return (
          <span key={idx} className="text-[#4ADE80]">
            {part}
          </span>
        );
      }
      return (
        <span key={idx} className="text-[#E5E7EB]">
          {part}
        </span>
      );
    });
};

const WebDevHero = () => {
  const heroRef = useRef(null);
  const typingTimerRef = useRef(null);
  const timelineRef = useRef(null);
  const { openEnquiry } = useEnquiryModal();

  const getReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [activeStage, setActiveStage] = useState(() =>
    getReducedMotion() ? "js" : "html"
  );
  const [typedCode, setTypedCode] = useState(() =>
    getReducedMotion() ? CODE_SNIPPETS.js : ""
  );
  const [isStyled, setIsStyled] = useState(() => getReducedMotion());
  const [isInteractive, setIsInteractive] = useState(() => getReducedMotion());
  const [showMobile, setShowMobile] = useState(() => getReducedMotion());
  const [previewUpdated, setPreviewUpdated] = useState(() =>
    getReducedMotion()
  );
  const [ctaClicked, setCtaClicked] = useState(false);

  const clearTypingTimer = useCallback(() => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  }, []);

  const startTyping = useCallback(
    (stageId, durationMs = 1500, onComplete) => {
      clearTypingTimer();
      const fullText = CODE_SNIPPETS[stageId];
      setTypedCode("");
      setPreviewUpdated(false);

      if (getReducedMotion()) {
        setTypedCode(fullText);
        setPreviewUpdated(true);
        if (onComplete) onComplete();
        return;
      }

      let index = 0;
      const stepMs = Math.max(12, Math.floor(durationMs / fullText.length));
      typingTimerRef.current = setInterval(() => {
        index += 1;
        setTypedCode(fullText.slice(0, index));
        if (index >= fullText.length) {
          clearTypingTimer();
          setPreviewUpdated(true);
          if (onComplete) onComplete();
        }
      }, stepMs);
    },
    [clearTypingTimer]
  );

  useEffect(() => {
    if (!heroRef.current) return;

    if (getReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      // Left side coordinated entrance
      gsap.from(".wd-hero-eyebrow", {
        opacity: 0,
        y: 12,
        duration: 0.55,
        ease: "power2.out",
      });

      gsap.from(".wd-hero-line", {
        yPercent: 110,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        delay: 0.1,
        ease: "power3.out",
      });

      gsap.from(".wd-hero-stagger", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        delay: 0.35,
        ease: "power2.out",
        clearProps: "transform",
      });

      // Subtle ambient float for decorative elements
      gsap.to(".wd-float-slow", {
        y: -6,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Main 8-second Website Building Timeline
      const tl = gsap.timeline();
      timelineRef.current = tl;

      // Stage 01 — Workspace Entrance (~1s)
      tl.from(".wd-browser-window", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
      })
        .from(
          ".wd-code-editor",
          {
            y: 28,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.45"
        )
        .from(
          ".wd-tech-badge",
          {
            y: 10,
            opacity: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.4"
        )
        // Stage 02 — HTML Structure (~2s)
        .call(() => {
          setActiveStage("html");
          setIsStyled(false);
          setIsInteractive(false);
          setShowMobile(false);
          startTyping("html", 1550);
        })
        .to({}, { duration: 2.0 })
        // Stage 03 — CSS Transformation (~2s)
        .call(() => {
          setActiveStage("css");
          setIsStyled(true);
          startTyping("css", 1550);
        })
        .to({}, { duration: 2.0 })
        // Stage 04 — JavaScript Activation (~2s)
        .call(() => {
          setActiveStage("js");
          setIsInteractive(true);
          startTyping("js", 1550);
        })
        .to({}, { duration: 2.0 })
        // Stage 05 — Responsive Preview (~1s)
        .call(() => {
          setShowMobile(true);
        })
        .fromTo(
          ".wd-mobile-preview",
          { y: 24, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.75, ease: "power2.out" }
        );
    }, heroRef);

    return () => {
      clearTypingTimer();
      ctx.revert();
    };
  }, [clearTypingTimer, startTyping]);

  const handleStageSelect = (stageId) => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }

    setActiveStage(stageId);
    setCtaClicked(false);

    if (stageId === "html") {
      setIsStyled(false);
      setIsInteractive(false);
      setShowMobile(false);
    } else if (stageId === "css") {
      setIsStyled(true);
      setIsInteractive(false);
      setShowMobile(false);
    } else {
      setIsStyled(true);
      setIsInteractive(true);
      setShowMobile(true);
    }

    startTyping(stageId, 900);
  };

  const handleExploreSyllabus = () => {
    const syllabusEl = document.getElementById("web-dev-curriculum");
    if (syllabusEl) {
      syllabusEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const codeLines = typedCode.split("\n");

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F5F1EC] text-[#141414]"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto pt-8 pb-5 lg:pt-10 lg:pb-6 flex flex-col justify-between lg:min-h-[580px]">
        {/* Main Two-Column Content: 45% Left / 55% Right */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8 my-auto">
          {/* Left Content (45%) */}
          <div className="w-full lg:w-[45%] space-y-5">
            <div className="wd-hero-eyebrow flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#F97316]" aria-hidden="true" />
              <p className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                THE ART OF BUILDING FOR THE WEB
              </p>
            </div>

            <h1 className="text-[2.5rem] sm:text-[3.1rem] lg:text-[3.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#141414]">
              <span className="block overflow-hidden">
                <span className="wd-hero-line block">Imagine It.</span>
              </span>
              <span className="block overflow-hidden">
                <span className="wd-hero-line block">Code It.</span>
              </span>
              <span className="block overflow-hidden">
                <span className="wd-hero-line block text-[#F97316]">
                  Bring It to Life.
                </span>
              </span>
            </h1>

            <p className="wd-hero-stagger text-[15px] sm:text-[16px] leading-[1.65] text-[#4A4540] max-w-lg">
              Master HTML, CSS and JavaScript to create beautiful, responsive
              and interactive websites from scratch. Begin your journey into web
              development with practical, hands-on learning.
            </p>

            {/* CTA Buttons */}
            <div className="wd-hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={openEnquiry}
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-[13.5px] font-semibold text-white transition-all duration-200 hover:bg-[#F97316] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1EC] cursor-pointer"
              >
                Apply for Admission
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleExploreSyllabus}
                className="inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-transparent px-6 py-3 text-[13.5px] font-semibold text-[#141414] transition-all duration-200 hover:border-[#141414] hover:bg-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#141414] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1EC] cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#F97316]" />
                Explore Syllabus
              </button>
            </div>

            {/* Compact Inline Highlights */}
            <div className="wd-hero-stagger flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-[13px] font-medium text-[#3F3A36]">
              <div className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#F97316]" />
                <span>45 Days</span>
              </div>
              <span
                className="h-3.5 w-px bg-[#141414]/15 hidden sm:inline-block"
                aria-hidden="true"
              />
              <div className="inline-flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-[#F97316]" />
                <span>Hands-on Learning</span>
              </div>
              <span
                className="h-3.5 w-px bg-[#141414]/15 hidden sm:inline-block"
                aria-hidden="true"
              />
              <div className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F97316]" />
                <span>Beginner Friendly</span>
              </div>
            </div>
          </div>

          {/* Right Side — Interactive Web Creation Studio (55%) */}
          <div className="w-full lg:w-[55%] relative">
            {/* Subtle Architectural Grid & Decorative Circular Outlines */}
            <div
              className="pointer-events-none absolute -inset-4 -z-0 opacity-45"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(20,20,20,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.05) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            <div
              className="wd-float-slow pointer-events-none absolute -top-6 right-8 w-36 h-36 rounded-full border border-[#F97316]/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-4 left-10 w-24 h-24 rounded-full border border-[#141414]/10"
              aria-hidden="true"
            />

            {/* Technology Badges */}
            <div
              className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3"
              role="tablist"
              aria-label="Website building stages"
            >
              <div className="flex flex-wrap items-center gap-2">
                {STAGE_TABS.map((tab) => {
                  const isActive = activeStage === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleStageSelect(tab.id)}
                      className={`wd-tech-badge inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                        isActive
                          ? `${tab.activeBg} shadow-xs`
                          : "border-[#141414]/10 bg-white/80 text-[#57524C] hover:bg-white hover:text-[#141414]"
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: tab.dotColor }}
                      />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-[11px] font-medium text-[#655F59] hidden sm:inline">
                Click a stage to inspect
              </span>
            </div>

            {/* Layered Browser + Code Editor + Mobile Preview */}
            <div className="relative z-10 pb-16 sm:pb-12">
              {/* Main Browser Window */}
              <div className="wd-browser-window rounded-2xl border border-[#141414]/12 bg-white shadow-[0_20px_50px_-15px_rgba(20,20,20,0.14)] overflow-hidden">
                {/* Dark Browser Toolbar */}
                <div className="flex items-center justify-between bg-[#1C1C1E] px-4 py-2.5 text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="mx-3 flex-1 max-w-[260px] rounded-md bg-white/10 px-3 py-1 text-center text-[11px] font-mono text-white/80 truncate">
                    localhost:5173/my-first-website
                  </div>
                  <div className="w-10" aria-hidden="true" />
                </div>

                {/* Browser Content Area (fixed height for stability) */}
                <div
                  className={`p-4 sm:p-5 h-[275px] sm:h-[295px] flex flex-col justify-between transition-colors duration-500 ${
                    isStyled ? "bg-[#F5F1EC]" : "bg-white"
                  }`}
                >
                  {/* Minimal Navigation */}
                  <div className="flex items-center justify-between border-b border-[#141414]/8 pb-2.5">
                    <span
                      className={`text-[14px] tracking-tight transition-all duration-500 ${
                        isStyled
                          ? "font-extrabold text-[#141414]"
                          : "font-serif font-bold text-[#141414]"
                      }`}
                    >
                      studio.
                    </span>
                    <div className="flex items-center gap-3 text-[11px] font-medium text-[#57524C]">
                      <span>Work</span>
                      <span>About</span>
                      <span>Contact</span>
                    </div>
                  </div>

                  {/* Portfolio Hero Inside Browser */}
                  <div className="flex items-center justify-between gap-4 my-auto py-2">
                    <div className="space-y-2 max-w-[62%]">
                      <p
                        className={`text-[9.5px] font-bold uppercase tracking-[0.18em] transition-colors duration-500 ${
                          isStyled ? "text-[#F97316]" : "text-[#78716C]"
                        }`}
                      >
                        DESIGNED TO BE DIFFERENT.
                      </p>
                      <h2
                        className={`text-[1.35rem] sm:text-[1.6rem] leading-[1.1] tracking-tight transition-all duration-500 ${
                          isStyled
                            ? "font-extrabold text-[#141414]"
                            : "font-serif font-bold text-[#141414]"
                        }`}
                      >
                        Create Something.
                      </h2>
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (isInteractive) setCtaClicked((prev) => !prev);
                          }}
                          className={`text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                            isStyled
                              ? ctaClicked
                                ? "rounded-full bg-[#141414] text-white px-4 py-1.5 scale-105 shadow-md"
                                : "rounded-full bg-[#F97316] text-white px-4 py-1.5 shadow-sm hover:bg-[#EA580C]"
                              : "border border-[#141414]/40 bg-[#F3F4F6] text-[#141414] px-2.5 py-1"
                          }`}
                        >
                          {ctaClicked ? "Exploring Work ✓" : "Explore Work"}
                        </button>
                      </div>
                    </div>

                    {/* Orange Geometric Sphere SVG */}
                    <div
                      className={`transition-all duration-500 ${
                        isStyled
                          ? "opacity-100 scale-100"
                          : "opacity-25 scale-90 grayscale"
                      } ${isInteractive ? "wd-float-slow" : ""}`}
                    >
                      <svg
                        viewBox="0 0 120 120"
                        className={`w-20 h-20 sm:w-24 sm:h-24 transition-transform duration-500 ${
                          ctaClicked ? "rotate-12 scale-105" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <defs>
                          <radialGradient
                            id="wdSphereGrad"
                            cx="35%"
                            cy="30%"
                            r="70%"
                          >
                            <stop offset="0%" stopColor="#FDBA74" />
                            <stop offset="50%" stopColor="#F97316" />
                            <stop offset="100%" stopColor="#C2410C" />
                          </radialGradient>
                        </defs>
                        <circle cx="60" cy="60" r="46" fill="url(#wdSphereGrad)" />
                        <ellipse
                          cx="60"
                          cy="60"
                          rx="46"
                          ry="16"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                          transform="rotate(-18 60 60)"
                        />
                        <ellipse
                          cx="60"
                          cy="60"
                          rx="22"
                          ry="46"
                          fill="none"
                          stroke="#FFFFFF"
                          strokeOpacity="0.3"
                          strokeWidth="1.2"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Three Compact Sections */}
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#141414]/8">
                    {["Design", "Develop", "Deploy"].map((item) => (
                      <div
                        key={item}
                        className={`px-2.5 py-2 transition-all duration-500 ${
                          isStyled
                            ? "rounded-lg bg-white/90 border border-[#141414]/8 shadow-2xs"
                            : "border border-dashed border-[#141414]/25 bg-transparent"
                        }`}
                      >
                        <p className="text-[10.5px] font-bold text-[#141414]">
                          {item}
                        </p>
                        <p className="text-[9px] text-[#655F59] truncate">
                          {isStyled ? "Pixel-ready" : "Section block"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Code Editor (Bottom-Left) */}
              <div className="wd-code-editor mt-3 sm:mt-0 sm:absolute sm:left-3 sm:-bottom-2 w-full sm:w-[60%] max-w-[360px] rounded-xl border border-white/10 bg-[#141414] text-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)] overflow-hidden z-20">
                {/* Editor Tabs */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#1D1D1F] px-2.5 py-1.5">
                  <div className="flex items-center gap-1">
                    {STAGE_TABS.map((tab) => {
                      const isActive = activeStage === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => handleStageSelect(tab.id)}
                          className={`rounded-md px-2 py-0.5 text-[10.5px] font-mono transition-colors cursor-pointer ${
                            isActive
                              ? "bg-[#2C2C2E] text-white font-semibold"
                              : "text-white/55 hover:text-white/85"
                          }`}
                        >
                          {tab.file}
                        </button>
                      );
                    })}
                  </div>

                  {previewUpdated && (
                    <span className="inline-flex items-center gap-1 text-[9.5px] font-medium text-[#4ADE80]">
                      <CheckCircle2 className="w-3 h-3" />
                      Preview Updated
                    </span>
                  )}
                </div>

                {/* Code Body */}
                <div className="p-2.5 font-mono text-[10.5px] leading-[1.45] min-h-[108px] max-h-[118px] overflow-hidden">
                  {codeLines.map((line, i) => (
                    <div key={i} className="flex gap-2.5">
                      <span className="w-4 select-none text-right text-white/30">
                        {i + 1}
                      </span>
                      <span className="whitespace-pre">
                        {highlightLine(line, activeStage)}
                        {i === codeLines.length - 1 && (
                          <span className="inline-block w-[5px] h-[12px] bg-[#F97316] align-middle ml-0.5 animate-pulse" />
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Responsive Mobile Preview (Bottom-Right) */}
              <div
                className={`wd-mobile-preview hidden sm:block absolute right-3 -bottom-2 w-[132px] rounded-[20px] border-[3px] border-[#1C1C1E] bg-white shadow-[0_18px_36px_-10px_rgba(20,20,20,0.35)] overflow-hidden z-20 transition-opacity duration-500 ${
                  showMobile ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                aria-hidden={!showMobile}
              >
                <div className="bg-[#1C1C1E] py-1 flex justify-center">
                  <span className="w-8 h-1 rounded-full bg-white/25" />
                </div>
                <div className="p-2.5 bg-[#F5F1EC] space-y-2">
                  <div className="flex items-center justify-between text-[8px] font-bold text-[#141414]">
                    <span>studio.</span>
                    <span className="text-[#F97316]">●</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[7px] font-bold uppercase tracking-wider text-[#F97316]">
                      DIFFERENT.
                    </p>
                    <p className="text-[11px] font-extrabold leading-tight text-[#141414]">
                      Create Something.
                    </p>
                    <span className="inline-block rounded-full bg-[#F97316] px-2 py-0.5 text-[7.5px] font-semibold text-white">
                      Explore Work
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-1 pt-1">
                    {["Design", "Develop", "Deploy"].map((item) => (
                      <div
                        key={item}
                        className="rounded bg-white px-1.5 py-0.5 text-[7.5px] font-semibold text-[#141414]"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Information Strip */}
        <div className="mt-6 pt-3.5 border-t border-[#141414]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#57524C] uppercase">
          <span>IMAGINE · DESIGN · DEVELOP · DEPLOY</span>
          <span>45 DAYS / WEB DEVELOPMENT</span>
        </div>
      </div>
    </section>
  );
};

export default WebDevHero;
