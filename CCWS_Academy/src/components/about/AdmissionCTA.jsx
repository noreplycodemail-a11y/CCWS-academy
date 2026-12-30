import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEnquiryModal } from "../../context/EnquiryModalContext";
import "@fontsource-variable/plus-jakarta-sans";

gsap.registerPlugin(ScrollTrigger);

const AdmissionCTA = () => {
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

        tl.from(select(".admission-eyebrow"), {
          y: 15,
          opacity: 0,
          duration: 0.5,
        })
          .from(
            select(".admission-heading"),
            {
              yPercent: 110,
              duration: 0.8,
            },
            0.15
          )
          .fromTo(
            select(".admission-fill"),
            {
              clipPath: "inset(0% 100% 0% 0%)",
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.2,
              ease: "power2.inOut",
            },
            0.7
          )
          .fromTo(
            select(".admission-brush"),
            {
              scaleX: 0,
              transformOrigin: "left center",
            },
            {
              scaleX: 1,
              duration: 0.7,
            },
            1.1
          )
          .from(
            select(".admission-description"),
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
            },
            0.5
          )
          .from(
            select(".admission-button"),
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
              stagger: 0.12,
            },
            0.7
          );
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="admission-heading"
      className="relative w-full overflow-hidden bg-white"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      <div className="relative mx-auto w-[90%] max-w-[1440px] border-t border-[#E5DED6] py-6 sm:py-7 lg:py-8">

        <div className="flex flex-col items-center text-center">

          {/* Eyebrow */}

          <div className="admission-eyebrow flex items-center justify-center gap-3">

            <span className="h-px w-7 bg-[#EA580C]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EA580C]">
              Your Next Chapter
            </span>

            <span className="h-px w-7 bg-[#EA580C]" />

          </div>

          {/* Main Heading */}

          <h2
            id="admission-heading"
            className="mt-3 overflow-hidden pb-4 text-[clamp(32px,6vw,85px)] font-extrabold leading-[1.15] tracking-[-0.06em] text-[#141414]"
          >

            <span className="admission-heading inline-flex flex-wrap items-baseline justify-center gap-x-[0.2em] pb-3">

              <span>Ready to</span>

              {/* Orange Outline Text */}

              <span className="relative inline-block whitespace-nowrap">

                <span
                  className="text-transparent"
                  style={{
                    WebkitTextStroke: "1.5px #EA580C",
                  }}
                >
                  Grow?
                </span>

                {/* Animated Solid Text */}

                <span
                  aria-hidden="true"
                  className="admission-fill pointer-events-none absolute inset-0 text-[#EA580C]"
                >
                  Grow?
                </span>

                {/* Animated Brush Stroke */}

                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="admission-brush pointer-events-none absolute -bottom-2 left-0 h-[9px] w-full sm:h-[13px]"
                >
                  <path
                    d="M2 15 C65 3,170 -2,298 9 C185 5,80 10,2 19 Z"
                    fill="#EA580C"
                  />
                </svg>

              </span>

            </span>

          </h2>

          {/* Description */}

          <p className="admission-description max-w-[650px] text-[13px] font-medium leading-[1.7] text-[#65615C] sm:text-[15px]">
            Your ambition deserves the right direction.
            Take the next step with CCWS Academy.
          </p>

          {/* CTA Buttons */}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">

            {/* Primary Button */}

            <button
              type="button"
              onClick={useEnquiryModal().openEnquiry}
              className="admission-button group relative inline-flex cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-[#141414] px-6 py-3 text-[13px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] sm:text-[14px]"
            >

              {/* Hover Background */}

              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full rounded-full bg-[#EA580C] transition-transform duration-500 ease-out group-hover:translate-y-0 motion-reduce:transition-none"
              />

              <span className="relative z-10">
                Start Your Journey
              </span>

              <ArrowUpRight
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="relative z-10 text-[#F97316] transition-all duration-300 group-hover:text-white motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />

            </button>

            {/* Secondary Button */}

            <Link
              to="/offline-program/full-stack-development"
              className="admission-button group inline-flex items-center gap-2 py-2 text-[13px] font-bold text-[#141414] transition-colors duration-300 hover:text-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C] sm:text-[14px]"
            >

              <span className="relative">

                Explore Programs

                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#EA580C] transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
                />

              </span>

              <ArrowUpRight
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
                className="text-[#EA580C] transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AdmissionCTA;