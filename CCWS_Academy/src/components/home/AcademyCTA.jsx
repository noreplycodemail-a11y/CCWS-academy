
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useEnquiryModal } from "../../context/EnquiryModalContext";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AcademyCTA = () => {
  const sectionRef = useRef(null);
  const magneticRef = useRef(null);

  // ==============================
  // GSAP Scroll Animation
  // ==============================

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            end: "bottom top",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        // Container Mask Reveal
        tl.fromTo(
          ".cta-container",
          {
            clipPath: "inset(0% 0% 100% 0% round 20px)",
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            duration: 0.75,
            ease: "power3.inOut",
            clearProps: "clipPath",
          }
        );

        // Background Typography
        tl.from(
          ".cta-background-text",
          {
            y: 65,
            opacity: 0,
            duration: 0.85,
          },
          "-=0.35"
        );

        // Eyebrow Animation
        tl.from(
          ".cta-eyebrow",
          {
            y: 15,
            opacity: 0,
            duration: 0.45,
          },
          "-=0.65"
        );

        // Heading Mask Reveal
        tl.from(
          ".cta-heading-line",
          {
            yPercent: 115,
            duration: 0.65,
            stagger: 0.1,
          },
          "-=0.3"
        );

        // Description & Explore Button
        tl.from(
          ".cta-content-reveal",
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
          },
          "-=0.4"
        );

        // Decorative Rings
        tl.from(
          ".cta-ring",
          {
            scale: 0.7,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            transformOrigin: "center center",
          },
          "-=0.6"
        );

        // Apply Now Button
        tl.from(
          ".cta-main-button",
          {
            scale: 0.7,
            opacity: 0,
            rotation: -10,
            duration: 0.7,
            ease: "back.out(1.3)",
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );

        // Continuous Dotted Ring Rotation
        const ringRotation = gsap.to(
          ".cta-dotted-ring",
          {
            rotation: 360,
            duration: 35,
            repeat: -1,
            ease: "none",
            paused: true,
            transformOrigin: "center center",
          }
        );

        // Rotate only when section is visible
        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            ringRotation.paused(!self.isActive);
          },
        });
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==============================
  // Magnetic Button Effect
  // ==============================

  useLayoutEffect(() => {
    const button = magneticRef.current;

    if (!button) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const wrapper = button.parentElement;

        const moveX = gsap.quickTo(button, "x", {
          duration: 0.45,
          ease: "power3.out",
        });

        const moveY = gsap.quickTo(button, "y", {
          duration: 0.45,
          ease: "power3.out",
        });

        const handleMouseMove = (event) => {
          const bounds = wrapper.getBoundingClientRect();

          const x =
            event.clientX -
            bounds.left -
            bounds.width / 2;

          const y =
            event.clientY -
            bounds.top -
            bounds.height / 2;

          moveX(x * 0.15);
          moveY(y * 0.15);
        };

        const handleMouseLeave = () => {
          moveX(0);
          moveY(0);
        };

        wrapper.addEventListener(
          "mousemove",
          handleMouseMove
        );

        wrapper.addEventListener(
          "mouseleave",
          handleMouseLeave
        );

        return () => {
          wrapper.removeEventListener(
            "mousemove",
            handleMouseMove
          );

          wrapper.removeEventListener(
            "mouseleave",
            handleMouseLeave
          );

          gsap.killTweensOf(button);

          gsap.set(button, {
            clearProps: "transform",
          });
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F6F3EE] py-6 sm:py-7 lg:py-8"
    >
      {/* Main Container */}
      <div className="mx-auto w-[90%] max-w-[1440px]">

        <div className="cta-container relative isolate overflow-hidden rounded-[20px] bg-[#F97316]">

          {/* ============================== */}
          {/* Background Outline Typography  */}
          {/* ============================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <span
              className="cta-background-text absolute -bottom-[25px] left-1/2 select-none whitespace-nowrap text-[95px] font-extrabold leading-none tracking-[-0.07em] text-transparent sm:-bottom-[35px] sm:text-[140px] lg:-bottom-[48px] lg:text-[190px]"
              style={{
                WebkitTextStroke:
                  "1.2px rgba(255, 255, 255, 0.16)",
                translate: "-50% 0",
              }}
            >
              FUTURE
            </span>
          </div>

          {/* ============================== */}
          {/* Main CTA Layout                */}
          {/* ============================== */}

          <div className="relative grid grid-cols-1 items-center gap-5 px-6 py-7 sm:px-8 md:grid-cols-[1.5fr_0.8fr] md:gap-6 md:px-10 md:py-7 lg:min-h-[280px] lg:px-12 lg:py-7">

            {/* ============================== */}
            {/* Left Side Content              */}
            {/* ============================== */}

            <div className="relative z-10">

              {/* Eyebrow */}
              <div className="cta-eyebrow mb-3 flex items-center gap-3">

                <span className="h-[2px] w-7 shrink-0 bg-[#111111]" />

                <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#111111] sm:text-[11px]">
                  Your Next Chapter Starts Here
                </span>

              </div>

              {/* Main Heading */}
              <h2 className="text-[clamp(32px,3.5vw,52px)] font-extrabold leading-[1.08] tracking-[-0.045em]">

                <span className="block overflow-hidden pb-0.5">

                  <span className="cta-heading-line block text-[#111111]">
                    Ready to Build
                  </span>

                </span>

                <span className="block overflow-hidden pb-1">

                  <span className="cta-heading-line block text-white">
                    Your Future?
                  </span>

                </span>

              </h2>

              {/* Description */}
              <p className="cta-content-reveal mt-3 max-w-[530px] text-[13px] font-medium leading-[1.65] text-[#252525] sm:text-[14px] lg:text-[15px]">

                Turn your passion for technology into real-world
                skills. Take your first step towards a successful
                technology career with CCWS Academy.

              </p>

              {/* Explore Programs Button */}
              <div className="cta-content-reveal mt-4">

                <Link
                  to="/offline-program/full-stack-development"
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-[#111111] px-5 py-2.5 text-[12px] font-bold text-[#111111] transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:text-[13px]"
                >

                  {/* Hover Background Fill */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full rounded-full bg-[#111111] transition-transform duration-500 ease-out group-hover:translate-y-0 motion-reduce:transition-none"
                  />

                  <span className="relative z-10">
                    Explore Programs
                  </span>

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />

                </Link>

              </div>

            </div>

            {/* ============================== */}
            {/* Right Side Circular CTA        */}
            {/* ============================== */}

            <div className="relative flex items-center justify-center">

              {/* Circular Container */}
              <div className="relative flex h-[180px] w-[180px] items-center justify-center sm:h-[200px] sm:w-[200px] lg:h-[230px] lg:w-[230px]">

                {/* Outer Ring */}
                <div
                  aria-hidden="true"
                  className="cta-ring pointer-events-none absolute inset-0 rounded-full border border-white/20"
                />

                {/* Middle Ring */}
                <div
                  aria-hidden="true"
                  className="cta-ring pointer-events-none absolute inset-[14px] rounded-full border border-white/25 lg:inset-[18px]"
                />

                {/* Dotted Rotating Ring */}
                <div
                  aria-hidden="true"
                  className="cta-ring pointer-events-none absolute inset-[28px] lg:inset-[34px]"
                >

                  <div className="cta-dotted-ring h-full w-full rounded-full border border-dashed border-white/50" />

                </div>

                {/* Magnetic Button Wrapper */}
                <div className="relative z-10 flex h-[145px] w-[145px] items-center justify-center lg:h-[170px] lg:w-[170px]">

                  <div ref={magneticRef}>

                    <button
                      type="button"
                      onClick={useEnquiryModal().openEnquiry}
                      aria-label="Apply for admission at CCWS Academy"
                      className="cta-main-button group relative flex h-[110px] w-[110px] cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-full bg-[#141414] text-white transition-colors duration-500 hover:bg-white hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:h-[125px] sm:w-[125px] lg:h-[140px] lg:w-[140px]"
                    >

                      {/* Arrow Icon */}
                      <div className="relative overflow-hidden">

                        <ArrowUpRight
                          size={35}
                          strokeWidth={1.6}
                          className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-[42px] lg:w-[42px]"
                        />

                      </div>

                      {/* Apply Now Text */}
                      <span className="text-[13px] font-bold tracking-[-0.02em] lg:text-[15px]">
                        Apply Now
                      </span>

                    </button>

                  </div>

                </div>

                {/* White Decorative Dot */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[13%] top-[15%] h-1.5 w-1.5 rounded-full bg-white/80"
                />

                {/* Black Decorative Dot */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[17%] right-[12%] h-2 w-2 rounded-full bg-[#111111]"
                />

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AcademyCTA;
