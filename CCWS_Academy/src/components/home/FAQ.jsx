import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CalendarCheck,
  Code2,
  Laptop,
  MessageSquareText,
} from "lucide-react";

import maleStudentImg from "../../assets/images/faq1.png";
import femaleStudentImg from "../../assets/images/faq2.png";

gsap.registerPlugin(ScrollTrigger);

const faqItems = [
  {
    id: "beginner-friendly",
    question: "Can a complete beginner join?",
    icon: BookOpen,
    answer:
      "Yes. Our courses focus on building strong technical foundations from the basics, supported by live mentor-led classes and small batches for personal attention. Our team can also guide you to the right starting program.",
  },
  {
    id: "class-format",
    question: "Are classes online or offline?",
    icon: Laptop,
    answer:
      "Training is delivered through live mentor-led sessions in small batches, backed by our Lucknow center in Sarvodaya Nagar, Indira Nagar. Contact our team directly to check current batch modes and schedule availability.",
  },
  {
    id: "real-world-projects",
    question: "Will I work on real-world projects?",
    icon: Code2,
    answer:
      "Yes. Practical, project-based learning is core to CCWS Academy — you will apply modern tools on live, industry-relevant projects with code reviews and team mentorship to build a real portfolio.",
  },
  {
    id: "placement-assistance",
    question: "Do you provide placement assistance?",
    icon: Briefcase,
    answer:
      "We offer structured career guidance and support, including resume preparation, technical interview practice, DSA problem-solving sessions, and project portfolio mentoring to help you prepare confidently for career opportunities.",
  },
  {
    id: "free-demo",
    question: "Is the demo class free?",
    icon: CalendarCheck,
    answer:
      "Yes, you can book a free demo class with zero cost before enrolling. It lets you experience our teaching style, interact with industry mentors, and ask questions about your chosen learning track.",
  },
];

