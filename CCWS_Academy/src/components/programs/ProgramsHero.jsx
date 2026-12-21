
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  GraduationCap,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "@fontsource-variable/plus-jakarta-sans";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// DEVELOPMENT CARD
// ==========================================

const DevelopmentCard = () => {
  return (
    <div className="w-full rounded-xl border border-[#353535] bg-[#141414] p-3 shadow-[0_12px_35px_rgba(0,0,0,0.12)]">

      {/* Code Editor Header */}

      <div className="flex items-center justify-between rounded-md bg-[#292929] px-2.5 py-2">

        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#777777]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#777777]" />
        </div>

        <span className="font-mono text-[9px] text-[#AAAAAA]">
          future.js
        </span>

      </div>

      {/* Animated Code */}

      <div className="mt-4 space-y-1.5 font-mono text-[11px] leading-relaxed sm:text-[12px]">

        <p className="text-[#F97316]">
          const future =
        </p>

        <div className="overflow-hidden">
          <p className="ph-code-line w-fit whitespace-nowrap border-r border-[#F97316] text-white">
            &nbsp; buildSkills();
          </p>
        </div>

        <p className="text-[#888888]">
          // Start creating
        </p>

      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#353535] pt-2.5">

        <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#BBBBBB]">
          Development
        </span>

        <ArrowUpRight
          size={13}
          className="text-[#F97316]"
        />

      </div>

    </div>
  );
};

// ==========================================
// UI / UX DESIGN CARD
// ==========================================

const DesignCard = () => {
  return (
    <div className="w-full rounded-xl border border-[#E5D8CC] bg-white p-3 shadow-[0_12px_35px_rgba(80,50,25,0.08)]">

      <div className="flex items-center justify-between rounded-md bg-[#141414] px-2 py-2">

        <div className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#777777]" />
        </div>

        <span className="text-[8px] text-[#BBBBBB]">
          design.fig
        </span>

      </div>

      {/* Website UI Mockup */}

      <div className="mt-3 grid grid-cols-[0.9fr_1fr] gap-2">

        <div className="relative flex min-h-[64px] items-center justify-center overflow-hidden rounded-md bg-[#F2D5BE]">

          <div className="ph-design-shape h-8 w-8 rounded-full bg-[#EA580C]" />

          <div className="absolute bottom-2 right-2 h-5 w-5 rounded-sm border border-white/80" />

        </div>

        <div className="flex flex-col justify-center gap-2">

          <span className="h-2 w-full rounded-full bg-[#141414]" />

          <span className="h-1 w-[85%] rounded-full bg-[#C4B8AD]" />

          <span className="h-1 w-full rounded-full bg-[#C4B8AD]" />

          <span className="h-1 w-[65%] rounded-full bg-[#C4B8AD]" />

          <span className="mt-1 h-3 w-9 rounded-full bg-[#EA580C]" />

        </div>

      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#EAE3DC] pt-2.5">

        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#141414]">
          UI/UX Design
        </span>

        <ArrowUpRight
          size={13}
          className="text-[#EA580C]"
        />

      </div>

    </div>
  );
};

// ==========================================
// MOBILE APP CARD
// ==========================================

const MobileCard = () => {
  return (
    <div className="w-full rounded-xl border border-[#E5D8CC] bg-white p-3 shadow-[0_12px_35px_rgba(80,50,25,0.08)]">

      <div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-[#F8F4EE] py-3">

        {/* Decorative Circles */}

        <div className="absolute h-24 w-24 rounded-full border border-[#E9D8C8]" />

        <div className="absolute h-32 w-32 rounded-full border border-dashed border-[#E9D8C8]" />

        {/* Phone Mockup */}

        <div className="ph-phone relative z-10 w-[52px] rounded-[10px] border-[3px] border-[#141414] bg-[#141414] p-[2px]">

          <div className="relative overflow-hidden rounded-[5px] bg-[#F6E9DD] px-1.5 pb-2 pt-3">

            <span className="absolute left-1/2 top-1 h-1 w-4 -translate-x-1/2 rounded-full bg-[#141414]" />

            <div className="h-6 rounded-sm bg-[#EA580C]" />

            <div className="mt-2 h-1 w-full rounded-full bg-[#141414]" />

            <div className="mt-1 h-1 w-[75%] rounded-full bg-[#C4A58D]" />

            <div className="mt-2 grid grid-cols-2 gap-1">

              <div className="h-4 rounded-sm bg-[#E4C4AA]" />

              <div className="h-4 rounded-sm bg-[#D6B49A]" />

            </div>

          </div>

          <div className="mx-auto mt-1 h-px w-4 rounded-full bg-white" />

        </div>

      </div>

      <div className="mt-3 flex items-center justify-between">

        <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#141414]">
          Mobile Apps
        </span>

        <ArrowUpRight
          size={13}
          className="text-[#EA580C]"
        />

      </div>

    </div>
  );
};

// ==========================================
// INTERNSHIP CARD
// ==========================================

const InternshipCard = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-[#EA580C] p-3.5 shadow-[0_12px_35px_rgba(234,88,12,0.15)]">

      {/* Decorative Background */}

      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/20" />

      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/15" />

      <div className="relative flex flex-col items-center py-2">

        <div className="ph-cap flex h-[62px] w-[62px] items-center justify-center rounded-full border border-white/30 bg-white/10">

          <GraduationCap
            size={42}
            strokeWidth={1.5}
            className="text-white"
          />

        </div>

        <p className="mt-2 text-[9px] tracking-wide text-white/80">
          Learn by Doing.
        </p>

      </div>

      <div className="relative mt-2 flex items-center justify-between border-t border-white/25 pt-3">

        <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-white">
          Internship
        </span>

        <ArrowUpRight
          size={13}
          className="text-white"
        />

      </div>

    </div>
  );
};

