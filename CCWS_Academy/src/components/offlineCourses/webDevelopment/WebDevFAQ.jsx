import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEMS = [
  {
    id: "prior-experience",
    number: "01",
    question: "Do I need any prior coding experience?",
    answer:
      "The course introduces HTML, CSS and JavaScript from the fundamentals, making it suitable for beginners.",
  },
  {
    id: "learn-45-days",
    number: "02",
    question: "What will I learn in 45 days?",
    answer:
      "Learn website structure, styling, JavaScript interactivity, responsive layouts and deployment fundamentals.",
  },
  {
    id: "practical-projects",
    number: "03",
    question: "Will I build practical website projects?",
    answer:
      "Practise your skills through portfolio websites, business websites and product landing pages.",
  },
  {
    id: "responsive-design",
    number: "04",
    question: "Will I learn responsive web design?",
    answer:
      "Learn to create websites that adapt to desktop, tablet and mobile screens.",
  },
  {
    id: "after-course",
    number: "05",
    question: "What can I learn after this course?",
    answer:
      "Continue your learning journey with React, MERN Stack or Full Stack Development.",
  },
  {
    id: "apply-admission",
    number: "06",
    question: "How can I apply for admission?",
    answer:
      "Connect with our academy team to learn about the admission process and upcoming batches.",
  },
];

const WebDevFAQ = () => {
  const sectionRef = useRef(null);
  const answerRefs = useRef({});
  const { openEnquiry } = useEnquiryModal();

  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const formationTl = gsap.timeline({ paused: true });

      formationTl
        .from(".wd-faq-header", {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
        })
        .from(
          ".wd-faq-heading-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".wd-faq-desc",
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.4"
        )
        .fromTo(
          ".wd-faq-mask-rect",
          { attr: { width: 0 } },
          {
            attr: { width: 260 },
            duration: 1.2,
            ease: "power2.inOut",
          },
          "-=0.35"
        )
        .from(
          ".wd-faq-qmark",
          {
            scale: 0,
            rotation: -35,
            opacity: 0,
            transformOrigin: "center center",
            duration: 0.8,
            ease: "back.out(1.6)",
          },
          "-=0.75"
        )
        .from(
          ".wd-faq-orbit",
          {
            scale: 0.7,
            opacity: 0,
            transformOrigin: "center center",
            duration: 0.65,
            ease: "power2.out",
          },
          "-=0.55"
        )
        .from(
          ".wd-faq-row",
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.15,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.9"
        )
        .from(
          ".wd-faq-bottom",
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
          },
          "-=0.35"
        );

      const floatTween = gsap.to(".wd-faq-qmark-float", {
        y: -5,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true,
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 85%",
        end: "bottom top",
        onEnter: () => {
          formationTl.restart();
          floatTween.play();
        },
        onEnterBack: () => {
          formationTl.restart();
          floatTween.play();
        },
        onLeave: () => {
          formationTl.pause(0);
          floatTween.pause();
        },
        onLeaveBack: () => {
          formationTl.pause(0);
          floatTween.pause();
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    FAQ_ITEMS.forEach((item) => {
      const el = answerRefs.current[item.id];
      if (!el) return;

      const isOpen = openId === item.id;
      gsap.killTweensOf(el);

      if (prefersReducedMotion) {
        gsap.set(el, {
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        });
        return;
      }

      if (isOpen) {
        gsap.to(el, {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        });
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.35,
          ease: "power2.inOut",
        });
      }
    });
  }, [openId]);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      className="bg-white text-[#141414] py-10 lg:py-12 overflow-x-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Editorial Header */}
        <div className="wd-faq-header flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[#57524C] pb-3 border-b border-[#141414]/12">
          <span>THE QUESTION LIBRARY</span>
          <span>07 / FAQ</span>
        </div>

        {/* Balanced Two-Column Desktop Layout (40% Left / 60% Right) */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-12">
          {/* Left Column (40%) */}
          <div className="w-full lg:w-[40%] space-y-4">
            <p className="wd-faq-header text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              CLARITY BEFORE CREATION.
            </p>

            <h2 className="text-[1.9rem] sm:text-[2.35rem] lg:text-[2.55rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141414]">
              <span className="block overflow-hidden">
                <span className="wd-faq-heading-line block">
                  Curiosity Is Where
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="wd-faq-heading-line block text-[#F97316]">
                  Creation Begins.
                </span>
              </span>
            </h2>

            <p className="wd-faq-desc text-[14.5px] sm:text-[15px] leading-[1.6] text-[#4A4540] max-w-md">
              Everything you need to know before writing your first line of
              code.
            </p>

            {/* Outlined FAQ Typography with Inline SVG */}
            <div className="py-1">
              <svg
                viewBox="0 0 260 96"
                className="w-[190px] sm:w-[230px] lg:w-[250px] h-auto overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="wdFaqRevealMask">
                    <rect
                      x="0"
                      y="0"
                      width="260"
                      height="96"
                      className="wd-faq-mask-rect"
                    />
                  </clipPath>
                </defs>

                <g clipPath="url(#wdFaqRevealMask)">
                  <text
                    x="4"
                    y="78"
                    fill="transparent"
                    stroke="#D6CEC4"
                    strokeWidth="1.6"
                    fontSize="76"
                    fontWeight="800"
                    letterSpacing="-2"
                    fontFamily="inherit"
                  >
                    FAQ
                  </text>
                </g>

                {/* Subtle Dashed Orbit + Orange Circular Question Mark */}
                <g className="wd-faq-qmark-float">
                  <circle
                    cx="198"
                    cy="30"
                    r="24"
                    fill="none"
                    stroke="#D6CEC4"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    className="wd-faq-orbit"
                  />
                  <g className="wd-faq-qmark">
                    <circle cx="198" cy="30" r="16" fill="#F97316" />
                    <text
                      x="198"
                      y="36"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="18"
                      fontWeight="800"
                      fontFamily="inherit"
                    >
                      ?
                    </text>
                  </g>
                </g>
              </svg>
            </div>

            <div className="wd-faq-bottom pt-1">
              <button
                type="button"
                onClick={openEnquiry}
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#F97316] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2"
              >
                <span>Talk to Our Experts</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column Accordion (60%) */}
          <div className="w-full lg:w-[60%] border-t border-[#E5DDD3]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `wd-faq-panel-${item.id}`;
              const buttonId = `wd-faq-btn-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={`wd-faq-row border-b border-[#E5DDD3] transition-colors duration-300 ${
                    isOpen ? "bg-[#F5F1EC]" : "bg-white"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-5 py-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F97316]"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <span
                        className={`text-[12px] font-bold tracking-[0.14em] tabular-nums transition-colors ${
                          isOpen ? "text-[#F97316]" : "text-[#78716C]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="text-[14.5px] sm:text-[15.5px] font-bold leading-snug text-[#141414]">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 transition-colors duration-200 ${
                        isOpen
                          ? "bg-[#F97316] text-white"
                          : "border border-[#141414]/15 text-[#141414]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    ref={(el) => {
                      answerRefs.current[item.id] = el;
                    }}
                    className="overflow-hidden"
                    style={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <p className="px-4 sm:px-5 pb-4 pl-11 sm:pl-13 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#4A4540]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="wd-faq-bottom mt-7 pt-3.5 border-t border-[#141414]/12 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#57524C] uppercase">
          <span>ASK · EXPLORE · UNDERSTAND</span>
          <span>START WITH CLARITY</span>
        </div>
      </div>
    </section>
  );
};

export default WebDevFAQ;