const FAQ = () => {
  const sectionRef = useRef(null);
  const answerContentRef = useRef(null);
  const tabButtonRefs = useRef([]);
  const hasMountedRef = useRef(false);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeFaq = faqItems[selectedIndex];

  // Scroll-triggered entrance animations with prefers-reduced-motion support
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        tl.from(".faq-heading-reveal", {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          clearProps: "transform,opacity",
        })
          .from(
            ".faq-left-student",
            {
              x: -36,
              opacity: 0,
              duration: 0.75,
              clearProps: "transform,opacity",
            },
            0.18
          )
          .from(
            ".faq-right-student",
            {
              x: 36,
              opacity: 0,
              duration: 0.75,
              clearProps: "transform,opacity",
            },
            0.18
          )
          .from(
            ".faq-question-btn",
            {
              y: 16,
              opacity: 0,
              duration: 0.5,
              stagger: 0.07,
              clearProps: "transform,opacity",
            },
            0.22
          )
          .from(
            ".faq-answer-panel",
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.28
          )
          .from(
            ".faq-doodle-fade",
            {
              opacity: 0,
              scale: 0.92,
              duration: 0.6,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.35
          );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Smooth fade-up animation whenever selected answer changes
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const answerEl = answerContentRef.current;
    if (!answerEl) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const tween = gsap.fromTo(
      answerEl,
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.36,
        ease: "power2.out",
        clearProps: "transform,opacity",
      }
    );

    return () => tween.kill();
  }, [selectedIndex]);

  // Accessible arrow-key navigation across vertical FAQ tabs
  const handleQuestionKeyDown = (event, index) => {
    let nextIndex = null;

    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % faqItems.length;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + faqItems.length) % faqItems.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = faqItems.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedIndex(nextIndex);
      tabButtonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="relative w-full overflow-x-clip bg-[#FCF5ED] py-11 sm:py-12 lg:py-14"
    >
      <div className="relative mx-auto w-full max-w-[1280px] px-4 md:px-8">
        {/* Subtle Decorative Dashed Curved Lines (Desktop) */}
        <svg
          viewBox="0 0 1200 180"
          fill="none"
          aria-hidden="true"
          className="faq-doodle-fade pointer-events-none absolute left-1/2 top-[118px] hidden w-[92%] max-w-[1060px] -translate-x-1/2 lg:block"
        >
          <path
            d="M110 140 C 175 45, 290 25, 395 62"
            stroke="#F97316"
            strokeOpacity="0.28"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <path
            d="M1090 140 C 1025 45, 910 25, 805 62"
            stroke="#F97316"
            strokeOpacity="0.28"
            strokeWidth="1.75"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle cx="395" cy="62" r="3.5" fill="#F97316" fillOpacity="0.45" />
          <circle cx="805" cy="62" r="3.5" fill="#F97316" fillOpacity="0.45" />
        </svg>

        {/* ============================== */}
        {/* Section Header                 */}
        {/* ============================== */}
        <div className="relative z-10 mx-auto max-w-[740px] text-center">
          <div className="faq-heading-reveal mb-2.5 inline-flex items-center justify-center gap-3">
            <span
              className="h-px w-8 bg-[#F97316]/60 sm:w-12"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F97316] sm:text-sm">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]"
                aria-hidden="true"
              />
              <span>HAVE QUESTIONS?</span>
            </span>
            <span
              className="h-px w-8 bg-[#F97316]/60 sm:w-12"
              aria-hidden="true"
            />
          </div>

          <h2
            id="faq-heading"
            className="faq-heading-reveal font-sans text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.14] tracking-[-0.035em]"
          >
            <span className="text-[#111111]">Your Questions. </span>
            <span className="text-[#F97316]">Our Answers.</span>
          </h2>

          <p className="faq-heading-reveal mx-auto mt-2.5 max-w-[600px] text-[15px] leading-[1.65] text-[#525252] sm:text-base">
            Everything you need to know before starting your learning journey.
          </p>
        </div>

        {/* ============================== */}
        {/* Four-Column FAQ Composition    */}
        {/* ============================== */}
        <div className="relative z-10 mt-8 grid grid-cols-1 items-center gap-6 sm:mt-9 md:grid-cols-2 md:items-center md:gap-6 lg:grid-cols-[0.72fr_1.28fr_1.28fr_0.72fr] lg:items-center lg:gap-5 xl:grid-cols-[0.78fr_1.24fr_1.24fr_0.78fr] xl:gap-6">
          {/* 1. Left Student + Organic Orange Backdrop */}
          <div className="faq-left-student relative hidden lg:flex lg:items-end lg:justify-center">
            <div className="relative mx-auto flex h-[310px] w-full max-w-[235px] items-end justify-center overflow-hidden rounded-b-[32px] xl:h-[340px]">
              {/* Organic Orange Blob Shape */}
              <svg
                viewBox="0 0 260 280"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 w-[98%] -translate-x-1/2"
              >
                <path
                  d="M16 278 C6 214, 20 118, 72 62 C124 6, 198 24, 234 90 C264 146, 256 226, 244 278 Z"
                  fill="#F97316"
                />
                <circle
                  cx="34"
                  cy="52"
                  r="6"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeOpacity="0.45"
                />
                <path
                  d="M214 26 L218 16 M224 34 L234 29 M223 45 L233 48"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.55"
                />
              </svg>

              <img
                src={maleStudentImg}
                alt="CCWS Academy student working on a laptop"
                loading="lazy"
                className="relative z-10 h-[96%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_10px_22px_rgba(17,17,17,0.12)]"
              />
            </div>
          </div>

          {/* 2. Center-Left Question Pill Buttons */}
          <div
            role="tablist"
            aria-label="Frequently asked questions"
            aria-orientation="vertical"
            className="flex flex-col gap-3"
          >
            {faqItems.map((item, index) => {
              const Icon = item.icon;
              const isSelected = index === selectedIndex;

              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabButtonRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`faq-tab-${item.id}`}
                  aria-selected={isSelected}
                  aria-controls="faq-answer-panel"
                  onClick={() => setSelectedIndex(index)}
                  onKeyDown={(event) => handleQuestionKeyDown(event, index)}
                  className={`faq-question-btn group flex w-full items-center justify-between gap-3 rounded-full border px-4 py-3 text-left transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none sm:px-5 sm:py-3.5 ${
                    isSelected
                      ? "border-[#F97316] bg-[#F97316] text-white shadow-[0_10px_24px_-8px_rgba(249,115,22,0.48)] focus-visible:outline-[#111111]"
                      : "border-[#E8DDD1] bg-white text-[#111111] shadow-[0_4px_14px_rgba(17,17,17,0.03)] hover:border-[#F97316]/60 hover:bg-[#FFFDFB] hover:shadow-[0_8px_20px_-8px_rgba(249,115,22,0.2)] focus-visible:outline-[#F97316]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-[#FFF3E8] text-[#F97316]"
                      }`}
                    >
                      <Icon size={16} strokeWidth={2} aria-hidden="true" />
                    </span>

                    <span className="text-[13.5px] font-semibold leading-snug sm:text-[14.5px]">
                      {item.question}
                    </span>
                  </span>

                  <ArrowRight
                    size={16}
                    strokeWidth={2.1}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-300 ${
                      isSelected
                        ? "translate-x-0.5 text-white"
                        : "text-[#111111]/55 group-hover:translate-x-0.5 group-hover:text-[#F97316]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* 3. Center-Right Black Speech-Bubble Answer Panel */}
          <div className="faq-answer-panel relative">
            {/* Desktop / Tablet Left-Facing Speech Bubble Pointer */}
            <svg
              viewBox="0 0 18 28"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -left-[15px] top-[34%] hidden h-7 w-[18px] md:block"
            >
              <path d="M18 0 L0 14 L18 28 Z" fill="#222222" />
            </svg>

            {/* Mobile Upward Speech Bubble Pointer */}
            <svg
              viewBox="0 0 28 16"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -top-[13px] left-10 h-4 w-7 md:hidden"
            >
              <path d="M0 16 L14 0 L28 16 Z" fill="#222222" />
            </svg>

            <div
              id="faq-answer-panel"
              role="tabpanel"
              aria-labelledby={`faq-tab-${activeFaq.id}`}
              aria-live="polite"
              className="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/10 bg-[#222222] p-6 text-white shadow-[0_18px_40px_-14px_rgba(17,17,17,0.28)] sm:min-h-[280px] sm:p-7 md:min-h-[312px]"
            >
              {/* Subtle Decorative Accent Inside Bubble */}
              <svg
                viewBox="0 0 110 110"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 opacity-20"
              >
                <circle
                  cx="55"
                  cy="55"
                  r="42"
                  stroke="#F97316"
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                />
              </svg>

              <div>
                {/* Header Label */}
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F97316]/15 text-[#F97316]">
                    <MessageSquareText
                      size={18}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F97316]">
                    Answer
                  </span>
                </div>

                {/* Selected Answer Content */}
                <div ref={answerContentRef} className="mt-5">
                  <p className="text-[13px] font-semibold text-white/60">
                    {activeFaq.question}
                  </p>
                  <p className="mt-2.5 text-[15.5px] font-medium leading-[1.72] text-white sm:text-[16.5px]">
                    {activeFaq.answer}
                  </p>
                </div>
              </div>

              {/* Minimal Orange Hand-Drawn Underline */}
              <div className="mt-6 flex items-center justify-between pt-2">
                <svg
                  viewBox="0 0 175 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-3.5 w-[145px] sm:w-[175px]"
                >
                  <path
                    d="M3 11.5 C 46 3.5, 114 3.5, 171 8.5"
                    stroke="#F97316"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M22 14 C 66 9.5, 118 9.2, 154 11.5"
                    stroke="#FB923C"
                    strokeWidth="1.6"
                    strokeOpacity="0.65"
                    strokeLinecap="round"
                  />
                </svg>

                <span
                  aria-hidden="true"
                  className="text-[11px] font-semibold tracking-[0.1em] text-white/40"
                >
                  0{selectedIndex + 1} / 0{faqItems.length}
                </span>
              </div>
            </div>
          </div>

          {/* 4. Right Student + Soft Peach Backdrop */}
          <div className="faq-right-student relative hidden lg:flex lg:items-end lg:justify-center">
            <div className="relative mx-auto flex h-[310px] w-full max-w-[235px] items-end justify-center overflow-hidden rounded-b-[32px] xl:h-[340px]">
              {/* Soft Peach Organic Blob Shape */}
              <svg
                viewBox="0 0 260 280"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 w-[98%] -translate-x-1/2"
              >
                <path
                  d="M244 278 C254 214, 240 118, 188 62 C136 6, 62 24, 26 90 C-4 146, 4 226, 16 278 Z"
                  fill="#FAD9BC"
                />
                <path
                  d="M20 120 Q 12 88, 30 62"
                  stroke="#F97316"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                  strokeDasharray="4 5"
                  strokeLinecap="round"
                />
                <circle
                  cx="228"
                  cy="54"
                  r="5.5"
                  fill="#F97316"
                  fillOpacity="0.35"
                />
              </svg>

              <img
                src={femaleStudentImg}
                alt="CCWS Academy student holding a notebook"
                loading="lazy"
                className="relative z-10 h-[96%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_10px_22px_rgba(17,17,17,0.1)]"
              />
            </div>
          </div>
        </div>

        {/* ============================== */}
        {/* Bottom Contact Link            */}
        {/* ============================== */}
        <div className="faq-heading-reveal mt-8 text-center sm:mt-9">
          <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-[14.5px] font-medium text-[#525252] sm:text-[15.5px]">
            <span>Still have questions?</span>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1 font-bold text-[#F97316] transition-colors duration-300 hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
            >
              <span>Contact Us</span>
              <ArrowUpRight
                size={16}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