// ==========================================
// MAIN PROGRAMS HERO
// ==========================================

const ProgramsHero = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  // ==========================================
  // GSAP ANIMATIONS
  // ==========================================

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (!section || !stage) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        // Main Entrance Timeline

        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        tl.from(select(".ph-breadcrumb"), {
          y: 10,
          opacity: 0,
          duration: 0.4,
        })

          .from(
            select(".ph-eyebrow"),
            {
              y: 15,
              opacity: 0,
              duration: 0.5,
            },
            0.1
          )

          .from(
            select(".ph-heading"),
            {
              yPercent: 115,
              duration: 0.9,
              stagger: 0.15,
            },
            0.2
          )

          .fromTo(
            select(".ph-brush"),
            {
              scaleX: 0,
              transformOrigin: "left center",
            },
            {
              scaleX: 1,
              duration: 0.8,
            },
            0.95
          )

          .from(
            select(".ph-description"),
            {
              y: 18,
              opacity: 0,
              duration: 0.6,
            },
            0.65
          )

          .from(
            select(".ph-button"),
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
            },
            0.85
          )

          .from(
            select(".ph-orbits"),
            {
              opacity: 0,
              scale: 0.92,
              duration: 1.2,
            },
            0.15
          )

          .from(
            select(".ph-card-enter"),
            {
              y: 35,
              scale: 0.85,
              opacity: 0,
              duration: 0.9,
              stagger: 0.13,
            },
            0.45
          )

          .from(
            select(".ph-bottom"),
            {
              y: 12,
              opacity: 0,
              duration: 0.5,
            },
            1.15
          );

        // Continuous Floating Animations

        const ambient = gsap.timeline({
          paused: true,
        });

        select(".ph-floating").forEach((card, index) => {
          ambient.to(
            card,
            {
              y: index % 2 === 0 ? -9 : 9,
              rotation: index % 2 === 0 ? 2 : -2,
              duration: 2.5 + index * 0.35,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
            0
          );
        });

        // Code Typing Effect

        ambient.fromTo(
          select(".ph-code-line"),
          {
            clipPath: "inset(0% 100% 0% 0%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.6,
            ease: "steps(15)",
            repeat: -1,
            repeatDelay: 2,
          },
          0
        );

        // UI Design Shape Animation

        ambient.to(
          select(".ph-design-shape"),
          {
            borderRadius: "20%",
            rotation: 90,
            scale: 0.85,
            duration: 2.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          0
        );

        // Phone Animation

        ambient.to(
          select(".ph-phone"),
          {
            rotation: 5,
            y: -3,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          0
        );

        // Graduation Cap Animation

        ambient.to(
          select(".ph-cap"),
          {
            y: -4,
            rotation: -6,
            duration: 2.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          0
        );

        // Background Orbital Animation

        ambient.to(
          select(".ph-orbit-rotate"),
          {
            rotation: 360,
            transformOrigin: "50% 50%",
            duration: 55,
            repeat: -1,
            ease: "none",
          },
          0
        );

        // Pause Animations Outside Viewport

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",

          onEnter: () => ambient.play(),
          onEnterBack: () => ambient.play(),
          onLeave: () => ambient.pause(),
          onLeaveBack: () => ambient.pause(),
        });

        // Mouse Parallax Effect

        const cards = select(".ph-parallax");

        const canHover = window.matchMedia(
          "(hover: hover) and (pointer: fine)"
        ).matches;

        const movers = canHover
          ? cards.map((card) => ({
              x: gsap.quickTo(card, "x", {
                duration: 0.8,
                ease: "power3.out",
              }),
              y: gsap.quickTo(card, "y", {
                duration: 0.8,
                ease: "power3.out",
              }),
            }))
          : [];

        const handleMouseMove = (event) => {
          const rect = stage.getBoundingClientRect();

          if (!rect.width || !rect.height) return;

          const x =
            (event.clientX - rect.left) / rect.width - 0.5;

          const y =
            (event.clientY - rect.top) / rect.height - 0.5;

          movers.forEach((move, index) => {
            const depth = 12 + index * 5;
            const direction = index % 2 === 0 ? 1 : -1;

            move.x(x * depth * direction);
            move.y(y * depth * direction);
          });
        };

        const handleMouseLeave = () => {
          movers.forEach((move) => {
            move.x(0);
            move.y(0);
          });
        };

        if (canHover) {
          stage.addEventListener(
            "mousemove",
            handleMouseMove
          );

          stage.addEventListener(
            "mouseleave",
            handleMouseLeave
          );
        }

        return () => {
          stage.removeEventListener(
            "mousemove",
            handleMouseMove
          );

          stage.removeEventListener(
            "mouseleave",
            handleMouseLeave
          );

          ambient.kill();

          movers.forEach((move) => {
            move.x.tween.kill();
            move.y.tween.kill();
          });
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==========================================
  // SCROLL TO PROGRAMS SECTION
  // ==========================================

  const scrollToPrograms = () => {
    const target = document.getElementById("our-programs");

    if (!target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="programs-hero-heading"
      className="relative w-full overflow-hidden bg-[#F8F4EE]"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >

      {/* ======================================
          MAIN CONTAINER
      ====================================== */}

      <div className="relative mx-auto w-[90%] max-w-[1440px] pb-5 pt-5 lg:pt-6">

        {/* Breadcrumb */}

        <nav
          aria-label="Breadcrumb"
          className="ph-breadcrumb relative z-20 flex items-center gap-2 text-[12px] font-medium"
        >

          <Link
            to="/"
            className="text-[#77716B] transition-colors hover:text-[#EA580C]"
          >
            Home
          </Link>

          <ChevronRight
            size={13}
            className="text-[#A69C92]"
          />

          <span
            aria-current="page"
            className="text-[#EA580C]"
          >
            Programs
          </span>

        </nav>

        {/* ======================================
            HERO STAGE
        ====================================== */}

        <div
          ref={stageRef}
          className="relative isolate mt-2 flex flex-col items-center justify-center py-8 sm:py-10 lg:min-h-[380px] lg:py-6"
        >

          {/* ======================================
              BACKGROUND DOT PATTERN
          ====================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(#CDBBAD 0.8px, transparent 0.8px)",
              backgroundSize: "20px 20px",
              maskImage:
                "radial-gradient(ellipse at center, transparent 20%, black 80%)",
            }}
          />

          {/* Soft Background Glow */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[240px] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F7D8C1]/25 blur-[90px]"
          />

          {/* ======================================
              ORBITAL LINES
          ====================================== */}

          <svg
            aria-hidden="true"
            viewBox="0 0 1200 400"
            preserveAspectRatio="xMidYMid meet"
            className="ph-orbits pointer-events-none absolute inset-0 -z-10 hidden h-full w-full lg:block"
          >

            <ellipse
              cx="600"
              cy="200"
              rx="535"
              ry="143"
              transform="rotate(-7 600 200)"
              fill="none"
              stroke="#D9C9B9"
              strokeWidth="1"
              strokeDasharray="4 7"
            />

            <ellipse
              cx="600"
              cy="200"
              rx="510"
              ry="140"
              transform="rotate(8 600 200)"
              fill="none"
              stroke="#E1D0BF"
              strokeWidth="1"
            />

            <g className="ph-orbit-rotate">

              <circle
                cx="600"
                cy="200"
                r="170"
                fill="none"
                stroke="#E6D5C6"
                strokeDasharray="2 9"
              />

              <circle
                cx="600"
                cy="30"
                r="3"
                fill="#EA580C"
              />

            </g>

            <circle
              cx="285"
              cy="55"
              r="4"
              fill="#EA580C"
            />

            <circle
              cx="920"
              cy="345"
              r="4"
              fill="#EA580C"
            />

            <circle
              cx="950"
              cy="80"
              r="3"
              fill="#CDAE95"
            />

            <path
              d="M265 280H279 M272 273V287"
              stroke="#EA580C"
              strokeWidth="1.5"
            />

            <path
              d="M930 175H944 M937 168V182"
              stroke="#EA580C"
              strokeWidth="1.5"
            />

          </svg>

          {/* ======================================
              CENTER CONTENT
          ====================================== */}

          <div className="relative z-20 mx-auto flex w-full max-w-[780px] flex-col items-center text-center lg:w-[60%]">

            {/* Eyebrow */}

            <div className="ph-eyebrow flex items-center justify-center gap-3">

              <span className="h-px w-6 bg-[#EA580C] sm:w-9" />

              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#EA580C] sm:text-[11px]">
                The Next Step Is Yours
              </span>

              <span className="h-px w-6 bg-[#EA580C] sm:w-9" />

            </div>

            {/* Main Heading */}

            <h1
              id="programs-hero-heading"
              className="mt-5 text-[clamp(37px,5.3vw,82px)] font-extrabold leading-[1.08] tracking-[-0.065em]"
            >

              <span className="block overflow-hidden pb-1">

                <span className="ph-heading block text-[#141414]">
                  Dream Bigger.
                </span>

              </span>

              <span className="block overflow-hidden pb-4">

                <span className="ph-heading relative inline-block text-[#EA580C]">

                  Build Better.

                  {/* Brush Stroke */}

                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 20"
                    preserveAspectRatio="none"
                    className="ph-brush pointer-events-none absolute -bottom-2 left-[12%] h-[10px] w-[80%] sm:h-[14px]"
                  >

                    <path
                      d="M2 15 C75 1, 185 -2, 318 10 C205 5, 90 10, 2 19 Z"
                      fill="#EA580C"
                    />

                  </svg>

                </span>

              </span>

            </h1>

            {/* Description */}

            <p className="ph-description mt-1 max-w-[460px] text-[14px] font-medium leading-[1.8] text-[#65615C] sm:text-[15px]">

              Discover the right skills for a world
              <br className="hidden sm:block" />
              {" "}that never stops evolving.

            </p>

            {/* Explore Programs Button */}

            <button
              type="button"
              onClick={scrollToPrograms}
              className="ph-button group relative mt-6 inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-[#141414] px-6 py-3.5 text-[13px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] sm:text-[14px]"
            >

              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full rounded-full bg-[#EA580C] transition-transform duration-500 ease-out group-hover:translate-y-0 motion-reduce:transition-none"
              />

              <span className="relative z-10">
                Explore Our Programs
              </span>

              <ArrowDown
                size={18}
                strokeWidth={1.8}
                className="relative z-10 text-[#F97316] transition-all duration-300 group-hover:text-white motion-safe:group-hover:translate-y-0.5"
              />

            </button>

          </div>

          {/* ======================================
              FLOATING TECHNOLOGY CARDS

              Desktop: Absolute positioning
              Mobile: Responsive grid
          ====================================== */}

          <div className="relative z-10 mt-9 grid w-full max-w-[540px] grid-cols-2 items-center gap-4 sm:gap-6 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block lg:max-w-none">

            {/* Development - Top Left */}

            <div className="ph-card-enter lg:absolute lg:left-[2%] lg:top-[5%] lg:w-[18%] lg:max-w-[230px]">

              <div className="ph-parallax">

                <div className="ph-floating">

                  <div className="lg:-rotate-[9deg]">
                    <DevelopmentCard />
                  </div>

                </div>

              </div>

            </div>

            {/* UI/UX - Top Right */}

            <div className="ph-card-enter lg:absolute lg:right-[2%] lg:top-[4%] lg:w-[16%] lg:max-w-[210px]">

              <div className="ph-parallax">

                <div className="ph-floating">

                  <div className="lg:rotate-[10deg]">
                    <DesignCard />
                  </div>

                </div>

              </div>

            </div>

            {/* Mobile App - Bottom Left */}

            <div className="ph-card-enter lg:absolute lg:bottom-[3%] lg:left-[5%] lg:w-[14%] lg:max-w-[175px]">

              <div className="ph-parallax">

                <div className="ph-floating">

                  <div className="lg:rotate-[8deg]">
                    <MobileCard />
                  </div>

                </div>

              </div>

            </div>

            {/* Internship - Bottom Right */}

            <div className="ph-card-enter lg:absolute lg:bottom-[4%] lg:right-[4%] lg:w-[16%] lg:max-w-[200px]">

              <div className="ph-parallax">

                <div className="ph-floating">

                  <div className="lg:-rotate-[9deg]">
                    <InternshipCard />
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ======================================
            BOTTOM TYPOGRAPHY STRIP
        ====================================== */}

        <div className="ph-bottom flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-[#DED3C8] pt-4 sm:justify-between">

          <span className="text-[9px] font-semibold uppercase tracking-[0.13em] text-[#77716B] sm:text-[10px]">
            Learn With Purpose.
          </span>

          <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#141414] sm:text-[10px]">
            Build With Confidence.
          </span>

          <span className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#EA580C] sm:text-[10px]">

            Create Your Future.

            <ArrowUpRight size={13} />

          </span>

        </div>

      </div>

    </section>
  );
};

export default ProgramsHero;
