import { useLayoutEffect, useRef } from "react";
import { GraduationCap, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "@fontsource-variable/plus-jakarta-sans";

gsap.registerPlugin(ScrollTrigger);

const MissionVision = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "bottom top",
            once: true,
          },
        });

        // Eyebrow animation
        tl.from(select(".mv-eyebrow"), {
          y: 15,
          autoAlpha: 0,
          duration: 0.5,
        });

        // Heading reveal
        tl.from(
          select(".mv-heading-line"),
          {
            yPercent: 110,
            duration: 0.8,
            stagger: 0.12,
          },
          0.2
        );

        // Divider animation
        tl.from(
          select(".mv-divider"),
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
          },
          0.5
        );

        // Mission reveal
        tl.from(
          select(".mv-mission"),
          {
            x: -40,
            autoAlpha: 0,
            duration: 0.9,
          },
          0.6
        );

        // Vision reveal
        tl.from(
          select(".mv-vision"),
          {
            x: 40,
            autoAlpha: 0,
            duration: 0.9,
          },
          0.75
        );

        // Center graphic reveal
        tl.from(
          select(".mv-center"),
          {
            scale: 0.65,
            autoAlpha: 0,
            duration: 1,
          },
          0.65
        );

        // Orange underline reveal
        tl.from(
          select(".mv-accent"),
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.6,
            stagger: 0.15,
          },
          1
        );

        // Bottom tagline
        tl.from(
          select(".mv-bottom"),
          {
            y: 15,
            autoAlpha: 0,
            duration: 0.5,
          },
          1.3
        );

        // Continuous orbit rotation
        const orbit = gsap.to(select(".mv-orbit"), {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 20,
          repeat: -1,
          ease: "none",
          paused: true,
        });

        // Rotate only when section is visible
        const visibilityTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            if (self.isActive) {
              orbit.play();
            } else {
              orbit.pause();
            }
          },
        });

        if (visibilityTrigger.isActive) {
          orbit.play();
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="mission-vision-heading"
      className="relative w-full overflow-hidden bg-[#111111] py-9 sm:py-11 lg:py-12"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      {/* Subtle Orange Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[65%] h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316]/[0.035] blur-[100px]"
      />

      {/* Main Container */}
      <div className="relative mx-auto w-[90%] max-w-[1440px]">

        {/* ================= HEADER ================= */}

        <div className="mv-eyebrow flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#F97316]" />

          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#F97316] sm:text-[12px]">
            Our Purpose & Direction
          </span>
        </div>

        {/* Main Heading */}
        <h2
          id="mission-vision-heading"
          className="mt-5 text-[clamp(30px,3.5vw,52px)] font-extrabold leading-[1.17] tracking-[-0.045em]"
        >
          <span className="block overflow-hidden pb-1">
            <span className="mv-heading-line block text-white">
              Purpose in Every Step.
            </span>
          </span>

          <span className="block overflow-hidden pb-1">
            <span className="mv-heading-line block text-[#F97316]">
              Vision Beyond Tomorrow.
            </span>
          </span>
        </h2>

        {/* Top Horizontal Divider */}
        <div className="mv-divider mt-6 h-px w-full bg-[#363636]" />

        {/* ================= MAIN GRID ================= */}

        <div className="relative grid items-center gap-9 py-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-10 lg:py-8 xl:gap-14">

          {/* ================= OUR MISSION ================= */}

          <article className="mv-mission group min-w-0">

            {/* Outline Number */}
            <span
              aria-hidden="true"
              className="block select-none text-[64px] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_#555555] transition-all duration-500 group-hover:[-webkit-text-stroke:1px_#F97316] lg:text-[80px]"
            >
              01
            </span>

            {/* Heading */}
            <h3 className="mt-3 text-[28px] font-bold tracking-[-0.035em] text-white lg:text-[34px]">
              Our Mission
            </h3>

            {/* Orange Underline */}
            <div className="mv-accent mt-3 h-[2px] w-11 bg-[#F97316]" />

            {/* Description */}
            <p className="mt-4 max-w-[420px] text-[14px] font-medium leading-[1.85] text-[#B8B8B8] sm:text-[15px] lg:text-[16px]">
              To empower aspiring professionals with practical
              skills, industry-focused training and real-world
              experience to build successful careers in
              technology.
            </p>
          </article>

          {/* ================= CENTER GRAPHIC ================= */}

          <div className="mv-center relative mx-auto flex w-full max-w-[300px] flex-col items-center justify-center">

            <div className="relative aspect-square w-full max-w-[265px]">

              {/* Left Dotted Connector */}
              <div
                aria-hidden="true"
                className="absolute -left-7 top-1/2 hidden w-8 border-t border-dashed border-[#F97316]/50 lg:block"
              />

              {/* Right Dotted Connector */}
              <div
                aria-hidden="true"
                className="absolute -right-7 top-1/2 hidden w-8 border-t border-dashed border-[#F97316]/50 lg:block"
              />

              {/* Outer Dotted Circle */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-dashed border-[#414141]"
              />

              {/* Middle Circle */}
              <div
                aria-hidden="true"
                className="absolute inset-[8%] rounded-full border border-[#383838]"
              />

              {/* Animated Orange Circular Arcs */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 280"
                fill="none"
                className="mv-orbit absolute inset-0 h-full w-full"
              >
                {/* First Arc */}
                <path
                  d="M22 140 A118 118 0 0 1 140 22"
                  stroke="#F97316"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Second Arc */}
                <path
                  d="M258 140 A118 118 0 0 1 140 258"
                  stroke="#F97316"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Orange Dots */}
                <circle
                  cx="140"
                  cy="22"
                  r="5.5"
                  fill="#F97316"
                />

                <circle
                  cx="140"
                  cy="258"
                  r="5.5"
                  fill="#F97316"
                />

                {/* Dot Glow */}
                <circle
                  cx="140"
                  cy="22"
                  r="10"
                  fill="#F97316"
                  opacity="0.1"
                />

                <circle
                  cx="140"
                  cy="258"
                  r="10"
                  fill="#F97316"
                  opacity="0.1"
                />
              </svg>

              {/* Center Icon Circle */}
              <div className="absolute inset-[21%] flex items-center justify-center rounded-full border border-[#F97316]/25 bg-[#191919] shadow-[0_0_40px_rgba(249,115,22,0.06)]">

                <GraduationCap
                  aria-hidden="true"
                  size={72}
                  strokeWidth={1.25}
                  className="h-[48%] w-[48%] text-[#F97316]"
                />
              </div>
            </div>

            {/* Center Tagline */}
            <div className="mt-4 flex items-center justify-center gap-3">

              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B9A18F]">
                Learn
              </span>

              <span className="h-[3px] w-[3px] rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B9A18F]">
                Build
              </span>

              <span className="h-[3px] w-[3px] rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B9A18F]">
                Grow
              </span>
            </div>
          </div>

          {/* ================= OUR VISION ================= */}

          <article className="mv-vision group min-w-0">

            {/* Outline Number */}
            <span
              aria-hidden="true"
              className="block select-none text-[64px] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_#555555] transition-all duration-500 group-hover:[-webkit-text-stroke:1px_#F97316] lg:text-[80px]"
            >
              02
            </span>

            {/* Heading */}
            <h3 className="mt-3 text-[28px] font-bold tracking-[-0.035em] text-white lg:text-[34px]">
              Our Vision
            </h3>

            {/* Orange Underline */}
            <div className="mv-accent mt-3 h-[2px] w-11 bg-[#F97316]" />

            {/* Description */}
            <p className="mt-4 max-w-[420px] text-[14px] font-medium leading-[1.85] text-[#B8B8B8] sm:text-[15px] lg:text-[16px]">
              To create a trusted learning destination that
              bridges education and industry, nurturing
              skilled innovators and future-ready
              technology professionals.
            </p>
          </article>
        </div>

        {/* ================= BOTTOM TAGLINE ================= */}

        <div className="mv-bottom flex items-center justify-between gap-4 border-t border-[#363636] pt-5">

          <p className="text-[10px] font-medium uppercase leading-relaxed tracking-[0.06em] text-[#999999] sm:text-[12px]">
            Building the Next Generation of Tech Professionals
          </p>

          <ArrowUpRight
            aria-hidden="true"
            size={26}
            strokeWidth={1.8}
            className="shrink-0 text-[#F97316]"
          />
        </div>
      </div>
    </section>
  );
};

export default MissionVision;