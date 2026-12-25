import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";

import {
  ArrowUpRight,
  Headset,
  MessagesSquare,
  GraduationCap,
  MessageCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==================== FAQ DATA ====================

const faqs = [
  {
    id: "01",
    question: "Do I need prior coding experience?",
    answer:
      "You can begin with programming fundamentals and gradually progress towards building full-stack web applications using the MERN ecosystem.",
  },
  {
    id: "02",
    question: "What is the duration of the course?",
    answer:
      "The MERN Stack Development course follows a six-month structured learning journey covering frontend, backend, databases and deployment.",
  },
  {
    id: "03",
    question: "Will I work on real-world projects?",
    answer:
      "Practical projects help you apply your technical knowledge, strengthen your problem-solving skills and understand real-world development workflows.",
  },
  {
    id: "04",
    question: "Which technologies will I learn?",
    answer:
      "Explore MongoDB, Express.js, React.js, Node.js, JavaScript and supporting technologies used in modern full-stack development.",
  },
  {
    id: "05",
    question: "Will I receive career guidance?",
    answer:
      "Connect with our academy team to learn about available career guidance, interview preparation and professional development support.",
  },
  {
    id: "06",
    question: "How can I apply for admission?",
    answer:
      "Connect with our admission team to learn about upcoming batches, eligibility, enrolment details and the admission process.",
  },
];

// ==================== MAIN COMPONENT ====================

export default function MERNFAQ() {
  const sectionRef = useRef(null);
  const questionRef = useRef(null);
  const answerRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [typing, setTyping] = useState(false);

  const activeFAQ = faqs[activeIndex];

  // ==================== SCROLL ANIMATION ====================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          tl.from("[data-faq-eyebrow]", {
            opacity: 0,
            y: 15,
            duration: 0.5,
          })

            .from(
              "[data-faq-heading]",
              {
                yPercent: 110,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
              },
              "-=0.2"
            )

            .from(
              "[data-faq-description]",
              {
                opacity: 0,
                y: 20,
                duration: 0.6,
              },
              "-=0.5"
            )

            .from(
              "[data-faq-item]",
              {
                opacity: 0,
                x: -25,
                duration: 0.5,
                stagger: 0.12,
                ease: "power2.out",
              },
              "-=0.3"
            )

            .from(
              "[data-faq-chat]",
              {
                opacity: 0,
                y: 25,
                scale: 0.98,
                duration: 0.8,
                ease: "power3.out",
              },
              "-=0.8"
            )

            .from(
              "[data-faq-footer]",
              {
                opacity: 0,
                duration: 0.5,
              },
              "-=0.3"
            );
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  // ==================== TYPING DELAY ====================

  useEffect(() => {
    if (!typing) return;

    const timer = setTimeout(() => {
      setTyping(false);
    }, 850);

    return () => clearTimeout(timer);
  }, [activeIndex, typing]);

  // ==================== QUESTION REVEAL ====================

  useLayoutEffect(() => {
    if (
      !questionRef.current ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        questionRef.current,
        {
          opacity: 0,
          x: 20,
          y: 5,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex]);

  // ==================== ANSWER REVEAL ====================

  useLayoutEffect(() => {
    if (
      typing ||
      !answerRef.current ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        answerRef.current,
        {
          opacity: 0,
          x: -18,
          y: 8,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeIndex, typing]);

  // ==================== SELECT QUESTION ====================

  const handleQuestion = (index) => {
    if (index === activeIndex) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setActiveIndex(index);
    setTyping(!reducedMotion);
  };

  return (
    <section
      ref={sectionRef}
      id="mern-faq"
      className="overflow-hidden bg-[#F5F1EC] py-8 lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">

        {/* ==================== EYEBROW ==================== */}

        <div
          data-faq-eyebrow
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCD0C3] pb-3"
        >
          <div className="flex items-center gap-3">

            <span className="h-px w-7 bg-[#F97316]" />

            <span className="text-[10px] font-semibold tracking-[0.17em] text-[#EA580C] sm:text-xs">
              LET'S TALK ABOUT YOUR FUTURE
            </span>

          </div>

          <span className="text-[10px] tracking-[0.15em] text-[#82766A] sm:text-xs">
            07 / FREQUENTLY ASKED QUESTIONS
          </span>

        </div>

        {/* ==================== HEADING ==================== */}

        <div className="mb-6 mt-5 grid items-end gap-4 lg:grid-cols-2">

          <h2 className="text-[clamp(32px,3.2vw,48px)] font-semibold leading-[1.1] tracking-[-0.045em] text-[#141414]">

            <span className="block overflow-hidden">
              <span
                data-faq-heading
                className="block"
              >
                You Ask.
              </span>
            </span>

            <span className="block overflow-hidden">
              <span
                data-faq-heading
                className="block text-[#EA580C]"
              >
                We Guide.
              </span>
            </span>

          </h2>

          <p
            data-faq-description
            className="max-w-[490px] text-sm leading-relaxed text-[#756D65] lg:justify-self-end lg:text-base"
          >
            Every great journey begins with a
            conversation. Get the clarity you need
            before taking your next step in technology.
          </p>

        </div>

        {/* ==================== MAIN GRID ==================== */}

        <div className="grid items-stretch gap-5 lg:grid-cols-[43fr_57fr] lg:gap-8">

          {/* ==================== LEFT QUESTIONS ==================== */}

          <div className="flex min-w-0 flex-col">

            <div className="mb-3 flex items-center justify-between">

              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#82766A]">
                CHOOSE YOUR QUESTION
              </span>

              <span className="text-[10px] font-medium tracking-wider text-[#EA580C]">
                06 QUESTIONS
              </span>

            </div>

            <div className="flex flex-1 flex-col gap-2">

              {faqs.map((faq, index) => {
                const isActive =
                  activeIndex === index;

                return (
                  <button
                    key={faq.id}
                    data-faq-item
                    type="button"
                    aria-pressed={isActive}
                    onClick={() =>
                      handleQuestion(index)
                    }
                    className={`group flex min-h-[48px] w-full flex-1 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                      isActive
                        ? "border-[#141414] bg-[#141414] text-white"
                        : "border-[#E5D9CE] bg-white text-[#141414] hover:border-[#F97316]"
                    }`}
                  >

                    <MessageCircle
                      size={18}
                      strokeWidth={1.6}
                      className="shrink-0 text-[#F97316]"
                    />

                    <span className="flex-1 text-sm font-medium leading-snug">
                      {faq.question}
                    </span>

                    <ArrowUpRight
                      size={16}
                      className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                        isActive
                          ? "text-[#F97316]"
                          : "text-[#A18C79]"
                      }`}
                    />

                  </button>
                );
              })}

            </div>
          </div>

          {/* ==================== RIGHT CHAT PANEL ==================== */}

          <div
            data-faq-chat
            className="flex min-h-[340px] min-w-0 flex-col overflow-hidden rounded-xl border border-[#DED3C7] bg-white"
          >

            {/* ==================== CHAT HEADER ==================== */}

            <div className="flex items-center gap-3 bg-[#141414] px-5 py-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F97316]">

                <Headset
                  size={21}
                  strokeWidth={1.7}
                  className="text-white"
                />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="text-sm font-semibold text-white">
                  CCWS Academy
                </h3>

                <p className="mt-0.5 text-[11px] text-white/60">
                  Your learning companion
                </p>

              </div>

              <MessagesSquare
                size={21}
                strokeWidth={1.6}
                className="shrink-0 text-[#F97316]"
              />

            </div>

            {/* ==================== CHAT BODY ==================== */}

            <div className="relative flex flex-1 flex-col gap-4 overflow-hidden px-4 py-4 sm:px-6">

              {/* Subtle dotted background */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(#D9CABB_0.7px,transparent_0.7px)] bg-size-[18px_18px] opacity-20"
              />

              <div className="relative flex items-center gap-3">

                <span className="h-px flex-1 bg-[#E8DED4]" />

                <span className="text-center text-[9px] tracking-[0.16em] text-[#948373]">
                  LET'S GET YOU STARTED
                </span>

                <span className="h-px flex-1 bg-[#E8DED4]" />

              </div>

              {/* ==================== STUDENT MESSAGE ==================== */}

              <div className="relative flex justify-end">

                <div
                  ref={questionRef}
                  className="max-w-[88%] rounded-xl rounded-tr-sm bg-[#141414] px-4 py-3 text-white"
                >

                  <p className="text-sm leading-relaxed">
                    {activeFAQ.question}
                  </p>

                  <span className="mt-1 block text-right text-[9px] text-white/50">
                    Student
                  </span>

                </div>

              </div>

              {/* ==================== MENTOR MESSAGE ==================== */}

              <div className="relative flex min-h-[110px] items-start gap-2.5">

                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F97316]">

                  <GraduationCap
                    size={17}
                    strokeWidth={1.7}
                    className="text-white"
                  />

                </div>

                <div className="max-w-[88%] min-w-0">

                  <p className="mb-1.5 text-[10px] font-medium text-[#948373]">
                    Academy Mentor
                  </p>

                  <div
                    aria-live="polite"
                    aria-atomic="true"
                  >

                    {typing ? (

                      /* TYPING ANIMATION */

                      <div className="flex w-fit items-center gap-1.5 rounded-xl rounded-tl-sm border border-[#E9DFD5] bg-[#F5F1EC] px-5 py-4">

                        {[0, 1, 2].map((dot) => (
                          <span
                            key={dot}
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full bg-[#F97316] motion-safe:animate-bounce ${
                              dot === 1
                                ? "[animation-delay:150ms]"
                                : dot === 2
                                ? "[animation-delay:300ms]"
                                : ""
                            }`}
                          />
                        ))}

                        <span className="sr-only">
                          Preparing answer
                        </span>

                      </div>

                    ) : (

                      /* MENTOR ANSWER */

                      <div
                        ref={answerRef}
                        className="rounded-xl rounded-tl-sm border border-[#E9DFD5] bg-[#F5F1EC] px-4 py-3"
                      >

                        <p className="text-sm leading-[1.7] text-[#514A43]">
                          {activeFAQ.answer}
                        </p>

                      </div>

                    )}

                  </div>
                </div>
              </div>

              {/* ==================== CHAT COUNTER ==================== */}

              <div className="relative mt-auto flex items-center justify-between pt-1">

                <span className="text-[9px] tracking-[0.15em] text-[#948373]">
                  COURSE GUIDANCE
                </span>

                <span className="text-[11px] font-semibold text-[#EA580C]">
                  {activeFAQ.id} / 06
                </span>

              </div>

            </div>

            {/* ==================== CHAT FOOTER ==================== */}

            <div className="flex items-center justify-between gap-3 border-t border-[#E8DED4] bg-[#FCFAF8] px-4 py-3 sm:px-5">

              <div>

                <p className="text-sm font-semibold text-[#141414]">
                  Still have questions?
                </p>

                <p className="mt-0.5 text-[11px] text-[#82766A]">
                  Connect with our admission team.
                </p>

              </div>

              <Link
                to="/contact"
                aria-label="Contact the admission team"
                className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F97316] text-white transition-colors duration-300 hover:bg-[#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </Link>

            </div>
          </div>
        </div>

        {/* ==================== BOTTOM STRIP ==================== */}

        <div
          data-faq-footer
          className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD0C3] pt-3"
        >

          <span className="text-[10px] tracking-[0.16em] text-[#82766A]">
            ASK · EXPLORE · UNDERSTAND
          </span>

          {/* Progress indicators */}

          <div className="flex items-center gap-1.5">

            {faqs.map((faq, index) => (
              <button
                key={faq.id}
                type="button"
                aria-label={`Select question ${index + 1}`}
                aria-pressed={activeIndex === index}
                onClick={() => handleQuestion(index)}
                className="flex h-5 cursor-pointer items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#F97316]"
              >

                <span
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-[#F97316]"
                      : "w-2.5 bg-[#CDBDAD]"
                  }`}
                />

              </button>
            ))}

          </div>

          <span className="text-[10px] font-medium tracking-[0.15em] text-[#EA580C]">
            YOUR JOURNEY STARTS HERE
          </span>

        </div>

      </div>
    </section>
  );
}