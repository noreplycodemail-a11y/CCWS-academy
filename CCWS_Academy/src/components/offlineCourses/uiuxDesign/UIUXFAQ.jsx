import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Minus, Plus } from "lucide-react";
import { uiuxFAQData } from "../../../data/uiuxFAQData";

gsap.registerPlugin(ScrollTrigger);

export default function UIUXFAQ() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  const toggleQuestion = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !section.isConnected) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(section);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      const headerItems = select("[data-faq-header]");
      if (headerItems.length) {
        tl.fromTo(
          headerItems,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0
        );
      }

      const topDivider = select("[data-faq-divider-top]");
      if (topDivider.length) {
        tl.fromTo(
          topDivider,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.65,
            immediateRender: false,
            clearProps: "transform",
          },
          0.08
        );
      }

      const heading = select("[data-faq-heading]");
      if (heading.length) {
        tl.fromTo(
          heading,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.16
        );
      }

      const board = select("[data-faq-board]");
      if (board.length) {
        tl.fromTo(
          board,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.55,
            immediateRender: false,
            clearProps: "opacity",
          },
          0.25
        );
      }

      const sticky = select("[data-faq-sticky]");
      if (sticky.length) {
        tl.fromTo(
          sticky,
          { x: -18, y: -18, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.6,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.4
        );
      }

      const questionArt = select("[data-faq-qmark]");
      if (questionArt.length) {
        tl.fromTo(
          questionArt,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.65,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.6
        );
      }

      const palette = select("[data-faq-palette]");
      if (palette.length) {
        tl.fromTo(
          palette,
          { x: -14, y: 16, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.6,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.8
        );
      }

      const typo = select("[data-faq-typo]");
      if (typo.length) {
        tl.fromTo(
          typo,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.95
        );
      }

      const arrow = select("[data-faq-arrow]");
      if (arrow.length) {
        tl.fromTo(
          arrow,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.5,
            immediateRender: false,
            clearProps: "opacity",
          },
          1.1
        );
      }

      const faqRows = select("[data-faq-row]");
      if (faqRows.length) {
        tl.fromTo(
          faqRows,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          0.55
        );
      }

      const footer = select("[data-faq-footer]");
      if (footer.length) {
        tl.fromTo(
          footer,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          1.35
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Frequently Asked Questions"
      className="bg-white py-10 text-[#141414] sm:py-12"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span
            data-faq-header
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F97316]"
          >
            CURIOSITY IS WHERE CREATIVITY BEGINS
          </span>
          <span
            data-faq-header
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#666666]"
          >
            07 / FREQUENTLY ASKED QUESTIONS
          </span>
        </div>

        <div
          data-faq-divider-top
          className="h-px w-full bg-[#E5E5E5]"
          aria-hidden="true"
        />

        {/* Left-aligned Two-Line Heading */}
        <div data-faq-heading className="max-w-2xl pt-6 pb-7">
          <h2 className="text-[34px] font-bold leading-[1.12] tracking-[-0.03em] sm:text-[40px] lg:text-[44px]">
            <span className="block text-[#141414]">Every Great Design</span>
            <span className="block text-[#F97316]">Starts With a Question.</span>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#666666] sm:text-[15px]">
            Find answers to your questions and take the next step in your
            creative journey with confidence.
          </p>
        </div>

        {/* 40/60 Two-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          {/* Left Column — Creative Moodboard */}
          <div
            data-faq-board
            aria-hidden="true"
            className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F5F1EC] p-5 sm:p-7"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(20,20,20,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.03) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {/* Element 02 — Creative Sticky Note */}
              <div
                data-faq-sticky
                className="relative -rotate-3 rounded-lg border border-[#D4BEA3] bg-[#E7D2B8] p-4 shadow-[0_10px_20px_-14px_rgba(20,20,20,0.28)] transition-all duration-300 hover:-translate-y-1 hover:-rotate-1"
              >
                {/* Tape detail */}
                <span className="absolute -top-2 left-1/2 h-3.5 w-10 -translate-x-1/2 rounded-xs bg-white/55" />
                <p className="text-[15px] font-bold text-[#141414]">
                  What if...?
                </p>
                <div className="mt-2.5 space-y-1.5">
                  <span className="block h-0.5 w-4/5 rounded bg-[#141414]/20" />
                  <span className="block h-0.5 w-3/5 rounded bg-[#141414]/15" />
                  <span className="block h-0.5 w-2/3 rounded bg-[#F97316]/45" />
                </div>
              </div>

              {/* Element 01 — Large Question Mark Artwork */}
              <div
                data-faq-qmark
                className="relative flex rotate-[5deg] flex-col items-center justify-center rounded-xl bg-[#141414] px-4 py-6 text-center shadow-[0_16px_30px_-16px_rgba(20,20,20,0.45)] transition-all duration-300 hover:-translate-y-1 hover:rotate-[2deg]"
              >
                <span className="text-[54px] font-extrabold leading-none text-[#F97316]">
                  ?
                </span>
                <span className="mt-2 text-[9px] font-bold uppercase tracking-[0.24em] text-white">
                  STAY CURIOUS
                </span>
              </div>

              {/* Element 03 — Color Palette Card */}
              <div
                data-faq-palette
                className="rounded-xl border border-[#E5DDD3] bg-[#FFFCF6] p-4 shadow-[0_10px_22px_-16px_rgba(20,20,20,0.2)] transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#666666]">
                  CREATIVE THINKING
                </span>
                <div className="mt-3 flex items-center gap-2.5">
                  <span className="h-6 w-6 rounded-full bg-[#141414]" />
                  <span className="h-6 w-6 rounded-full bg-[#F97316]" />
                  <span className="h-6 w-6 rounded-full bg-[#E7D2B8]" />
                  <span className="h-6 w-6 rounded-full border border-[#D8CEC2] bg-[#F5F1EC]" />
                </div>
              </div>

              {/* Element 04 — Typography Sample */}
              <div
                data-faq-typo
                className="relative rounded-xl border border-dashed border-[#C7BEB3] bg-[#FFFCF6]/75 p-4 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Selection handles */}
                <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#F97316] bg-white" />
                <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#F97316] bg-white" />
                <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#F97316] bg-white" />
                <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-[#F97316] bg-white" />

                <p className="text-[30px] font-extrabold leading-none tracking-tight text-[#141414]">
                  Aa<span className="text-[#F97316]">.</span>
                </p>
                <span className="mt-2 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#666666]">
                  THINK DIFFERENTLY
                </span>
              </div>
            </div>

            {/* Element 05 — Orange Curved Arrow & Decorative Detail */}
            <svg
              data-faq-arrow
              viewBox="0 0 240 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mt-3 h-7 w-full select-none"
            >
              <path
                d="M18 26 C72 6, 155 6, 212 22"
                stroke="#F97316"
                strokeWidth="1.75"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <path
                d="M206 16 L214 23 L204 26"
                stroke="#F97316"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Right Column — Premium FAQ Accordion */}
          <div className="divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
            {uiuxFAQData.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `uiux-faq-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  data-faq-row
                  className={`transition-colors duration-300 ${
                    isOpen ? "rounded-xl bg-[#141414] text-white" : "bg-white"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleQuestion(index)}
                    className={`group flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] sm:px-5 ${
                      !isOpen ? "hover:bg-[#F5F1EC]/60" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="text-[12px] font-bold tracking-[0.14em] text-[#F97316]">
                        {item.id}
                      </span>
                      <span
                        className={`text-[15px] font-semibold leading-snug transition-colors duration-300 sm:text-[16px] ${
                          isOpen
                            ? "text-white"
                            : "text-[#141414] group-hover:text-[#F97316]"
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 transition-transform duration-300 ${
                        isOpen ? "text-[#F97316]" : "text-[#141414] group-hover:text-[#F97316]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {/* Smooth CSS Grid Height Transition */}
                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 pl-11 text-[13.5px] leading-relaxed text-[#B5B5B5] sm:px-5 sm:pb-5 sm:pl-12 sm:text-[14px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div
          data-faq-footer
          className="mt-8 h-px w-full bg-[#E5E5E5]"
          aria-hidden="true"
        />
        <div
          data-faq-footer
          className="flex flex-wrap items-center justify-between gap-2 pt-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#666666] sm:text-[11px]">
            ASK · EXPLORE · UNDERSTAND
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316] sm:text-[11px]">
            STAY CURIOUS. KEEP CREATING.
          </span>
        </div>
      </div>
    </section>
  );
}
