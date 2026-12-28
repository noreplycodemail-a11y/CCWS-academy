import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Minus, Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PYTHON_FAQS = [
  {
    number: "01",
    question: "Do I need prior coding experience to join Python Programming?",
    answer:
      "No prior coding experience is required. The course starts from the fundamentals—variables, data types, and basic logic—and gradually builds up to practical programming.",
  },
  {
    number: "02",
    question: "What is the duration of the Python Programming course?",
    answer:
      "The Python Programming course is 45 days long, structured around hands-on coding exercises, logical problem solving, and practical projects.",
  },
  {
    number: "03",
    question: "Which tools and environments will I use during training?",
    answer:
      "You will work with industry-standard tools including Visual Studio Code, PyCharm, Git, Jupyter Notebook, and Pip for package management.",
  },
  {
    number: "04",
    question: "Will I build real Python programs and projects?",
    answer:
      "Yes. Alongside core syntax, control flow, data structures, functions, and OOP, you will practice file handling, debugging, and practical Python projects.",
  },
  {
    number: "05",
    question: "How can I apply for admission to this batch?",
    answer:
      "Click the Apply for Admission button in the hero or navigation bar to submit your enquiry, and our admissions team will guide you through batch timings and enrollment.",
  },
];

export default function PythonFAQ() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const pedestal = root.querySelector(".faq-pedestal");
      const qLayers = root.querySelectorAll(".faq-q-layer");
      const qDot = root.querySelector(".faq-q-dot");
      const faqRows = root.querySelectorAll(".faq-row");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      // 1. Reveal architectural pedestal
      if (pedestal) {
        tl.from(pedestal, { y: 24, opacity: 0, scale: 0.92, duration: 0.7 }, 0);
      }

      // 2 & 3. Reveal separated question mark layers and assemble into 3D sculpture
      if (qLayers.length) {
        tl.fromTo(
          qLayers,
          { y: -22, x: (i) => (i % 2 === 0 ? -12 : 12), opacity: 0 },
          {
            y: 0,
            x: 0,
            opacity: 1,
            stagger: 0.14,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0.55
        );
      }

      // 4. Settle orange 3D dot onto pedestal
      if (qDot) {
        tl.from(
          qDot,
          { y: -28, opacity: 0, scale: 0.8, duration: 0.65, ease: "back.out(1.4)" },
          1.85
        );
      }

      // 5. Reveal FAQ questions sequentially
      if (faqRows.length) {
        tl.from(
          faqRows,
          {
            y: 12,
            opacity: 0,
            stagger: 0.18,
            duration: 0.5,
            clearProps: "transform,opacity",
          },
          2.3
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F3F0E8] py-10 text-[#171717] lg:py-12"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">HAVE QUESTIONS? WE HAVE ANSWERS</span>
          <span className="text-[#666666]">07 / FREQUENTLY ASKED QUESTIONS</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#D1C4B4]" />

        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.44fr_0.56fr] lg:gap-12">
          {/* Left: 3D Architectural Question Mark Sculpture */}
          <div className="relative flex flex-col items-center justify-center py-2">
            {/* Soft radial studio glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-64 w-64 rounded-full bg-white/55 blur-2xl"
            />
            {/* Subtle blueprint grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-2xl opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(23,23,23,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,23,23,0.06) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            <svg
              viewBox="0 0 320 340"
              className="relative z-10 h-[310px] w-[310px] sm:h-[350px] sm:w-[350px]"
              role="img"
              aria-label="3D Architectural Question Mark Sculpture"
            >
              <defs>
                <linearGradient id="qFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EFE5D5" />
                  <stop offset="100%" stopColor="#D6C3A6" />
                </linearGradient>
                <linearGradient id="qSideGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#B8A283" />
                  <stop offset="100%" stopColor="#8E7758" />
                </linearGradient>
              </defs>

              {/* Thin construction circles */}
              <circle
                cx="160"
                cy="140"
                r="112"
                fill="none"
                stroke="#D1C4B4"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              <circle
                cx="160"
                cy="140"
                r="82"
                fill="none"
                stroke="#D1C4B4"
                strokeWidth="1"
              />

              {/* Architectural annotation */}
              <text
                x="24"
                y="46"
                fill="#777777"
                fontSize="9"
                fontWeight="700"
                letterSpacing="2"
              >
                FIG. 07 / FAQ
              </text>

              {/* Diamond-shaped Architectural Pedestal */}
              <g className="faq-pedestal">
                <ellipse cx="160" cy="312" rx="84" ry="12" fill="#171717" opacity="0.14" />
                <polygon points="160,248 242,276 160,304 78,276" fill="#E8DAC4" />
                <polygon points="78,276 160,304 160,322 78,294" fill="#C8B699" />
                <polygon points="242,276 160,304 160,322 242,294" fill="#9E8871" />
              </g>

              {/* 7 Layered SVG Paths for 3D Question Mark Sculpture */}
              {/* Layer 1: Deep cast shadow */}
              <path
                className="faq-q-layer"
                d="M120 96 C120 62 146 44 176 44 C208 44 230 64 230 92 C230 116 212 128 194 140 C178 150 174 160 174 178 H148 C148 152 156 138 174 126 C188 116 198 108 198 92 C198 78 188 68 174 68 C158 68 148 78 148 96 Z"
                fill="#8E7758"
                transform="translate(10, 10)"
                opacity="0.35"
              />
              {/* Layer 2: Right-side 3D extrusion */}
              <path
                className="faq-q-layer"
                d="M120 96 C120 62 146 44 176 44 C208 44 230 64 230 92 C230 116 212 128 194 140 C178 150 174 160 174 178 H148 C148 152 156 138 174 126 C188 116 198 108 198 92 C198 78 188 68 174 68 C158 68 148 78 148 96 Z"
                fill="url(#qSideGrad)"
                transform="translate(6, 6)"
              />
              {/* Layer 3: Mid bevel surface */}
              <path
                className="faq-q-layer"
                d="M120 96 C120 62 146 44 176 44 C208 44 230 64 230 92 C230 116 212 128 194 140 C178 150 174 160 174 178 H148 C148 152 156 138 174 126 C188 116 198 108 198 92 C198 78 188 68 174 68 C158 68 148 78 148 96 Z"
                fill="#BFA98E"
                transform="translate(3, 3)"
              />
              {/* Layer 4: Main front champagne face */}
              <path
                className="faq-q-layer"
                d="M120 96 C120 62 146 44 176 44 C208 44 230 64 230 92 C230 116 212 128 194 140 C178 150 174 160 174 178 H148 C148 152 156 138 174 126 C188 116 198 108 198 92 C198 78 188 68 174 68 C158 68 148 78 148 96 Z"
                fill="url(#qFrontGrad)"
              />
              {/* Layer 5: Upper highlight bevel */}
              <path
                className="faq-q-layer"
                d="M126 92 C128 66 148 50 174 50 C196 50 212 60 218 76"
                fill="none"
                stroke="#FAF7F2"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Layer 6: Inner curve shadow */}
              <path
                className="faq-q-layer"
                d="M196 96 C196 112 184 120 172 128 C158 138 152 150 152 172"
                fill="none"
                stroke="#A58F70"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Layer 7: Stem base cap */}
              <path
                className="faq-q-layer"
                d="M148 178 H174 L179 183 H153 Z"
                fill="#A58F70"
              />

              {/* Separate Orange 3D Dot beneath Question Mark */}
              <g className="faq-q-dot">
                <ellipse cx="163" cy="236" rx="18" ry="5" fill="#171717" opacity="0.2" />
                <circle cx="164" cy="216" r="15" fill="#C4530A" />
                <circle cx="160" cy="212" r="15" fill="#F47B20" />
                <circle cx="155" cy="207" r="4" fill="#FFA866" opacity="0.7" />
              </g>
            </svg>
          </div>

          {/* Right: Heading + Minimal FAQ Accordion */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#171717] sm:text-4xl">
              Stay Curious.{" "}
              <span className="text-[#F47B20]">Start Creating.</span>
            </h2>
            <p className="mt-2 text-sm text-[#666666]">
              Clear answers about the 45-day Python Programming curriculum,
              tools, and admissions.
            </p>

            <div className="mt-5 divide-y divide-[#D1C4B4] border-y border-[#D1C4B4]">
              {PYTHON_FAQS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.number}
                    className={`faq-row transition-colors duration-200 ${
                      isOpen
                        ? "bg-[#FAF7F2]/80 px-4 py-4 -mx-4 rounded-lg"
                        : "py-4"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B20]"
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`text-xs font-bold tracking-wider ${
                            isOpen ? "text-[#F47B20]" : "text-[#777777]"
                          }`}
                        >
                          {faq.number}
                        </span>
                        <span
                          className={`text-sm font-bold transition-colors sm:text-base ${
                            isOpen
                              ? "text-[#F47B20]"
                              : "text-[#171717] hover:text-[#F47B20]"
                          }`}
                        >
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-[#F47B20] bg-[#F47B20] text-white"
                            : "border-[#C8B699] text-[#171717]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-2.5 pl-8 pr-10 text-sm leading-relaxed text-[#555555]">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-7">
          <div className="h-px w-full bg-[#D1C4B4]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#666666]">ASK &middot; LEARN &middot; BUILD</p>
            <p className="text-[#F47B20]">CCWS ACADEMY</p>
          </div>
        </div>
      </div>
    </section>
  );
}
