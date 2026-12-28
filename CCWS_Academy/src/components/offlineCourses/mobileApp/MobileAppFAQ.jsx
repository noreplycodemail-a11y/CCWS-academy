
import { useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bell,
  GraduationCap,
  Clock3,
  Code2,
  Smartphone,
  Layers3,
  ArrowUpRight,
  ChevronDown,
  Check,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ==================== FAQ DATA ====================

const faqs = [
  {
    id: 1,
    category: "Course Eligibility",
    question: "Do I need prior coding experience?",
    answer:
      "The course introduces programming fundamentals before progressing to mobile application development, helping beginners develop their skills step by step.",
    icon: GraduationCap,
  },
  {
    id: 2,
    category: "Course Duration",
    question: "What is the duration of this course?",
    answer:
      "The Mobile App Development course follows a structured six-month learning journey covering programming, interface development, application logic and deployment.",
    icon: Clock3,
  },
  {
    id: 3,
    category: "Technologies & Tools",
    question: "Which technologies will I learn?",
    answer:
      "Explore Flutter, Dart, Android development and REST API integration to understand how modern mobile applications are developed.",
    icon: Code2,
  },
  {
    id: 4,
    category: "Practical Learning",
    question: "Will I learn to build mobile applications?",
    answer:
      "The course focuses on practical learning, helping you apply programming concepts and develop functional mobile application experiences.",
    icon: Smartphone,
  },
  {
    id: 5,
    category: "Cross-platform Development",
    question: "Can I build cross-platform applications?",
    answer:
      "Flutter provides a foundation for developing applications across supported mobile platforms using a shared codebase.",
    icon: Layers3,
  },
  {
    id: 6,
    category: "Admission Process",
    question: "How can I apply for admission?",
    answer:
      "Connect with the CCWS Academy team to learn more about the admission process, course availability and upcoming batches.",
    icon: ArrowUpRight,
  },
];

// ==================== BELL ILLUSTRATION ====================

function NotificationBell() {
  const uid = useId().replace(/:/g, "");

  const ids = {
    bell: `${uid}-bell`,
    base: `${uid}-base`,
    halo: `${uid}-halo`,
    shadow: `${uid}-shadow`,
    top: `${uid}-top`,
    clapper: `${uid}-clapper`,
  };

  return (
    <div className="relative mx-auto w-full max-w-[440px]">

      <svg
        viewBox="0 0 440 330"
        className="h-auto w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>

          {/* Bell gradient */}

          <linearGradient
            id={ids.bell}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFD3A3" />
            <stop offset="25%" stopColor="#FFAC60" />
            <stop offset="55%" stopColor="#F97316" />
            <stop offset="80%" stopColor="#E3630D" />
            <stop offset="100%" stopColor="#AD4108" />
          </linearGradient>

          {/* Platform gradient */}

          <linearGradient
            id={ids.base}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#101010" />
            <stop offset="45%" stopColor="#353535" />
            <stop offset="100%" stopColor="#111111" />
          </linearGradient>

          <linearGradient
            id={ids.top}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#454545" />
            <stop offset="100%" stopColor="#1B1B1B" />
          </linearGradient>

          <linearGradient
            id={ids.clapper}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFAD62" />
            <stop offset="100%" stopColor="#AC4309" />
          </linearGradient>

          {/* Background halo */}

          <radialGradient id={ids.halo}>
            <stop offset="0%" stopColor="#FFF9F0" />
            <stop offset="100%" stopColor="#E7D9C7" />
          </radialGradient>

          <filter
            id={ids.shadow}
            x="-50%"
            y="-100%"
            width="200%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="9" />
          </filter>

        </defs>

        {/* ==================== BACKGROUND RINGS ==================== */}

        <g data-faq-rings>

          <circle
            cx="220"
            cy="145"
            r="119"
            fill={`url(#${ids.halo})`}
          />

          <circle
            cx="220"
            cy="145"
            r="133"
            fill="none"
            stroke="#CBBBA7"
            strokeWidth="1"
            strokeDasharray="4 7"
          />

          <circle
            cx="220"
            cy="145"
            r="146"
            fill="none"
            stroke="#D9CDBE"
            strokeOpacity="0.55"
          />

          <circle
            cx="87"
            cy="145"
            r="3"
            fill="#F97316"
          />

          <circle
            cx="353"
            cy="145"
            r="3"
            fill="#F97316"
          />

          <path
            d="M220 0 V16 M220 276 V291"
            stroke="#BFAE99"
            strokeWidth="1"
          />

        </g>

        {/* ==================== PLATFORM ==================== */}

        <g data-faq-platform>

          <ellipse
            cx="220"
            cy="300"
            rx="118"
            ry="13"
            fill="#9D8973"
            opacity="0.25"
            filter={`url(#${ids.shadow})`}
          />

          <path
            d="
              M105 264
              V284
              A115 22 0 0 0 335 284
              V264
              Z
            "
            fill={`url(#${ids.base})`}
          />

          <ellipse
            cx="220"
            cy="264"
            rx="115"
            ry="22"
            fill={`url(#${ids.top})`}
            stroke="#B9753C"
            strokeWidth="1.2"
          />

          <ellipse
            cx="220"
            cy="264"
            rx="100"
            ry="16"
            fill="#242424"
            stroke="#F97316"
            strokeOpacity="0.5"
          />

          <ellipse
            cx="220"
            cy="260"
            rx="55"
            ry="8"
            fill="#000000"
            opacity="0.4"
            filter={`url(#${ids.shadow})`}
          />

          <text
            x="220"
            y="289"
            textAnchor="middle"
            fill="#D7D7D7"
            fontSize="8"
            letterSpacing="3"
          >
            CCWS ACADEMY
          </text>

        </g>

        {/* ==================== MAIN 3D BELL ==================== */}

        <g data-faq-bell>
          <g data-faq-bell-ring>

            {/* Upper bell loop */}

            <rect
              x="207"
              y="40"
              width="26"
              height="33"
              rx="13"
              fill={`url(#${ids.bell})`}
              stroke="#E57625"
            />

            {/* Bottom clapper */}

            <circle
              cx="220"
              cy="232"
              r="21"
              fill={`url(#${ids.clapper})`}
            />

            {/* Bell body */}

            <path
              d="
                M136 195
                Q154 176 154 131
                A66 66 0 0 1 286 131
                Q286 176 304 195
                Q318 216 297 222
                H143
                Q122 216 136 195
                Z
              "
              fill={`url(#${ids.bell})`}
              stroke="#D56517"
              strokeWidth="1"
            />

            {/* Bottom bell rim */}

            <ellipse
              cx="220"
              cy="214"
              rx="82"
              ry="13"
              fill="#DB6416"
            />

            <ellipse
              cx="220"
              cy="215"
              rx="67"
              ry="7"
              fill="#B74A0C"
              opacity="0.65"
            />

            {/* Gloss highlight */}

            <path
              d="M168 133 Q167 94 202 82"
              fill="none"
              stroke="#FFE2C3"
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.75"
            />

            <path
              d="M161 150 Q160 176 147 192"
              fill="none"
              stroke="#FFD1A4"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Dark edge for depth */}

            <path
              d="M277 133 Q277 178 298 199"
              fill="none"
              stroke="#A63D08"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.3"
            />

          </g>
        </g>

        {/* ==================== NOTIFICATION COUNT ==================== */}

        <g data-faq-count>

          <circle
            cx="300"
            cy="65"
            r="30"
            fill="#141414"
            stroke="#F5F1EC"
            strokeWidth="5"
          />

          <circle
            cx="300"
            cy="65"
            r="23"
            fill="none"
            stroke="#F97316"
            strokeOpacity="0.4"
          />

          <text
            x="300"
            y="73"
            textAnchor="middle"
            fontSize="23"
            fontWeight="700"
            fill="#FFFFFF"
          >
            6
          </text>

        </g>

      </svg>

      {/* ==================== FLOATING LABELS ==================== */}

      <div
        data-faq-floating
        className="absolute left-0 top-[25%] flex items-center gap-2 rounded-xl border border-white/80 bg-white/75 px-3 py-2 shadow-[0_8px_25px_rgba(60,40,20,0.08)] backdrop-blur-md sm:px-4 sm:py-3"
      >
        <span className="h-2 w-2 rounded-full bg-[#F97316]" />

        <div>
          <p className="text-[8px] uppercase tracking-wider text-[#9B8D7D]">
            Step 01
          </p>

          <p className="text-[11px] font-semibold text-[#141414] sm:text-xs">
            Get Clarity
          </p>
        </div>
      </div>

      <div
        data-faq-floating
        className="absolute right-0 top-[57%] flex items-center gap-2 rounded-xl border border-white/80 bg-white/75 px-3 py-2 shadow-[0_8px_25px_rgba(60,40,20,0.08)] backdrop-blur-md sm:px-4 sm:py-3"
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F97316]/10">
          <Check
            size={14}
            strokeWidth={2}
            className="text-[#F97316]"
          />
        </div>

        <div>
          <p className="text-[8px] uppercase tracking-wider text-[#9B8D7D]">
            Step 02
          </p>

          <p className="text-[11px] font-semibold text-[#141414] sm:text-xs">
            Start Ready
          </p>
        </div>
      </div>

    </div>
  );
}

