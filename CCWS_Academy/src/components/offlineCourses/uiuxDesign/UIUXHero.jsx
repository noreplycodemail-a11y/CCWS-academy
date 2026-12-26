
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import {
  ArrowUpRight,
  ArrowRight,
  Clock3,
  PenTool,
  GraduationCap,
  MousePointer2,
  Layers3,
  Menu,
  Heart,
  ShoppingBag,
  LayoutGrid,
  Home,
  UserRound,
  Search,
  Component,
} from "lucide-react";

const colors = [
  "#141414",
  "#F97316",
  "#E7CEB2",
  "#F5F1EC",
];

const highlights = [
  {
    icon: Clock3,
    title: "45 Days",
    subtitle: "Course Duration",
  },
  {
    icon: PenTool,
    title: "Practical",
    subtitle: "Design Learning",
  },
  {
    icon: GraduationCap,
    title: "Beginner",
    subtitle: "Friendly Course",
  },
];

export default function UIUXHero({ onApply }) {
  const sectionRef = useRef(null);

  // ==================== ANIMATION ====================

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || !section.isConnected) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        const reveal = (selector, vars, position) => {
          const targets = select(selector);

          if (targets.length) {
            tl.from(targets, vars, position);
          }
        };

        // Left content

        reveal(
          "[data-hero-eyebrow]",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          0
        );

        reveal(
          "[data-hero-heading]",
          {
            yPercent: 110,
            duration: 0.9,
            stagger: 0.12,
          },
          0.15
        );

        reveal(
          "[data-hero-description]",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          0.55
        );

        reveal(
          "[data-hero-button]",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
          },
          0.75
        );

        reveal(
          "[data-hero-highlight]",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          0.95
        );

        // Right design canvas

        reveal(
          "[data-canvas-grid]",
          {
            opacity: 0,
            duration: 1,
          },
          0.1
        );

        reveal(
          "[data-phone-frame]",
          {
            y: 40,
            scale: 0.94,
            opacity: 0,
            duration: 1,
          },
          0.3
        );

        reveal(
          "[data-phone-element]",
          {
            y: 12,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
          },
          0.9
        );

        reveal(
          "[data-selection-frame]",
          {
            opacity: 0,
            duration: 0.6,
          },
          1.4
        );

        reveal(
          "[data-floating-card]",
          {
            y: 25,
            scale: 0.9,
            opacity: 0,
            duration: 0.75,
            stagger: 0.18,
          },
          1.5
        );

        reveal(
          "[data-designer-cursor]",
          {
            x: 35,
            y: 35,
            opacity: 0,
            duration: 0.8,
          },
          2.1
        );

        reveal(
          "[data-canvas-caption]",
          {
            opacity: 0,
            y: 10,
            duration: 0.6,
          },
          2.2
        );

        // Subtle floating cards.
        // Animate inner wrappers so entrance transforms
        // do not conflict with floating transforms.

        const floatingItems = select("[data-float-inner]");

        floatingItems.forEach((item, index) => {
          gsap.to(item, {
            y: index % 2 === 0 ? -7 : 7,
            duration: 2.8 + index * 0.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 2.8 + index * 0.2,
          });
        });

        const cursor = select("[data-cursor-inner]");

        if (cursor.length) {
          gsap.to(cursor, {
            x: -12,
            y: -8,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 3,
          });
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==================== BUTTON HANDLERS ====================

  const handleApply = () => {
    if (typeof onApply === "function") {
      onApply();
      return;
    }

    window.location.assign("/contact");
  };

  const handleSyllabus = () => {
    const curriculum = document.getElementById(
      "uiux-curriculum"
    );

    if (curriculum) {
      curriculum.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  };

  // ==================== JSX ====================

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5F1EC] text-[#141414]"
    >
      <div className="mx-auto grid w-[92%] max-w-[1600px] items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:py-16 xl:py-20">

        {/* ==================== LEFT CONTENT ==================== */}

        <div className="relative z-10">

          {/* Eyebrow */}

          <div
            data-hero-eyebrow
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-9 bg-[#F97316]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EA580C] sm:text-xs">
              The Art of Digital Experiences
            </span>
          </div>

          {/* Heading */}

          <h1 className="text-[clamp(2.6rem,4.3vw,5rem)] font-bold leading-[1.08] tracking-[-0.055em]">

            <span className="block overflow-hidden pb-1">
              <span data-hero-heading className="block">
                Think Beyond.
              </span>
            </span>

            <span className="block overflow-hidden pb-1">
              <span data-hero-heading className="block">
                Design With
              </span>
            </span>

            <span className="block overflow-hidden pb-1">
              <span
                data-hero-heading
                className="block text-[#F97316]"
              >
                Purpose.
              </span>
            </span>

          </h1>

          {/* Description */}

          <p
            data-hero-description
            className="mt-5 max-w-[510px] text-sm leading-[1.85] text-[#666666] sm:text-base"
          >
            Transform creative ideas into meaningful digital
            experiences. Learn UI/UX design, design thinking,
            wireframing and interactive prototyping with
            CCWS Academy.
          </p>

          {/* Buttons */}

          <div className="mt-7 flex flex-wrap items-center gap-3">

            <button
              type="button"
              data-hero-button
              onClick={handleApply}
              className="group inline-flex items-center gap-3 rounded-full bg-[#141414] px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
            >
              Apply for Admission

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>

            <button
              type="button"
              data-hero-button
              onClick={handleSyllabus}
              className="group inline-flex items-center gap-3 rounded-full border border-[#141414]/30 px-6 py-3.5 text-sm font-medium transition-colors duration-300 hover:border-[#141414] hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
            >
              Explore Syllabus

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </div>

          {/* Highlights */}

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#141414]/10 pt-6">

            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  data-hero-highlight
                  className="flex flex-col gap-2 sm:flex-row sm:items-start"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
                    <Icon
                      size={17}
                      className="text-[#F97316]"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold sm:text-base">
                      {item.title}
                    </h3>

                    <p className="mt-0.5 text-[10px] text-[#777777] sm:text-xs">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>

        </div>

        {/* ==================== RIGHT DESIGN CANVAS ==================== */}

        <div
          aria-hidden="true"
          className="relative mx-auto flex min-h-[390px] w-full max-w-[650px] items-center justify-center sm:min-h-[480px] lg:min-h-[510px]"
        >

          {/* Canvas grid background */}

          <div
            data-canvas-grid
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(
                  to right,
                  rgba(20,20,20,0.055) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  to bottom,
                  rgba(20,20,20,0.055) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse at center, black 30%, transparent 80%)",
            }}
          />

          {/* Decorative canvas label */}

          <div className="absolute left-3 top-3 flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-[#888888] sm:left-6">
            <LayoutGrid size={13} />
            Creative Workspace / 01
          </div>

          {/* ==================== MOBILE UI FRAME ==================== */}

          <div
            data-phone-frame
            className="relative z-10 mb-5 w-[190px] rounded-[30px] border border-[#333333] bg-[#141414] p-[7px] shadow-[0_24px_60px_rgba(20,20,20,0.15)] sm:w-[235px] sm:rounded-[35px]"
          >

            {/* Selection frame */}

            <div
              data-selection-frame
              className="pointer-events-none absolute -inset-[10px] border border-dashed border-[#F97316]"
            >
              {[
                "-left-1 -top-1",
                "-right-1 -top-1",
                "-bottom-1 -left-1",
                "-bottom-1 -right-1",
              ].map((position) => (
                <span
                  key={position}
                  className={`absolute h-2 w-2 border border-[#F97316] bg-white ${position}`}
                />
              ))}

              <span className="absolute -top-6 left-0 bg-[#F97316] px-2 py-1 text-[8px] font-medium text-white">
                Mobile / 390 × 844
              </span>
            </div>

            {/* Phone screen */}

            <div className="relative overflow-hidden rounded-[23px] bg-[#FFF9EF] sm:rounded-[28px]">

              {/* Phone notch */}

              <div className="absolute left-1/2 top-2 z-20 h-[9px] w-14 -translate-x-1/2 rounded-full bg-[#141414]" />

              <div className="px-3 pb-3 pt-7 sm:px-4 sm:pt-8">

                {/* App navbar */}

                <div
                  data-phone-element
                  className="flex items-center justify-between"
                >
                  <span className="text-sm font-extrabold tracking-tight sm:text-base">
                    studio
                    <span className="text-[#F97316]">.</span>
                  </span>

                  <div className="flex items-center gap-2">
                    <ShoppingBag size={12} />
                    <Menu size={15} />
                  </div>
                </div>

                {/* App heading */}

                <div
                  data-phone-element
                  className="mt-4 sm:mt-5"
                >
                  <p className="text-[8px] uppercase tracking-[0.18em] text-[#777777]">
                    A better everyday
                  </p>

                  <h2 className="mt-1 text-[25px] font-bold leading-[1.05] tracking-[-0.06em] sm:text-[32px]">
                    Designed
                    <br />
                    for living.
                  </h2>
                </div>

                {/* Abstract product illustration */}

                <div
                  data-phone-element
                  className="relative mt-3 flex aspect-[1.45] items-center justify-center overflow-hidden rounded-lg bg-[#E7CEB2]"
                >
                  <svg
                    viewBox="0 0 200 140"
                    className="h-full w-full"
                  >
                    <circle
                      cx="115"
                      cy="60"
                      r="44"
                      fill="#F97316"
                    />

                    <path
                      d="M40 116L96 24L160 116Z"
                      fill="#141414"
                    />

                    <path
                      d="M100 116L143 62L180 116Z"
                      fill="#C49B75"
                    />

                    <ellipse
                      cx="105"
                      cy="123"
                      rx="75"
                      ry="5"
                      fill="#141414"
                      opacity=".12"
                    />
                  </svg>

                  <span className="absolute left-2 top-2 rounded-full bg-white/80 px-2 py-1 text-[7px] font-medium">
                    NEW COLLECTION
                  </span>

                  <div className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white">
                    <Heart size={11} />
                  </div>
                </div>

                {/* Collection title */}

                <div
                  data-phone-element
                  className="mt-3 flex items-center justify-between"
                >
                  <span className="text-[10px] font-semibold">
                    Discover more
                  </span>

                  <ArrowUpRight size={12} />
                </div>

                {/* Product cards */}

                <div
                  data-phone-element
                  className="mt-2 grid grid-cols-2 gap-2"
                >

                  <div>
                    <div className="flex h-12 items-center justify-center rounded-md bg-[#E5DCD0] sm:h-16">
                      <div className="h-9 w-6 rounded-t-full bg-[#B58E6C] sm:h-11 sm:w-8" />
                    </div>

                    <p className="mt-1 text-[8px] font-medium">
                      Minimal Forms
                    </p>
                  </div>

                  <div>
                    <div className="flex h-12 items-center justify-center rounded-md bg-[#EAC4A1] sm:h-16">
                      <div className="h-8 w-8 rounded-full border-[7px] border-[#141414] sm:h-10 sm:w-10" />
                    </div>

                    <p className="mt-1 text-[8px] font-medium">
                      Modern Objects
                    </p>
                  </div>

                </div>

                {/* App button */}

                <div
                  data-phone-element
                  className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#141414] py-2 text-[8px] font-medium text-white"
                >
                  Explore Collection
                  <ArrowUpRight size={10} />
                </div>

                {/* App bottom navigation */}

                <div
                  data-phone-element
                  className="mt-3 flex items-center justify-around border-t border-black/10 pt-2"
                >
                  <Home
                    size={13}
                    className="text-[#F97316]"
                  />

                  <Search
                    size={13}
                    className="text-[#777777]"
                  />

                  <Heart
                    size={13}
                    className="text-[#777777]"
                  />

                  <UserRound
                    size={13}
                    className="text-[#777777]"
                  />
                </div>

              </div>
            </div>
          </div>

          {/* ==================== COLOR PALETTE CARD ==================== */}

          <div
            data-floating-card
            className="absolute left-0 top-[21%] z-20 w-[125px] sm:left-[3%] sm:w-[160px]"
          >
            <div
              data-float-inner
              className="rounded-xl border border-[#141414]/10 bg-white p-3 shadow-[0_10px_30px_rgba(20,20,20,0.07)]"
            >
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-semibold uppercase tracking-wider text-[#777777] sm:text-[10px]">
                  Color Palette
                </span>

                <span className="text-[9px] text-[#F97316]">
                  01
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-1.5">
                {colors.map((color) => (
                  <div
                    key={color}
                    className="h-5 w-5 rounded-full border border-black/5 sm:h-7 sm:w-7"
                    style={{
                      backgroundColor: color,
                    }}
                  />
                ))}
              </div>

              <p className="mt-2 text-[8px] text-[#999999]">
                Primary design colors
              </p>
            </div>
          </div>

          {/* ==================== TYPOGRAPHY CARD ==================== */}

          <div
            data-floating-card
            className="absolute right-0 top-[13%] z-20 w-[105px] sm:right-[3%] sm:w-[145px]"
          >
            <div
              data-float-inner
              className="rounded-xl border border-[#141414]/10 bg-white p-3 shadow-[0_10px_30px_rgba(20,20,20,0.07)] sm:p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[8px] uppercase tracking-wider text-[#777777]">
                  Typography
                </span>

                <span className="text-[9px] text-[#F97316]">
                  02
                </span>
              </div>

              <p className="mt-1 text-4xl font-bold leading-none tracking-[-0.07em] sm:text-5xl">
                Aa
                <span className="text-[#F97316]">.</span>
              </p>

              <div className="mt-3 h-px bg-black/10" />

              <p className="mt-2 text-[9px] font-medium">
                Plus Jakarta Sans
              </p>

              <p className="mt-0.5 text-[8px] text-[#888888]">
                Regular / Bold
              </p>
            </div>
          </div>

          {/* ==================== COMPONENT CARD ==================== */}

          <div
            data-floating-card
            className="absolute bottom-[19%] left-0 z-20 w-[120px] sm:left-[2%] sm:w-[155px]"
          >
            <div
              data-float-inner
              className="rounded-xl bg-[#141414] p-3 text-white shadow-lg sm:p-4"
            >
              <div className="flex items-center gap-2">
                <Component
                  size={14}
                  className="text-[#F97316]"
                />

                <span className="text-[9px] uppercase tracking-wider text-white/60">
                  Components
                </span>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#F97316] py-2 text-[9px] font-semibold">
                Button
                <ArrowUpRight size={11} />
              </div>

              <div className="mt-2 flex items-center justify-center rounded-full border border-white/20 py-2 text-[9px]">
                Secondary
              </div>
            </div>
          </div>

          {/* ==================== DESIGN SYSTEM CARD ==================== */}

          <div
            data-floating-card
            className="absolute bottom-[15%] right-0 z-20 w-[110px] sm:right-[2%] sm:w-[140px]"
          >
            <div
              data-float-inner
              className="rounded-xl border border-[#141414]/10 bg-white p-3 shadow-[0_10px_30px_rgba(20,20,20,0.07)]"
            >
              <div className="flex items-center gap-2">
                <Layers3
                  size={16}
                  className="text-[#F97316]"
                />

                <span className="text-[9px] font-semibold">
                  Design System
                </span>
              </div>

              <div className="mt-3 flex gap-1.5">
                <span className="h-5 w-5 rounded-sm bg-[#141414]" />
                <span className="h-5 w-5 rounded-md bg-[#F97316]" />
                <span className="h-5 w-5 rounded-full bg-[#E7CEB2]" />
              </div>

              <p className="mt-2 text-[8px] text-[#888888]">
                Shape · Space · Style
              </p>
            </div>
          </div>

          {/* ==================== DESIGNER CURSOR ==================== */}

          <div
            data-designer-cursor
            className="pointer-events-none absolute right-[16%] top-[51%] z-30 sm:right-[22%]"
          >
            <div data-cursor-inner>
              <MousePointer2
                size={25}
                fill="#F97316"
                stroke="#FFFFFF"
                strokeWidth={1.5}
              />

              <span className="ml-5 block rounded-md bg-[#F97316] px-2.5 py-1 text-[9px] font-medium text-white shadow-sm">
                Designer
              </span>
            </div>
          </div>

          {/* ==================== CANVAS CAPTION ==================== */}

          <div
            data-canvas-caption
            className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-3"
          >
            <span className="h-px w-8 bg-[#141414]/20" />

            <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-[#777777] sm:text-[10px]">
              Imagine · Design · Prototype
            </span>

            <span className="h-px w-8 bg-[#141414]/20" />
          </div>

        </div>

      </div>
    </section>
  );
}
