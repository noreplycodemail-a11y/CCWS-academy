
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import gsap from "gsap";

import "@fontsource-variable/plus-jakarta-sans";

import aboutHeroImage from "../../assets/images/internship.jpg";
const AboutHero = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        // Breadcrumb animation
        timeline.from(".about-breadcrumb", {
          y: -10,
          autoAlpha: 0,
          duration: 0.4,
        });

        // Eyebrow animation
        timeline.from(
          ".about-eyebrow",
          {
            y: 15,
            autoAlpha: 0,
            duration: 0.45,
          },
          "-=0.2"
        );

        // Heading line reveal
        timeline.from(
          ".about-heading-line",
          {
            yPercent: 110,
            duration: 0.85,
            stagger: 0.15,
          },
          "-=0.25"
        );

        // Description animation
        timeline.from(
          ".about-description",
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
          },
          "-=0.4"
        );

        // Button animation
        timeline.from(
          ".about-hero-button",
          {
            y: 15,
            autoAlpha: 0,
            duration: 0.5,
          },
          "-=0.35"
        );

        // Image mask reveal
        timeline.fromTo(
          ".about-image-wrapper",
          {
            clipPath: "inset(0% 100% 0% 0%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power3.inOut",
          },
          0.2
        );

        // Image zoom-out animation
        timeline.from(
          ".about-hero-image",
          {
            scale: 1.12,
            duration: 1.5,
            ease: "power3.out",
          },
          0.2
        );

        // Decorative outline animation
        timeline.from(
          ".about-image-outline",
          {
            autoAlpha: 0,
            x: -10,
            y: -10,
            duration: 0.6,
          },
          "-=0.5"
        );
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-hero-heading"
      className="relative w-full overflow-hidden bg-[#F8F4EE]"
      style={{
        fontFamily:
          '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      {/* Main Container - Navbar Width */}
      <div className="relative mx-auto w-[90%] max-w-[1440px] pb-10 pt-6 sm:pb-12 lg:pb-12 lg:pt-7">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="about-breadcrumb flex items-center gap-2 text-[13px] font-medium sm:text-sm"
        >
          <Link
            to="/"
            className="text-[#77716B] transition-colors duration-300 hover:text-[#F97316]"
          >
            Home
          </Link>

          <ChevronRight
            size={15}
            strokeWidth={1.8}
            aria-hidden="true"
            className="text-[#A39C94]"
          />

          <span
            aria-current="page"
            className="font-semibold text-[#EA580C]"
          >
            About Us
          </span>
        </nav>

        {/* Hero Layout */}
        <div className="mt-7 grid items-center gap-9 lg:mt-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:gap-16">

          {/* Left Side Content */}
          <div className="relative z-10 min-w-0">

            {/* Eyebrow */}
            <div className="about-eyebrow mb-5 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-9 bg-[#F97316]"
              />

              <span className="text-[12px] font-bold uppercase tracking-[0.17em] text-[#EA580C] sm:text-[13px]">
                Who We Are
              </span>
            </div>

            {/* Main Heading */}
            <h1
              id="about-hero-heading"
              className="text-[clamp(34px,4.4vw,72px)] font-extrabold leading-[1.16] tracking-[-0.055em] text-[#111111]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="about-heading-line block">
                  Building Skills.
                </span>
              </span>

              <span className="block overflow-hidden pb-2">
                <span className="about-heading-line block text-[#EA580C]">
                  Shaping Futures.
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="about-description mt-5 max-w-[550px] text-[15px] font-medium leading-[1.85] tracking-[-0.015em] text-[#555B63] sm:text-base lg:text-[17px]">
              Empowering aspiring developers with practical
              knowledge, real-world experience and
              industry-focused learning.
            </p>

            {/* CTA Button */}
            <div className="about-hero-button mt-7 lg:mt-8">
              <Link
                to="/offline-program/full-stack-development"
                className="group inline-flex items-center justify-center gap-4 rounded-full bg-[#141414] px-6 py-3.5 text-[14px] font-bold text-white transition-colors duration-300 hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] sm:px-7 sm:text-[15px]"
              >
                Explore Our Programs

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="relative min-w-0 pb-3 pr-3 lg:pb-4 lg:pr-4">

            {/* Orange Decorative Outline */}
            <div
              aria-hidden="true"
              className="about-image-outline pointer-events-none absolute inset-0 left-3 top-3 rounded-[24px] border border-[#F97316]/50 bg-[#F97316]/5 lg:left-4 lg:top-4 lg:rounded-[28px]"
            />

            {/* Main Image Wrapper */}
            <div className="about-image-wrapper relative z-10 h-[260px] w-full overflow-hidden rounded-[20px] bg-[#E9DED1] sm:h-[340px] sm:rounded-[24px] lg:h-[365px] xl:h-[410px]">

              <img
                src={aboutHeroImage}
                alt="Students collaborating on software development projects"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="about-hero-image h-full w-full object-cover object-center"
              />

              {/* Subtle Image Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