// ==================== MAIN COMPONENT ====================

export default function MobileAppFAQ({ onContact }) {
  const sectionRef = useRef(null);
  const faqId = useId();

  const [activeFaq, setActiveFaq] = useState(1);

  const toggleFaq = (id) => {
    setActiveFaq((previous) => (
      previous === id ? null : id
    ));
  };

  // ==================== SCROLL ANIMATION ====================

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const heading = select("[data-faq-heading]");
        const rings = select("[data-faq-rings]");
        const platform = select("[data-faq-platform]");
        const bell = select("[data-faq-bell]");
        const bellRing = select("[data-faq-bell-ring]");
        const count = select("[data-faq-count]");
        const floating = select("[data-faq-floating]");
        const panel = select("[data-faq-panel]");
        const notifications = select("[data-faq-notification]");
        const footer = select("[data-faq-footer]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        // Heading reveal

        if (heading.length) {
          tl.from(heading, {
            y: 20,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
          });
        }

        // Background rings

        if (rings.length) {
          tl.from(
            rings,
            {
              scale: 0.85,
              opacity: 0,
              transformOrigin: "center center",
              duration: 0.8,
            },
            "-=0.4"
          );
        }

        // Platform reveal

        if (platform.length) {
          tl.from(
            platform,
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
            },
            "-=0.5"
          );
        }

        // Bell entrance

        if (bell.length) {
          tl.from(
            bell,
            {
              y: 35,
              scale: 0.85,
              opacity: 0,
              transformOrigin: "center center",
              duration: 0.9,
            },
            "-=0.3"
          );
        }

        // Gentle bell ringing animation

        if (bellRing.length) {
          tl.set(bellRing, {
            svgOrigin: "220 55",
          });

          tl.to(bellRing, {
            keyframes: [
              {
                rotation: -12,
                duration: 0.16,
              },
              {
                rotation: 10,
                duration: 0.22,
              },
              {
                rotation: -7,
                duration: 0.2,
              },
              {
                rotation: 4,
                duration: 0.18,
              },
              {
                rotation: -2,
                duration: 0.18,
              },
              {
                rotation: 0,
                duration: 0.25,
              },
            ],
            ease: "sine.inOut",
          });
        }

        // Notification badge

        if (count.length) {
          tl.from(
            count,
            {
              scale: 0,
              opacity: 0,
              transformOrigin: "center center",
              duration: 0.5,
              ease: "back.out(1.5)",
            },
            "-=0.65"
          );
        }

        // Floating labels

        if (floating.length) {
          tl.from(
            floating,
            {
              y: 15,
              opacity: 0,
              duration: 0.55,
              stagger: 0.15,
            },
            "-=0.4"
          );
        }

        // Notification center

        if (panel.length) {
          tl.from(
            panel,
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
            },
            "-=1.4"
          );
        }

        // Sequential notifications

        if (notifications.length) {
          tl.from(
            notifications,
            {
              y: -14,
              opacity: 0,
              duration: 0.5,
              stagger: 0.18,
              ease: "power2.out",
            },
            "-=0.3"
          );
        }

        // Bottom strip

        if (footer.length) {
          tl.from(
            footer,
            {
              y: 10,
              opacity: 0,
              duration: 0.4,
            },
            "-=0.25"
          );
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==================== JSX ====================

  return (
    <section
      ref={sectionRef}
      id="mobile-app-faq"
      className="relative overflow-hidden bg-[#F5F1EC] py-10 text-[#141414] lg:py-12"
    >

      <div className="mx-auto w-[85%] max-w-[1600px] max-lg:w-[92%]">

        {/* ==================== TOP LABEL ==================== */}

        <div
          data-faq-heading
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6CEC3] pb-3"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D66A20] lg:text-xs">
            Clarity Before Your Next Step
          </span>

          <span className="text-[10px] uppercase tracking-[0.18em] text-[#77716B] lg:text-xs">
            07 / Frequently Asked Questions
          </span>
        </div>

        {/* ==================== MAIN LAYOUT ==================== */}

        <div className="grid items-center gap-8 py-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:py-8">

          {/* ==================== LEFT SIDE ==================== */}

          <div>

            <div data-faq-heading>

              <h2 className="text-[32px] font-bold leading-[1.12] tracking-[-0.045em] sm:text-[40px] xl:text-[48px]">
                Good Questions.

                <span className="block text-[#F97316]">
                  Great Beginnings.
                </span>
              </h2>

              <p className="mt-4 max-w-[420px] text-sm leading-[1.8] text-[#77716B] lg:text-[15px]">
                Everything you need to know before starting
                your mobile development journey.
              </p>

            </div>

            {/* Bell illustration */}

            <div className="mt-3">
              <NotificationBell />
            </div>

            <p
              data-faq-heading
              className="mt-1 text-center text-[9px] font-medium uppercase tracking-[0.22em] text-[#8B8074] lg:text-[10px]"
            >
              Your Questions Deserve Answers.
            </p>

          </div>

          {/* ==================== RIGHT SIDE ==================== */}

          <div
            data-faq-panel
            className="relative rounded-[22px] border border-[#D8CABB] bg-gradient-to-br from-[#EEE7DD] via-[#E7DED2] to-[#E0D4C4] p-3 shadow-[0_14px_40px_rgba(60,40,20,0.07)] sm:p-4"
          >

            {/* Notification center header */}

            <div className="mb-3 flex items-center gap-3 px-1 py-1 sm:px-2">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#141414] shadow-sm">

                <Bell
                  size={21}
                  strokeWidth={1.7}
                  className="text-[#F97316]"
                />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="text-base font-bold tracking-tight sm:text-lg">
                  Notification Center
                </h3>

                <p className="mt-0.5 text-[10px] text-[#8C7F70] sm:text-xs">
                  CCWS Academy · Course Support
                </p>

              </div>

              <span className="shrink-0 rounded-full border border-[#D0C0AC] bg-white/40 px-3 py-1.5 text-[10px] font-semibold text-[#A76230]">
                06 FAQs
              </span>

            </div>

            {/* ==================== FAQ NOTIFICATIONS ==================== */}

            <div className="space-y-2">

              {faqs.map((faq) => {
                const Icon = faq.icon;
                const isOpen = activeFaq === faq.id;

                const questionId = `${faqId}-question-${faq.id}`;
                const answerId = `${faqId}-answer-${faq.id}`;

                return (
                  <div
                    key={faq.id}
                    data-faq-notification
                    className={`group rounded-[13px] border transition-[background-color,border-color,box-shadow] duration-300 ${
                      isOpen
                        ? "border-[#141414] bg-[#141414] shadow-[0_5px_15px_rgba(0,0,0,0.1)]"
                        : "border-white/80 bg-[#FFFCF8]/90 hover:border-[#F97316]/40 hover:shadow-sm"
                    }`}
                  >

                    {/* Question button */}

                    <button
                      id={questionId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => toggleFaq(faq.id)}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-[13px] px-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] sm:px-4"
                    >

                      {/* Individual icon */}

                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-300 ${
                          isOpen
                            ? "bg-[#F97316]/15"
                            : "bg-[#F9E8D6]"
                        }`}
                      >

                        <Icon
                          size={18}
                          strokeWidth={1.7}
                          className="text-[#F97316]"
                        />

                      </div>

                      {/* Question content */}

                      <div className="min-w-0 flex-1">

                        <span
                          className={`block text-[9px] font-medium tracking-wide sm:text-[10px] ${
                            isOpen
                              ? "text-[#F9A46B]"
                              : "text-[#9B7C62]"
                          }`}
                        >
                          {faq.category}
                        </span>

                        <span
                          className={`mt-0.5 block text-[12px] font-semibold leading-snug transition-colors duration-300 sm:text-sm ${
                            isOpen
                              ? "text-white"
                              : "text-[#141414]"
                          }`}
                        >
                          {faq.question}
                        </span>

                      </div>

                      {/* Chevron */}

                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 border-[#F97316]/40 bg-[#F97316]/10"
                            : "border-[#E5DCD0] bg-[#F5F1EC]"
                        }`}
                      >

                        <ChevronDown
                          size={15}
                          strokeWidth={1.8}
                          className="text-[#F97316]"
                        />

                      </div>

                    </button>

                    {/* ==================== EXPANDABLE ANSWER ==================== */}

                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-[450ms] ease-in-out motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >

                      <div className="min-h-0 overflow-hidden">

                        <div className="mx-3 border-t border-white/10 pb-3 pt-2.5 sm:mx-4 sm:ml-[64px]">

                          <p className="text-[12px] leading-[1.8] text-[#C5C5C5] sm:text-[13px]">
                            {faq.answer}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

            {/* ==================== NOTIFICATION FOOTER ==================== */}

            <div className="flex items-center justify-center gap-1.5 pt-3">

              <Check
                size={12}
                className="text-[#A08D76]"
              />

              <span className="text-[10px] tracking-wide text-[#998875]">
                You're all caught up.
              </span>

            </div>

          </div>

        </div>

        {/* ==================== BOTTOM STRIP ==================== */}

        <div
          data-faq-footer
          className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D6CEC3] pt-4"
        >

          <span className="text-[9px] uppercase tracking-[0.18em] text-[#8B8074] lg:text-[10px]">
            Ask · Understand · Begin
          </span>

          {onContact ? (
            <button
              type="button"
              onClick={onContact}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#141414] px-6 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#F97316]"
            >
              Talk to Our Experts

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          ) : (
            <a
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#141414] px-6 py-3 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#F97316]"
            >
              Talk to Our Experts

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}

        </div>

      </div>

    </section>
  );
}
