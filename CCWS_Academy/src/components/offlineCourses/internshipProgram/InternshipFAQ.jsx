import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Minus, Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEMS = [
  {
    id: "eligibility",
    num: "01",
    category: "ELIGIBILITY",
    question: "Who can apply for the internship?",
    answer:
      "Eligibility and prerequisites depend on your selected internship domain. Contact the Academy team for specific requirements.",
    miniPreview: "Depends on selected domain.",
  },
  {
    id: "duration",
    num: "02",
    category: "DURATION",
    question: "What is the duration of the internship?",
    answer:
      "The internship program offers 3-month and 6-month duration options.",
    miniPreview: "3-month & 6-month options.",
  },
  {
    id: "domains",
    num: "03",
    category: "DOMAINS",
    question: "Can I choose my preferred internship domain?",
    answer:
      "You can explore the available internship domains and select one based on your interests and current offerings.",
    miniPreview: "Select based on your interests.",
  },
  {
    id: "projects",
    num: "04",
    category: "PROJECTS",
    question: "Will I work on practical projects?",
    answer:
      "The program focuses on practical learning and project-oriented development. Project scope depends on the selected domain.",
    miniPreview: "Practical & project-oriented.",
  },
  {
    id: "admission",
    num: "05",
    category: "ADMISSION",
    question: "How can I apply for the internship?",
    answer:
      "Use the Apply Now option to submit your internship enquiry and connect with the Academy team.",
    miniPreview: "Submit enquiry via Apply Now.",
  },
];

