import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  Headset,
  Layers,
} from "lucide-react";
import { FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";
import faqCharacterImg from "../../../assets/images/faq-character.webp";

gsap.registerPlugin(ScrollTrigger);

const FAQ_ITEMS = [
  {
    id: "prior-coding",
    question: "Do I need prior coding experience?",
    answer:
      "No prior coding experience is required. The program starts with core programming and web fundamentals before progressing to full-stack development.",
  },
  {
    id: "course-duration",
    question: "What is the course duration?",
    answer:
      "The Full Stack Development course runs for 6 months in an interactive classroom learning mode with guided hands-on practice.",
  },
  {
    id: "real-world-projects",
    question: "Will I build real-world projects?",
    answer:
      "Yes. You will build live, real-world web applications throughout the course so you graduate with practical development experience.",
  },
  {
    id: "technologies",
    question: "Which technologies will I learn?",
    answer:
      "You will learn HTML, CSS, JavaScript, and the MERN stack—MongoDB, Express.js, React, and Node.js—along with modern developer workflows.",
  },
  {
    id: "career-support",
    question: "Is career support available?",
    answer:
      "Yes. The program includes dedicated career support focused on portfolio building, technical interview preparation, and professional growth.",
  },
  {
    id: "how-to-apply",
    question: "How can I apply for admission?",
    answer:
      "You can apply by submitting an admission enquiry through the website or speaking with our counselling team using the button below.",
  },
];

const FLOATING_PILLS = [
  {
    id: "react",
    label: "React",
    icon: FaReact,
    iconColor: "#0EA5E9",
    positionClass: "top-1 left-1/2 -translate-x-1/2 sm:top-2",
    floatTo: { y: -8 },
    duration: 3.2,
    delay: 0,
    twoLine: false,
  },
  {
    id: "html",
    label: "HTML",
    icon: FaHtml5,
    iconColor: "#E34F26",
    positionClass: "top-[18%] left-0 sm:left-1",
    floatTo: { x: -5, y: -6 },
    duration: 3.8,
    delay: 0.35,
    twoLine: false,
  },
  {
    id: "nodejs",
    label: "Node.js",
    icon: FaNodeJs,
    iconColor: "#16A34A",
    positionClass: "top-[18%] right-0 sm:right-1",
    floatTo: { x: 5, y: -8 },
    duration: 4.2,
    delay: 0.2,
    twoLine: false,
  },
  {
    id: "projects",
    label: "Projects",
    icon: Layers,
    iconColor: "#EA580C",
    positionClass: "bottom-[14%] left-0 sm:left-1",
    floatTo: { x: -6, y: 4 },
    duration: 3.5,
    delay: 0.5,
    twoLine: false,
  },
  {
    id: "career",
    label: "Career Support",
    icon: BriefcaseBusiness,
    iconColor: "#EA580C",
    positionClass: "bottom-[10%] right-0 sm:right-1",
    floatTo: { x: 5, y: -6 },
    duration: 4.5,
    delay: 0.15,
    twoLine: true,
  },
];

const ORBIT_DOTS = [
  { cx: 250, cy: 30 },
  { cx: 459, cy: 182 },
  { cx: 379, cy: 428 },
  { cx: 121, cy: 428 },
  { cx: 41, cy: 182 },
];

const CourseFAQ = () => {
  const sectionRef = useRef(null);
  const orbitRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { openEnquiry } = useEnquiryModal();

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const continuousTweens = [];

      const startContinuousAnimations = () => {
        if (continuousTweens.length > 0) {
          continuousTweens.forEach((t) => t.play());
          return;
        }

        // Mascot gentle float (-8px to 8px)
        continuousTweens.push(
          gsap.fromTo(
            ".cf-mascot-float",
            { y: 8 },
            {
              y: -8,
              duration: 3,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          )
        );

        // Complete dashed circular orbit + dots clockwise rotation
        if (orbitRef.current) {
          continuousTweens.push(
            gsap.to(orbitRef.current, {
              rotation: 360,
              duration: 30,
              ease: "none",
              repeat: -1,
              transformOrigin: "50% 50%",
            })
          );
        }

        // Independent pill floating
        FLOATING_PILLS.forEach((pill) => {
          continuousTweens.push(
            gsap.to(`.cf-pill-float-${pill.id}`, {
              ...pill.floatTo,
              duration: pill.duration,
              delay: pill.delay,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            })
          );
        });
      };

      // Entrance timeline (runs once, ~1.6s)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
        onComplete: startContinuousAnimations,
      });

      tl.fromTo(
        ".cf-eyebrow",
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.32,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      )
        .fromTo(
          ".cf-heading",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.1
        )
        .fromTo(
          ".cf-peach-circle",
          { scale: 0.88, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.2
        )
        .fromTo(
          ".cf-mascot-enter",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.3
        )
        .fromTo(
          ".cf-orbit-ring",
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "opacity",
          },
          0.42
        )
        .fromTo(
          ".cf-pill-enter",
          { scale: 0.88, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            stagger: 0.07,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.52
        )
        .fromTo(
          ".cf-progress",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.32,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.45
        )
        .fromTo(
          ".cf-timeline-row",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.55
        )
        .fromTo(
          ".cf-cta",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          1.0
        );

      // Pause continuous animations when section is outside viewport
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => continuousTweens.forEach((t) => t.play()),
        onLeave: () => continuousTweens.forEach((t) => t.pause()),
        onEnterBack: () => continuousTweens.forEach((t) => t.play()),
        onLeaveBack: () => continuousTweens.forEach((t) => t.pause()),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const progressPercent = ((activeIndex + 1) / FAQ_ITEMS.length) * 100;
  const activeNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(FAQ_ITEMS.length).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      aria-label="Frequently Asked Questions"
      className="relative bg-[#FAF7F2] text-[#141414] py-12 lg:py-16 overflow-hidden"
    >
      {/* Subtle Peach Corner Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#FBE8D5]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-24 w-80 h-80 rounded-full bg-[#F8E1CC]/40"
      />

      <div className="relative z-10 w-[92%] max-w-[1440px] mx-auto">
        {/* Top Eyebrow Row */}
        <div className="cf-eyebrow flex items-center gap-3 sm:gap-4 mb-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-5 h-[2px] bg-[#EA580C] rounded-full" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EA580C] whitespace-nowrap">
              FAQ / QUICK ANSWERS
            </span>
          </div>
          <div className="flex-1 h-px bg-[#E5DFD7]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#756F68] whitespace-nowrap">
            YOUR DOUBTS, RESOLVED
          </span>
        </div>

        {/* Centered Heading & Description */}
        <div className="text-center mx-auto mb-8 lg:mb-10">
          <h2 className="cf-heading inline-flex flex-wrap items-center justify-center gap-x-2 text-[clamp(28px,3.2vw,46px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
            <span className="text-[#141414]">Every Question</span>
            <span className="text-[#EA580C]">Moves You Forward.</span>
            {/* Three small orange decorative strokes */}
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="inline-block -mt-4 text-[#EA580C] shrink-0"
            >
              <path
                d="M4 14L9 5M11 16L17 8M15 20L21 15"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </h2>
          <p className="cf-heading text-[15px] text-[#655F59] mt-2 max-w-[580px] mx-auto">
            Get clear answers about the course, learning process and your career journey.
          </p>
        </div>

        {/* Balanced 45:55 Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] items-center gap-10 lg:gap-11 xl:gap-12">
          {/* Left Column: Rebuilt Mascot Composition */}
          <div className="min-w-0 w-full flex items-center justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[500px] aspect-square mx-auto flex items-center justify-center">
              {/* Layer 1: Soft Peach Circular Background */}
              <div
                aria-hidden="true"
                className="cf-peach-circle absolute z-0 w-[78%] h-[78%] rounded-full bg-gradient-to-b from-[#FBE8D5] to-[#F8E1CC]"
              />

              {/* Layer 2: Thin Dashed Orange Orbit & Dots Rotating Clockwise */}
              <div
                aria-hidden="true"
                className="cf-orbit-ring absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full h-full pointer-events-none"
              >
                <div ref={orbitRef} className="w-full h-full">
                  <svg
                    viewBox="0 0 500 500"
                    className="w-full h-full block"
                  >
                    <circle
                      cx="250"
                      cy="250"
                      r="220"
                      fill="none"
                      stroke="#EA580C"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      strokeDasharray="7 7"
                    />
                    {ORBIT_DOTS.map((dot, idx) => (
                      <circle
                        key={idx}
                        cx={dot.cx}
                        cy={dot.cy}
                        r="4.5"
                        fill="#EA580C"
                      />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Layer 3: Existing Mascot Image (~90% wrapper size) */}
              <div className="cf-mascot-enter relative z-20 w-[90%] h-[90%] flex items-end justify-center translate-y-2">
                <img
                  src={faqCharacterImg}
                  alt="3D orange question mark mascot with laptop, books and plant"
                  className="cf-mascot-float w-full h-full object-contain select-none"
                  loading="lazy"
                />
              </div>

              {/* Layer 4: Five Independent Floating Technology Pills */}
              {FLOATING_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.id}
                    className={`cf-pill-enter absolute z-30 ${pill.positionClass}`}
                  >
                    <div className={`cf-pill-float-${pill.id}`}>
                      <div className="flex items-center gap-2 sm:gap-2.5 rounded-full bg-[#FFFDF9] border border-[#E6DFD6] px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-[0_6px_18px_rgba(20,20,20,0.06)] transition-all duration-200 hover:scale-[1.04] hover:border-[#EA580C] hover:shadow-[0_12px_26px_rgba(234,88,12,0.14)] cursor-default">
                        <Icon
                          className="w-6 h-6 sm:w-7 sm:h-7 shrink-0"
                          style={{ color: pill.iconColor }}
                        />
                        <span
                          className={`text-[13.5px] sm:text-[16px] font-semibold text-[#141414] leading-tight ${
                            pill.twoLine ? "max-w-[82px]" : "whitespace-nowrap"
                          }`}
                        >
                          {pill.label}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Progress Indicator, External Numbered Timeline & CTA */}
          <div className="min-w-0 w-full">
            {/* Progress Indicator */}
            <div className="cf-progress flex items-center gap-3.5 mb-5">
              <div className="text-[13px] font-bold tracking-[0.1em] tabular-nums shrink-0">
                <span className="text-[#EA580C]">{activeNumber}</span>
                <span className="text-[#756F68]"> / {totalNumber}</span>
              </div>
              <div className="flex-1 h-1.5 bg-[#EFE8DF] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#EA580C] rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* External Numbered Vertical Timeline */}
            <div>
              {FAQ_ITEMS.map((item, index) => {
                const isActive = activeIndex === index;
                const isLast = index === FAQ_ITEMS.length - 1;
                const numberLabel = String(index + 1).padStart(2, "0");
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-btn-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="cf-timeline-row flex items-stretch gap-3.5 sm:gap-4"
                  >
                    {/* External Circular Bubble + Dynamic Vertical Line */}
                    <div className="flex flex-col items-center shrink-0 w-10 sm:w-11">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Question ${numberLabel}: ${item.question}`}
                        className={`mt-[5px] w-10 h-10 rounded-full text-[13px] font-bold tabular-nums flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? "bg-[#EA580C] text-white shadow-[0_4px_12px_rgba(234,88,12,0.28)]"
                            : "bg-[#FAF7F2] text-[#141414] border border-[#E5DFD7] hover:border-[#EA580C] hover:text-[#EA580C]"
                        }`}
                      >
                        {numberLabel}
                      </button>
                      {!isLast && (
                        <div className="w-px flex-1 bg-[#E5DFD7] mt-1" />
                      )}
                    </div>

                    {/* Accordion Card */}
                    <div className={`flex-1 min-w-0 ${isLast ? "" : "pb-3"}`}>
                      <div
                        className={`rounded-[17px] border overflow-hidden transition-all duration-300 ${
                          isActive
                            ? "border-[#EA580C] shadow-[0_8px_22px_rgba(234,88,12,0.1)]"
                            : "border-[#E5DFD7] bg-white shadow-[0_2px_8px_rgba(20,20,20,0.025)]"
                        }`}
                      >
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isActive}
                          aria-controls={panelId}
                          onClick={() => setActiveIndex(index)}
                          className={`w-full min-h-[50px] flex items-center justify-between gap-3 px-4 sm:px-5 py-3 text-left transition-colors duration-300 ${
                            isActive
                              ? "bg-[#EA580C] text-white"
                              : "bg-white text-[#141414] hover:bg-[#FFFDF9]"
                          }`}
                        >
                          <span className="text-[15px] sm:text-[16px] font-semibold leading-snug">
                            {item.question}
                          </span>
                          <ChevronDown
                            size={18}
                            className={`shrink-0 transition-transform duration-300 ${
                              isActive
                                ? "rotate-180 text-white"
                                : "rotate-0 text-[#756F68]"
                            }`}
                          />
                        </button>

                        {/* Smooth CSS Grid-Row Answer Panel */}
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                            isActive
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="bg-[#FFFDF9] px-4 sm:px-5 py-3.5 border-l-[3px] border-l-[#EA580C]">
                              <p className="text-[13.5px] sm:text-[14px] text-[#655F59] leading-relaxed">
                                {item.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Button Below Right-Side FAQ Cards */}
            <div className="cf-cta mt-6 lg:mt-7 flex justify-start sm:pl-14">
              <button
                type="button"
                onClick={openEnquiry}
                className="group inline-flex items-center gap-3 rounded-full bg-[#141414] px-7 py-3.5 text-[14px] font-semibold text-white shadow-[0_8px_22px_rgba(20,20,20,0.14)] transition-all duration-200 hover:bg-[#262626] hover:-translate-y-0.5"
              >
                <Headset size={18} className="text-[#EA580C] shrink-0" />
                <span>Talk to Our Experts</span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseFAQ;
