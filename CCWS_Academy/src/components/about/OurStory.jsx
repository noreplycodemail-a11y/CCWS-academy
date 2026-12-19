import { useLayoutEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "@fontsource-variable/plus-jakarta-sans";

import storyMainImage from "../../assets/images/about-student.jpg";
import storySmallImage from "../../assets/images/about-mentor.png";

gsap.registerPlugin(ScrollTrigger);

const OurStory = () => {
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

        tl.from(select(".story-header"), {
          y: 15,
          autoAlpha: 0,
          duration: 0.5,
        });

        tl.from(
          select(".story-heading-line"),
          {
            yPercent: 110,
            duration: 0.75,
            stagger: 0.12,
          },
          0.2
        );

        tl.from(
          select(".story-brush"),
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
          },
          0.8
        );

        tl.fromTo(
          select(".story-main-image"),
          {
            clipPath: "inset(0% 0% 0% 100%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power3.inOut",
          },
          0.2
        );

        tl.fromTo(
          select(".story-small-image"),
          {
            clipPath: "inset(0% 100% 0% 0%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1,
            ease: "power3.inOut",
          },
          0.45
        );

        tl.from(
          select(".story-image"),
          {
            scale: 1.1,
            duration: 1.4,
            stagger: 0.15,
          },
          0.3
        );

        tl.from(
          select(".story-content"),
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.12,
          },
          0.65
        );

        tl.from(
          select(".story-bottom"),
          {
            y: 12,
            autoAlpha: 0,
            duration: 0.5,
          },
          1.3
        );
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="our-story-heading"
      className="relative w-full overflow-hidden bg-white py-10 sm:py-12 lg:py-14"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      <div className="relative mx-auto w-[90%] max-w-[1440px]">

        {/* Section Header */}
        <div className="story-header flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E2DC] pb-4">

          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 shrink-0 bg-[#EA580C]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#EA580C] sm:text-[12px]">
              The Story Behind CCWS Academy
            </span>
          </div>

          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C857E] sm:text-[12px]">
            01 / Our Story
          </span>
        </div>

        {/* Main Editorial Layout */}
        <div className="mt-7 grid items-start gap-8 lg:mt-9 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 xl:gap-16">

          {/* LEFT COLUMN */}
          <div className="relative min-w-0">

            {/* Heading */}
            <h2
              id="our-story-heading"
              className="text-[clamp(34px,4.1vw,64px)] font-extrabold leading-[1.12] tracking-[-0.055em] text-[#141414]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="story-heading-line block">
                  Learning Today.
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="story-heading-line block">
                  Leading
                </span>
              </span>

              <span className="block overflow-hidden pb-2">
                <span className="story-heading-line block text-[#EA580C]">
                  Tomorrow.
                </span>
              </span>
            </h2>

            {/* Orange Brush Stroke */}
            <div
              aria-hidden="true"
              className="story-brush -mt-1 w-[210px] sm:w-[260px] lg:w-[300px]"
            >
              <svg
                viewBox="0 0 340 22"
                fill="none"
                className="h-auto w-full"
              >
                <path
                  d="M3 13C79 1 203 1 337 9C230 5 110 13 22 19L3 13Z"
                  fill="#F97316"
                />

                <path
                  d="M40 18C123 9 227 8 308 13"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </div>

            {/* Small Image */}
            <div className="story-small-image relative mt-6 h-[190px] w-full overflow-hidden rounded-[10px] bg-[#F1EAE1] sm:h-[230px] lg:h-[210px] xl:h-[240px]">

              <img
                src={storySmallImage}
                alt="Hands-on coding and software development"
                loading="lazy"
                decoding="async"
                className="story-image h-full w-full object-cover object-center"
              />

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 to-transparent" />
            </div>

            {/* Image Caption */}
            <div className="story-content mt-4 flex items-center gap-3">

              <span className="h-px w-7 shrink-0 bg-[#EA580C]" />

              <p className="text-[12px] font-medium leading-relaxed text-[#77716B] sm:text-[13px]">
                Knowledge into action. Ideas into reality.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="relative min-w-0">

            {/* Large Image */}
            <div className="story-main-image relative h-[250px] w-full overflow-hidden rounded-[10px] bg-[#F1EAE1] sm:h-[310px] lg:h-[280px] xl:h-[320px]">

              <img
                src={storyMainImage}
                alt="Students collaborating in a software development classroom"
                loading="lazy"
                decoding="async"
                className="story-image h-full w-full object-cover object-center"
              />

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 to-transparent" />
            </div>

            {/* Story Content */}
            <div className="relative mt-6 border-l-[3px] border-[#F97316] pl-5 sm:pl-6">

              <h3 className="story-content max-w-[620px] text-[clamp(22px,2.1vw,30px)] font-bold leading-[1.35] tracking-[-0.035em] text-[#141414]">
                Bridging the gap between education and industry.
              </h3>

              <p className="story-content mt-3 text-[14px] font-medium leading-[1.85] text-[#65615C] sm:text-[15px] lg:text-[16px]">
                CCWS Academy is built on a simple belief —
                learning technology should go beyond textbooks
                and classrooms.
              </p>

              <p className="story-content mt-3 text-[14px] font-medium leading-[1.85] text-[#65615C] sm:text-[15px] lg:text-[16px]">
                Through practical training, expert mentorship
                and real-world projects, we help aspiring
                professionals turn their knowledge into
                meaningful skills and prepare for the evolving
                technology industry.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="story-bottom mt-8 flex items-center justify-between gap-4 border-t border-[#E7E2DC] pt-5">

          <p className="text-[14px] font-bold tracking-[-0.02em] text-[#141414] sm:text-[16px]">
            Learn with Purpose.{" "}
            <span className="text-[#EA580C]">
              Build with Confidence.
            </span>
          </p>

          <ArrowDownRight
            aria-hidden="true"
            size={30}
            strokeWidth={1.5}
            className="shrink-0 text-[#EA580C]"
          />
        </div>
      </div>
    </section>
  );
};

export default OurStory;