export default function InternshipFAQ() {
  const uid = useId().replace(/:/g, "");
  const sectionRef = useRef(null);
  const libraryRef = useRef(null);
  const [activeId, setActiveId] = useState("duration");

  useEffect(() => {
    const section = sectionRef.current;
    const library = libraryRef.current;
    if (!section || !library) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: library,
            start: "top 80%",
            once: true,
          },
        });

        // Phase 01 — Architectural foundation (0.8s)
        tl.fromTo(
          "[data-faq-shelf]",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );

        // Phase 02 — Book assembly (2.0s)
        tl.fromTo(
          "[data-faq-book-body]",
          { y: -22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.35,
            ease: "power3.out",
          }
        );

        // Phase 03 — Metallic details (1.0s)
        tl.fromTo(
          "[data-faq-book-detail]",
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            stagger: 0.14,
            ease: "power2.out",
          }
        );

        // Phase 04 — Content reveal (1.2s)
        tl.fromTo(
          "[data-faq-content]",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.4"
        );

        // Phase 05 — Active book selection (0.8s)
        tl.fromTo(
          "[data-faq-active-lift]",
          { y: 0 },
          { y: -18, duration: 0.8, ease: "power2.out" }
        );

        // Phase 06 — Book opening (1.2s)
        tl.fromTo(
          "[data-faq-open-book]",
          { scaleX: 0.25, opacity: 0, transformOrigin: "left center" },
          { scaleX: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  // Synchronize book lift & open state when activeId changes
  useEffect(() => {
    const library = libraryRef.current;
    if (!library) return;

    const ctx = gsap.context(() => {
      FAQ_ITEMS.forEach((item) => {
        const isSelected = item.id === activeId;
        gsap.to(`[data-book-lift='${item.id}']`, {
          y: isSelected ? -18 : 0,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      if (activeId) {
        gsap.fromTo(
          "[data-faq-open-book]",
          { scaleX: 0.3, opacity: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      }
    }, libraryRef);

    return () => ctx.revert();
  }, [activeId]);

  const activeItem = FAQ_ITEMS.find((item) => item.id === activeId) || null;

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="internship-faq"
      className="relative overflow-hidden bg-[#FFFFFF] py-8 text-[#141414] lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#75634B]">
          <span>CLARITY BEFORE YOUR NEXT STEP</span>
          <span className="shrink-0">09 / FAQ</span>
        </div>
        <div className="h-px w-full bg-[#D6C3A6]/70" />

        {/* Asymmetric Two-Column Layout */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-7 lg:grid-cols-[45%_1fr] lg:items-start lg:gap-x-10 lg:gap-y-4">
          {/* Left Top: Eyebrow, Heading & Description (Mobile: 1st) */}
          <div className="order-1 lg:col-start-1 lg:row-start-1">
            <span
              data-faq-content
              className="inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E7758]"
            >
              THE INTERNSHIP KNOWLEDGE LIBRARY
            </span>
            <h2
              data-faq-content
              className="mt-1.5 text-[clamp(1.75rem,3vw,2.6rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#141414]"
            >
              Every Question.
              <span className="mt-0.5 block text-[#F47B20]">
                A Clear Direction.
              </span>
            </h2>
            <p
              data-faq-content
              className="mt-2.5 max-w-md text-sm leading-relaxed text-[#75634B]"
            >
              Find the answers you need to begin your professional journey with
              confidence.
            </p>
          </div>

          {/* Left Bottom: Architectural Knowledge Library SVG (Mobile: 2nd) */}
          <div
            ref={libraryRef}
            className="order-2 flex flex-col items-center lg:col-start-1 lg:row-start-2"
          >
            <div className="relative w-full max-w-[460px]">
              {/* Fine Technical Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(165, 140, 108, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(165, 140, 108, 0.25) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                  maskImage:
                    "radial-gradient(ellipse at center, black 45%, transparent 80%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse at center, black 45%, transparent 80%)",
                }}
              />

              <svg
                viewBox="0 0 460 320"
                className="relative h-auto w-full overflow-visible"
                role="img"
                aria-label="Architectural knowledge library with five metallic hardcover books"
              >
                <defs>
                  <linearGradient
                    id={`shelf-top-${uid}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F8ECD8" />
                    <stop offset="60%" stopColor="#D6C3A6" />
                    <stop offset="100%" stopColor="#A58C6C" />
                  </linearGradient>
                  <linearGradient
                    id={`shelf-front-${uid}`}
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#A58C6C" />
                    <stop offset="100%" stopColor="#8E7758" />
                  </linearGradient>
                  <linearGradient
                    id={`book-champagne-${uid}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F8ECD8" />
                    <stop offset="55%" stopColor="#D6C3A6" />
                    <stop offset="100%" stopColor="#A58C6C" />
                  </linearGradient>
                  <linearGradient
                    id={`book-orange-${uid}`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F47B20" />
                    <stop offset="100%" stopColor="#B95B20" />
                  </linearGradient>
                  <filter
                    id={`book-shadow-${uid}`}
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feDropShadow
                      dx="2"
                      dy="5"
                      stdDeviation="3.5"
                      floodColor="#141414"
                      floodOpacity="0.14"
                    />
                  </filter>
                </defs>

                {/* Thin Circular Alignment Path */}
                <circle
                  cx="230"
                  cy="160"
                  r="138"
                  fill="none"
                  stroke="#D6C3A6"
                  strokeWidth="0.9"
                  strokeDasharray="4 6"
                  opacity="0.55"
                />

                {/* Phase 01: Isometric Architectural Shelf */}
                <g data-faq-shelf>
                  <ellipse
                    cx="230"
                    cy="278"
                    rx="190"
                    ry="14"
                    fill="#141414"
                    opacity="0.08"
                  />
                  <polygon
                    points="38,244 422,244 440,258 20,258"
                    fill={`url(#shelf-top-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="0.8"
                  />
                  <polygon
                    points="20,258 440,258 440,272 20,272"
                    fill={`url(#shelf-front-${uid})`}
                    stroke="#8E7758"
                    strokeWidth="0.8"
                  />
                  <line
                    x1="28"
                    y1="258"
                    x2="432"
                    y2="258"
                    stroke="#F8ECD8"
                    strokeWidth="1"
                    opacity="0.75"
                  />
                </g>

                {/* Phase 02 & 03: Five Premium Metallic Books */}
                {FAQ_ITEMS.map((item, idx) => {
                  const isSelected = activeId === item.id;
                  const bx = 56 + idx * 54;
                  const by = 112;

                  return (
                    <g
                      key={item.id}
                      transform={`translate(${bx}, ${by})`}
                      className="cursor-pointer"
                      onClick={() => handleToggle(item.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Volume ${item.num} — ${item.category}`}
                      aria-pressed={isSelected}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleToggle(item.id);
                        }
                      }}
                    >
                      <g
                        data-book-lift={item.id}
                        {...(isSelected ? { "data-faq-active-lift": true } : {})}
                      >
                        <g
                          data-faq-book-body
                          filter={`url(#book-shadow-${uid})`}
                        >
                          {/* Layered Paper Edges (Top) */}
                          <polygon
                            points="4,0 38,0 44,-6 10,-6"
                            fill="#F8ECD8"
                            stroke="#A58C6C"
                            strokeWidth="0.6"
                          />
                          {/* Book Side Depth */}
                          <polygon
                            points="38,0 44,-6 44,132 38,138"
                            fill={isSelected ? "#B95B20" : "#8E7758"}
                          />
                          {/* Hardcover Spine / Front */}
                          <rect
                            x="0"
                            y="0"
                            width="38"
                            height="138"
                            rx="3"
                            fill={
                              isSelected
                                ? `url(#book-orange-${uid})`
                                : `url(#book-champagne-${uid})`
                            }
                            stroke={isSelected ? "#B95B20" : "#8E7758"}
                            strokeWidth="0.9"
                          />
                        </g>

                        {/* Engraved Details */}
                        <g data-faq-book-detail>
                          <line
                            x1="5"
                            y1="14"
                            x2="33"
                            y2="14"
                            stroke={isSelected ? "#FFFFFF" : "#8E7758"}
                            strokeWidth="0.8"
                            opacity="0.7"
                          />
                          <line
                            x1="5"
                            y1="124"
                            x2="33"
                            y2="124"
                            stroke={isSelected ? "#FFFFFF" : "#8E7758"}
                            strokeWidth="0.8"
                            opacity="0.7"
                          />
                          <text
                            x="19"
                            y="28"
                            textAnchor="middle"
                            fill={isSelected ? "#FFFFFF" : "#75634B"}
                            fontSize="9"
                            fontWeight="700"
                            letterSpacing="0.1em"
                          >
                            {item.num}
                          </text>
                          <text
                            x="19"
                            y="76"
                            textAnchor="middle"
                            fill={isSelected ? "#FFFFFF" : "#141414"}
                            fontSize="7"
                            fontWeight="700"
                            letterSpacing="0.14em"
                            transform="rotate(-90 19 76)"
                          >
                            {item.category}
                          </text>
                        </g>
                      </g>
                    </g>
                  );
                })}

                {/* Phase 06: Open-Book Visualization (Appears when a question is active) */}
                {activeItem && (
                  <g
                    data-faq-open-book
                    transform="translate(278, 128)"
                    filter={`url(#book-shadow-${uid})`}
                  >
                    {/* Orange Hardcover Base */}
                    <rect
                      x="0"
                      y="0"
                      width="154"
                      height="104"
                      rx="4"
                      fill={`url(#book-orange-${uid})`}
                      stroke="#B95B20"
                      strokeWidth="1"
                    />
                    {/* Left Ivory Page */}
                    <path
                      d="M 6 6 L 75 6 L 75 96 L 6 96 Z"
                      fill="#F8F5EF"
                      stroke="#D6C3A6"
                      strokeWidth="0.7"
                    />
                    {/* Right Ivory Page */}
                    <path
                      d="M 79 6 L 148 6 L 148 96 L 79 96 Z"
                      fill="#FFFFFF"
                      stroke="#D6C3A6"
                      strokeWidth="0.7"
                    />
                    {/* Central Spine Crease */}
                    <line
                      x1="77"
                      y1="4"
                      x2="77"
                      y2="98"
                      stroke="#8E7758"
                      strokeWidth="1.2"
                      opacity="0.7"
                    />

                    {/* Left Page: Selected Volume & Category */}
                    <text
                      x="14"
                      y="22"
                      fill="#F47B20"
                      fontSize="7.5"
                      fontWeight="700"
                      letterSpacing="0.14em"
                    >
                      VOL. {activeItem.num}
                    </text>
                    <text
                      x="14"
                      y="36"
                      fill="#141414"
                      fontSize="8.5"
                      fontWeight="700"
                    >
                      {activeItem.category}
                    </text>
                    <line
                      x1="14"
                      y1="44"
                      x2="62"
                      y2="44"
                      stroke="#D6C3A6"
                      strokeWidth="0.8"
                    />

                    {/* Right Page: Miniature Answer Preview */}
                    <text
                      x="86"
                      y="22"
                      fill="#75634B"
                      fontSize="6.5"
                      fontWeight="700"
                      letterSpacing="0.12em"
                    >
                      THE ANSWER
                    </text>
                    <foreignObject x="86" y="28" width="56" height="60">
                      <p className="text-[7px] leading-[1.35] text-[#141414]">
                        {activeItem.miniPreview}
                      </p>
                    </foreignObject>
                  </g>
                )}
              </svg>
            </div>

            {/* Caption & Dynamic Selected Volume */}
            <div className="mt-1 flex flex-col items-center text-center">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#141414]">
                THE ARCHITECTURAL KNOWLEDGE LIBRARY
              </span>
              <span className="mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#75634B]">
                FIND YOUR ANSWERS
              </span>
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F47B20]">
                {activeItem
                  ? `SELECTED VOLUME / ${activeItem.num} — ${activeItem.category}`
                  : "SELECTED VOLUME / NONE"}
              </span>
            </div>
          </div>

          {/* Right Side: Interactive FAQ Accordion (Mobile: 3rd) */}
          <div className="order-3 lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <span
              data-faq-content
              className="mb-3 inline-block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E7758]"
            >
              FREQUENTLY ASKED QUESTIONS
            </span>

            <div className="divide-y divide-[#D6C3A6]/70 border-t border-b border-[#D6C3A6]/70">
              {FAQ_ITEMS.map((item) => {
                const isExpanded = activeId === item.id;

                return (
                  <div key={item.id} data-faq-content className="py-3.5">
                    <button
                      type="button"
                      onClick={() => handleToggle(item.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47B20] focus-visible:ring-offset-2"
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`text-lg font-bold leading-none tracking-[-0.02em] transition-colors duration-300 ${
                            isExpanded ? "text-[#F47B20]" : "text-[#D6C3A6]"
                          }`}
                        >
                          {item.num}
                        </span>
                        <div>
                          <span className="block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8E7758]">
                            {item.category}
                          </span>
                          <h3
                            className={`mt-0.5 text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-300 sm:text-base ${
                              isExpanded ? "text-[#F47B20]" : "text-[#141414]"
                            }`}
                          >
                            {item.question}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                          isExpanded
                            ? "border-[#F47B20] bg-[#F47B20] text-white"
                            : "border-[#D6C3A6] bg-transparent text-[#75634B]"
                        }`}
                      >
                        {isExpanded ? (
                          <Minus className="h-3.5 w-3.5" strokeWidth={2.2} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                        )}
                      </span>
                    </button>

                    {/* Smooth Height & Opacity Answer Reveal */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-9 pt-2.5">
                          <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.18em] text-[#F47B20]">
                            THE ANSWER
                          </span>
                          <p className="text-sm leading-relaxed text-[#75634B]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Section Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6C3A6]/70 pt-3.5">
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#75634B]">
            FIG. 09 / THE ANSWER ARCHIVE
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F47B20]">
            ASK · DISCOVER · UNDERSTAND
          </span>
        </div>
      </div>
    </section>
  );
}
