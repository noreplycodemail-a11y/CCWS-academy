import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CodeXml,
  Database,
  Layers,
  Network,
  PenTool,
  Smartphone,
} from "lucide-react";

import p1Img from "../../assets/images/internship.jpg";
import p2Img from "../../assets/images/mobile.jpg";
import p3Img from "../../assets/images/ui-ux.jpg";
import p4Img from "../../assets/images/python.jpg";
import p5Img from "../../assets/images/dsa.jpg";
import p6Img from "../../assets/images/full-stack.jpg";
import p7Img from "../../assets/images/web.jpg";

gsap.registerPlugin(ScrollTrigger);

const PythonIcon = ({ className = "", "aria-hidden": ariaHidden = true }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden={ariaHidden}
  >
    <path d="M12 3c-2.8 0-4.5 1.2-4.5 3.2V9h4.8v1.2H6.5C4.5 10.2 3 11.6 3 14s1.5 3.8 3.5 3.8H8v-2.2c0-1.9 1.3-3.2 3.3-3.2h4.2c1.5 0 2.5-1 2.5-2.5V6.2C18 4.2 15.8 3 12 3Z" />
    <path d="M12 21c2.8 0 4.5-1.2 4.5-3.2V15h-4.8v-1.2h5.8c2 0 3.5-1.4 3.5-3.8s-1.5-3.8-3.5-3.8H16v2.2c0 1.9-1.3 3.2-3.3 3.2H8.5c-1.5 0-2.5 1-2.5 2.5v3.7C6 19.8 8.2 21 12 21Z" />
    <circle cx="9.8" cy="6.2" r="0.7" fill="currentColor" stroke="none" />
    <circle cx="14.2" cy="17.8" r="0.7" fill="currentColor" stroke="none" />
  </svg>
);

const programsData = [
  {
    id: "full-stack-development",
    title: "Full Stack Development",
    image: p6Img,
    icon: Layers,
    keyTopics: ["Frontend", "Backend", "Databases"],
    duration: "6 Months",
    level: "To be confirmed",
  },
  {
    id: "web-development",
    title: "Web Development",
    image: p7Img,
    icon: CodeXml,
    keyTopics: ["HTML", "CSS", "JavaScript", "React"],
    duration: "45 Days",
    level: "To be confirmed",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    image: p2Img,
    icon: Smartphone,
    keyTopics: ["Android", "Cross-platform", "Mobile UI", "APIs"],
    duration: "6 Months",
    level: "To be confirmed",
  },
  {
    id: "mern-stack-development",
    title: "MERN Stack Development",
    image: p6Img,
    icon: Database,
    keyTopics: ["MongoDB", "Express.js", "React", "Node.js"],
    duration: "6 Months",
    level: "To be confirmed",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    image: p3Img,
    icon: PenTool,
    keyTopics: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
    duration: "45 Days",
    level: "To be confirmed",
  },
  {
    id: "internship-program",
    title: "Internship Program",
    image: p1Img,
    icon: Briefcase,
    keyTopics: ["Live Projects", "Team Workflow", "Mentorship", "Code Reviews"],
    duration: "45 Days",
    level: "To be confirmed",
  },
  {
    id: "python-programming",
    title: "Python Programming",
    image: p4Img,
    icon: PythonIcon,
    keyTopics: ["Python basics", "Automation", "APIs", "Simple data work"],
    duration: "45 Days",
    level: "To be confirmed",
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    image: p5Img,
    icon: Network,
    keyTopics: ["Problem solving", "Interview preparation"],
    duration: "45 Days",
    level: "To be confirmed",
  },
];

