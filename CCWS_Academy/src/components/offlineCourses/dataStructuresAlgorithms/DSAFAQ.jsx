import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

gsap.registerPlugin(ScrollTrigger);

const DSA_FAQS = [
  {
    number: "01",
    question: "Who can enroll in the DSA course?",
    answer:
      "Students, aspiring software developers, and learners who want to strengthen their logical thinking and problem-solving skills can enroll in this offline program.",
  },
  {
    number: "02",
    question: "What is the duration of the program?",
    answer:
      "The Data Structures & Algorithms course is a 45-day focused offline program designed around structured concepts and practical problem solving.",
  },
  {
    number: "03",
    question: "Is prior programming knowledge required?",
    answer:
      "Basic familiarity with programming fundamentals helps, and the course begins by reinforcing variables, conditions, loops, functions, and recursion before moving into core data structures.",
  },
  {
    number: "04",
    question: "What topics will I learn during the course?",
    answer:
      "You will cover linear and non-linear data structures (arrays, linked lists, stacks, queues, trees, BSTs, heaps, graphs), searching and sorting, and algorithmic paradigms like greedy, backtracking, and dynamic programming.",
  },
  {
    number: "05",
    question: "How will DSA help in my career?",
    answer:
      "Strong algorithmic thinking supports technical interviews and helps you write cleaner, more efficient code across software, backend, and full-stack development roles.",
  },
];

export default function DSAFAQ() {
  const sectionRef = useRef(null);
  const fillLayerRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);
  const { openEnquiry } = useEnquiryModal();

  useLayoutEffect(() => {
    const root = sectionRef.current;
    const fillEl = fillLayerRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      if (fillEl) {
        gsap.set(fillEl, { clipPath: "inset(0 0% 0 0)" });
      }
      return;
    }

    const ctx = gsap.context(() => {
      const headers = root.querySelectorAll(".dsafaq-header");
      const faqText = root.querySelector(".dsafaq-typo");
      const leftContent = root.querySelectorAll(".dsafaq-left-item");
      const rows = root.querySelectorAll(".dsafaq-row");

      const entranceTl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (headers.length) {
        entranceTl.from(headers, { y: 10, opacity: 0, stagger: 0.08, duration: 0.4 }, 0);
      }
      if (faqText) {
        entranceTl.from(faqText, { y: 16, opacity: 0, duration: 0.55 }, 0.2);
      }
      if (leftContent.length) {
        entranceTl.from(
          leftContent,
          { y: 12, opacity: 0, stagger: 0.1, duration: 0.45, clearProps: "transform,opacity" },
          0.45
        );
      }
      if (rows.length) {
        entranceTl.from(
          rows,
          { y: 12, opacity: 0, stagger: 0.1, duration: 0.45, clearProps: "transform,opacity" },
          0.6
        );
      }

      // Independent repeating left-to-right color-fill animation
      if (fillEl) {
        const fillTl = gsap.timeline({
          repeat: -1,
          paused: true,
        });

        fillTl
          .fromTo(
            fillEl,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 2.5, ease: "power1.inOut" }
          )
          .to(fillEl, { duration: 1.5 })
          .to(fillEl, {
            clipPath: "inset(0 0% 0 100%)",
            duration: 2.5,
            ease: "power1.inOut",
          })
          .set(fillEl, { clipPath: "inset(0 100% 0 0)" })
          .to(fillEl, { duration: 0.8 });

        ScrollTrigger.create({
          trigger: root,
          start: "top 85%",
          end: "bottom top",
          onEnter: () => fillTl.play(),
          onEnterBack: () => fillTl.play(),
          onLeave: () => fillTl.pause(),
          onLeaveBack: () => fillTl.pause(),
        });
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
        {/* Top Editorial Header */}
        <div className="dsafaq-header flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">BEFORE YOUR NEXT STEP</span>
          <span className="text-[#777777]">07 / FREQUENTLY ASKED QUESTIONS</span>
        </div>
        <div className="dsafaq-header mt-3 h-px w-full bg-[#D6CBB9]" />

        {/* Asymmetrical 40 / 60 Two-Column Layout */}
        <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.4fr_0.6fr] lg:gap-12">
          {/* Left Column — Animated FAQ Typography & Contact */}
          <div>
            <div className="dsafaq-typo relative inline-flex items-baseline">
              <div
                className="relative select-none font-extrabold leading-[0.88] tracking-[-0.04em] uppercase"
                style={{ fontSize: "clamp(5.75rem, 11vw, 9.75rem)" }}
              >
                {/* Layer 1: Permanent Outlined FAQ */}
                <span
                  aria-hidden="true"
                  className="block text-transparent"
                  style={{ WebkitTextStroke: "1.5px #CBBDA6" }}
                >
                  FAQ
                </span>

                {/* Layer 2: Animated Orange Fill clipped strictly inside letters */}
                <span
                  ref={fillLayerRef}
                  className="absolute inset-0 block bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #E66B18 0%, #F47B20 55%, #FF9B48 100%)",
                    WebkitBackgroundClip: "text",
                    clipPath: "inset(0 100% 0 0)",
                  }}
                >
                  FAQ
                </span>
              </div>

              <span
                aria-hidden="true"
                className="ml-2 inline-block h-3.5 w-3.5 rounded-full bg-[#F47B20]"
              />
            </div>

            <h2 className="dsafaq-left-item mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#171717] sm:text-4xl">
              Less uncertainty.
              <span className="block text-[#F47B20]">More confidence.</span>
            </h2>

            <p className="dsafaq-left-item mt-2.5 max-w-sm text-sm leading-relaxed text-[#777777]">
              Everything you need to know about your next learning experience.
            </p>

            <button
              type="button"
              onClick={() => openEnquiry("Data Structures & Algorithms")}
              className="dsafaq-left-item group mt-5 inline-flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B20]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white transition-colors duration-300 group-hover:bg-[#F47B20]">
                <MessageCircle className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-xs font-bold text-[#171717]">
                  Need more information?
                </span>
                <span className="block text-xs text-[#777777] group-hover:text-[#F47B20]">
                  We&apos;re here to help.
                </span>
              </span>
            </button>
          </div>

          {/* Right Column — Minimal Editorial FAQ Accordion */}
          <div className="divide-y divide-[#D6CBB9] border-b border-[#D6CBB9]">
            {DSA_FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `dsa-faq-panel-${faq.number}`;
              return (
                <div key={faq.number} className="dsafaq-row py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F47B20]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-lg font-extrabold tracking-tight transition-colors duration-200 sm:text-xl ${
                          isOpen ? "text-[#F47B20]" : "text-[#CBBDA6]"
                        }`}
                      >
                        {faq.number}
                      </span>
                      <span className="text-sm font-bold text-[#171717] sm:text-base">
                        {faq.question}
                      </span>
                    </div>

                    <span className="shrink-0">
                      {isOpen ? (
                        <ArrowUpRight className="h-4 w-4 text-[#F47B20]" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4 text-[#CBBDA6]" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-2.5 pl-9 pr-8 text-sm leading-relaxed text-[#777777]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Technical Labels */}
        <div className="mt-7">
          <div className="h-px w-full bg-[#D6CBB9]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#777777]">
              07 / KNOWLEDGE BEGINS WITH A QUESTION
            </p>
            <p className="text-[#F47B20]">ASK &middot; LEARN &middot; GROW</p>
          </div>
        </div>
      </div>
    </section>
  );
}