const Programs = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [carouselState, setCarouselState] = useState({
    hasOverflow: false,
    canPrev: false,
    canNext: false,
    totalSteps: 1,
    activeStep: 0,
  });

  const syncCarouselState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const hasOverflow = maxScroll > 4;

    if (!hasOverflow) {
      setCarouselState({
        hasOverflow: false,
        canPrev: false,
        canNext: false,
        totalSteps: 1,
        activeStep: 0,
      });
      return;
    }

    const firstCard = track.firstElementChild;
    const gap =
      parseFloat(
        getComputedStyle(track).columnGap || getComputedStyle(track).gap || "20"
      ) || 20;
    const stepWidth = firstCard
      ? firstCard.offsetWidth + gap
      : track.clientWidth;
    const totalSteps = Math.max(2, Math.round(maxScroll / stepWidth) + 1);
    const rawStep = Math.round(track.scrollLeft / stepWidth);
    const activeStep =
      track.scrollLeft >= maxScroll - 4
        ? totalSteps - 1
        : Math.min(totalSteps - 1, Math.max(0, rawStep));

    setCarouselState({
      hasOverflow: true,
      canPrev: track.scrollLeft > 4,
      canNext: track.scrollLeft < maxScroll - 4,
      totalSteps,
      activeStep,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    syncCarouselState();

    const ro = new ResizeObserver(() => {
      syncCarouselState();
    });
    ro.observe(track);
    if (track.firstElementChild) {
      ro.observe(track.firstElementChild);
    }

    return () => {
      ro.disconnect();
    };
  }, [syncCarouselState]);

  const scrollByStep = (direction) => {
    const track = trackRef.current;
    if (!track) return;

    const firstCard = track.firstElementChild;
    const gap =
      parseFloat(
        getComputedStyle(track).columnGap || getComputedStyle(track).gap || "20"
      ) || 20;
    const stepWidth = firstCard
      ? firstCard.offsetWidth + gap
      : track.clientWidth;

    track.scrollBy({
      left: direction * stepWidth,
      behavior: "smooth",
    });
  };

  const scrollToStep = (stepIndex) => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const firstCard = track.firstElementChild;
    const gap =
      parseFloat(
        getComputedStyle(track).columnGap || getComputedStyle(track).gap || "20"
      ) || 20;
    const stepWidth = firstCard
      ? firstCard.offsetWidth + gap
      : track.clientWidth;

    const targetLeft =
      stepIndex >= carouselState.totalSteps - 1
        ? maxScroll
        : Math.min(maxScroll, stepIndex * stepWidth);

    track.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });
  };

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const headingTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        headingTl
          .from(".programs-eyebrow", {
            y: 16,
            opacity: 0,
            duration: 0.6,
            clearProps: "transform,opacity",
          })
          .from(
            ".programs-heading-inner",
            {
              yPercent: 105,
              duration: 0.78,
              clearProps: "transform",
            },
            0.14
          )
          .from(
            ".programs-description",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              clearProps: "transform,opacity",
            },
            0.3
          );

        const cardsTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".programs-track",
            start: "top 86%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        cardsTl
          .from(".program-card", {
            y: 28,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            clearProps: "transform,opacity",
          })
          .from(
            ".program-card-image",
            {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.65,
              stagger: 0.08,
              clearProps: "clipPath",
            },
            0.06
          )
          .from(
            ".program-card-divider",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.5,
              stagger: 0.08,
              clearProps: "transform",
            },
            0.2
          );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="relative w-full overflow-hidden
      bg-[#F6F3EE] px-4 md:px-8 pt-8 sm:pt-9 pb-8 sm:pb-10 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {/* ================= SECTION HEADING ================= */}
        <div className="mx-auto max-w-[960px] text-center">
          {/* Eyebrow */}
          <div className="programs-eyebrow inline-flex items-center justify-center gap-3 mb-2">
            <span className="w-8 sm:w-12 h-px bg-[#FF7900]/60" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 text-[#FF7900] text-xs sm:text-sm font-bold tracking-[0.14em] uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF7900] shrink-0" aria-hidden="true" />
              <span>EXPLORE OUR PROGRAMS</span>
            </span>
            <span className="w-8 sm:w-12 h-px bg-[#FF7900]/60" aria-hidden="true" />
          </div>

          {/* Main Heading */}
          <div className="overflow-hidden pb-[0.08em] -mb-[0.08em]">
            <h2
              className="programs-heading-inner font-extrabold
              text-[clamp(28px,3.1vw,48px)]
              leading-[1.15] tracking-[-0.04em]
              text-[#111111]"
            >
              <span>Find Your Path. </span>
              <span className="text-[#FF7900]">Build Your Expertise.</span>
            </h2>
          </div>

          {/* Description */}
          <p
            className="programs-description mx-auto mt-2 sm:mt-3 max-w-[660px]
            text-[15px] sm:text-base lg:text-[17px]
            leading-[1.7] text-[#666666]"
          >
            From fundamental concepts to industry-ready skills, explore our
            specialized programs designed to turn your passion into a successful
            tech career.
          </p>
        </div>

        {/* ================= PROGRAM CARDS CAROUSEL ================= */}
        <div className="mt-5 sm:mt-7">
          <div
            ref={trackRef}
            onScroll={syncCarouselState}
            className="programs-track flex gap-5 lg:gap-6
            overflow-x-auto scroll-smooth snap-x snap-mandatory overscroll-x-contain
            pt-3 pb-8 -mt-3 -mb-4
            [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {programsData.map((program) => {
              const Icon = program.icon;

              return (
                <article
                  key={program.id}
                  className="program-card group snap-start shrink-0
basis-full
md:basis-[calc((100%_-_20px)/2)]
lg:basis-[calc((100%_-_48px)/3)]
flex flex-col overflow-hidden rounded-[20px]
bg-[#FFFAF6]
border-[1.5px] border-[#E8C9AF]
shadow-[0_8px_24px_rgba(120,65,20,0.10)]
transition-[background-color,border-color,box-shadow,translate] duration-[400ms] ease-out
hover:-translate-y-1.5
hover:bg-[#242424]
hover:border-[#FF7900]
hover:shadow-[0_16px_32px_rgba(255,121,0,0.20)]
motion-reduce:transition-colors
motion-reduce:hover:translate-y-0"
                >
                  {/* Top Image + Asymmetrical Curved Wave */}
                  <div className="relative h-[165px] sm:h-[168px] lg:h-[170px] w-full overflow-hidden shrink-0">
                    <img
                      src={program.image}
                      alt={program.title}
                      loading="lazy"
                      decoding="async"
                      className="program-card-image w-full h-full object-cover object-[center_35%]
                      transition-transform duration-[400ms] ease-out
                      group-hover:scale-105
                      motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />

                    {/* Smooth Asymmetrical Curved Wave */}
                    <svg
                      viewBox="0 0 400 56"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[2px] left-0 right-0 z-10 block h-[34px] sm:h-[36px] w-full"
                    >
                      <path
                        d="M 0 10 C 130 4, 240 48, 400 42 L 400 58 L 0 58 Z"
                        className="fill-[#FFFAF6] transition-colors duration-[400ms] ease-out group-hover:fill-[#242424]"
                      />
                      <path
                        d="M 0 10 C 130 4, 240 48, 400 42"
                        fill="none"
                        stroke="#FF7900"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Card Content */}
                  <div className="relative -mt-[2px] z-10 flex flex-1 flex-col bg-[#FFFAF6] px-5 pb-5 pt-1 transition-colors duration-[400ms] ease-out group-hover:bg-[#242424]">
                    <Icon
                      size={24}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="w-6 h-6 shrink-0 text-[#FF7900]"
                    />

                    <h3
                      className="mt-2.5 font-extrabold text-[#111111]
                      text-[20px] lg:text-[21px] leading-[1.22] tracking-[-0.02em]
                      transition-colors duration-[400ms] ease-out
                      group-hover:text-white"
                    >
                      {program.title}
                    </h3>

                    <div
                      className="program-card-divider mt-2 h-[2.5px] w-8 rounded-full bg-[#FF7900]"
                      aria-hidden="true"
                    />

                    {/* Key Topics */}
                    <div className="mt-3">
                      <p
                        className="text-[10.5px] font-bold tracking-[0.12em] leading-tight uppercase
                        text-[#666666] transition-colors duration-[400ms] ease-out
                        group-hover:text-white/60"
                      >
                        KEY TOPICS
                      </p>

                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {program.keyTopics.map((topic) => (
                          <span
                            key={topic}
                            className="inline-flex items-center rounded-full
                            bg-[#FFEBD9] text-[#111111]
                            border border-[#FF7900]/15
                            px-2.5 py-[4px] text-[11.5px] font-semibold leading-none
                            transition-colors duration-[400ms] ease-out
                            group-hover:bg-[#3A2516] group-hover:text-[#FFEBD9]
                            group-hover:border-[#FF7900]/30"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Meta & Action */}
                    <div className="mt-auto pt-2.5">
                      <div
                        className="h-px w-full bg-black/10 transition-colors duration-[400ms] ease-out group-hover:bg-white/15"
                        aria-hidden="true"
                      />

                      <div className="mt-2.5 grid grid-cols-2 gap-3">
                        <div>
                          <span
                            className="block text-[10.5px] font-semibold uppercase tracking-[0.06em] leading-tight
                            text-[#666666] transition-colors duration-[400ms] ease-out
                            group-hover:text-white/60"
                          >
                            Duration
                          </span>
                          <span
                            className="mt-0.5 block text-[13px] font-bold leading-tight
                            text-[#111111] transition-colors duration-[400ms] ease-out
                            group-hover:text-white"
                          >
                            {program.duration}
                          </span>
                        </div>

                        <div>
                          <span
                            className="block text-[10.5px] font-semibold uppercase tracking-[0.06em] leading-tight
                            text-[#666666] transition-colors duration-[400ms] ease-out
                            group-hover:text-white/60"
                          >
                            Level
                          </span>
                          <span
                            className="mt-0.5 block text-[13px] font-semibold leading-tight
                            text-[#666666] transition-colors duration-[400ms] ease-out
                            group-hover:text-white/85"
                          >
                            {program.level}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3">
                        <Link
                          to="/programs"
                          className="inline-flex h-10 items-center justify-center gap-2
                          rounded-full bg-white text-[#111111]
                          border border-black/10 shadow-[0_4px_14px_rgba(17,17,17,0.06)]
                          px-5 text-[13.5px] font-bold whitespace-nowrap
                          transition-[background-color,border-color,color,box-shadow] duration-[400ms] ease-out
                          group-hover:bg-[#FF7900] group-hover:text-white
                          group-hover:border-[#FF7900] group-hover:shadow-none
                          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7900]"
                        >
                          <span>Know More</span>
                          <ArrowUpRight
                            size={16}
                            strokeWidth={2}
                            aria-hidden="true"
                            className="shrink-0 transition-transform duration-300 ease-out
                            group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* ================= CAROUSEL NAVIGATION ================= */}
          {carouselState.hasOverflow && (
            <div className="mt-4 flex items-center justify-center gap-4">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollByStep(-1)}
                  disabled={!carouselState.canPrev}
                  aria-label="Previous program"
                  className="flex h-10 w-10 items-center justify-center rounded-full
                  bg-white text-[#111111] border border-black/10
                  shadow-[0_6px_16px_rgba(17,17,17,0.08)]
                  transition-all duration-300
                  hover:border-[#FF7900] hover:text-[#FF7900]
                  disabled:opacity-40 disabled:cursor-not-allowed
                  disabled:hover:border-black/10 disabled:hover:text-[#111111]"
                >
                  <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollByStep(1)}
                  disabled={!carouselState.canNext}
                  aria-label="Next program"
                  className="flex h-10 w-10 items-center justify-center rounded-full
                  bg-[#FF7900] text-white
                  shadow-[0_6px_16px_rgba(255,121,0,0.28)]
                  transition-all duration-300
                  hover:bg-[#E56D00]
                  disabled:opacity-40 disabled:cursor-not-allowed
                  disabled:hover:bg-[#FF7900]"
                >
                  <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Minimal Horizontal Progress Track */}
              <div
                className="relative h-1.5 w-32 sm:w-40 overflow-hidden rounded-full bg-[#DED6CE]"
                role="progressbar"
                aria-label="Carousel position"
                aria-valuemin={1}
                aria-valuemax={carouselState.totalSteps}
                aria-valuenow={carouselState.activeStep + 1}
              >
                <div
                  className="h-full rounded-full bg-[#FF7900] transition-transform duration-300 ease-out"
                  style={{
                    width: `${100 / carouselState.totalSteps}%`,
                    transform: `translateX(${carouselState.activeStep * 100}%)`,
                  }}
                />
                <div className="absolute inset-0 flex">
                  {Array.from({ length: carouselState.totalSteps }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-label={`Show programs from position ${idx + 1}`}
                      className="h-full flex-1 bg-transparent"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Programs;
