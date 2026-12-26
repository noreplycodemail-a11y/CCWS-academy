
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    id: "01",
    value: "45",
    title: "Days of Learning",
    description: "Focused practical training",
  },
  {
    id: "02",
    value: "03",
    title: "Core Technologies",
    description: "HTML · CSS · JavaScript",
  },
  {
    id: "03",
    value: "Live",
    title: "Practical Learning",
    description: "Build interactive websites",
  },
  {
    id: "04",
    value: "01",
    title: "Starting Point",
    description: "Your journey into tech",
  },
];

export default function WebDevHighlights() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const items = gsap.utils.toArray(
          section.querySelectorAll("[data-highlight]")
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
        });

        // Header reveal
        tl.from("[data-highlight-header]", {
          y: 12,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
        });

        // Individual highlight animation
        items.forEach((item, index) => {
          const outline = item.querySelector(
            "[data-outline]"
          );

          const fill = item.querySelector(
            "[data-fill]"
          );

          const content = item.querySelector(
            "[data-content]"
          );

          const line = item.querySelector(
            "[data-line]"
          );

          const position = 0.3 + index * 0.3;

          tl.from(
            outline,
            {
              y: 35,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
            },
            position
          );

          // Orange color fill: bottom to top
          tl.fromTo(
            fill,
            {
              clipPath: "inset(100% 0 0 0)",
            },
            {
              clipPath: "inset(0% 0 0 0)",
              duration: 1.1,
              ease: "power2.inOut",
            },
            position + 0.4
          );

          tl.from(
            content,
            {
              y: 12,
              opacity: 0,
              duration: 0.6,
              ease: "power2.out",
            },
            position + 0.55
          );

          tl.fromTo(
            line,
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              duration: 0.7,
              ease: "power2.out",
            },
            position + 0.7
          );
        });

        tl.from(
          "[data-highlight-footer]",
          {
            opacity: 0,
            y: 8,
            duration: 0.5,
          },
          "-=0.3"
        );
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141414] py-8 text-white lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">

        {/* Section Header */}
        <div
          data-highlight-header
          className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#F97316]" />

            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#F97316] sm:text-xs">
              The Web Development Experience
            </span>
          </div>

          <span className="text-[10px] uppercase tracking-[0.15em] text-white/50 sm:text-xs">
            02 / Course Highlights
          </span>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-2 py-6 lg:grid-cols-4 lg:py-7">

          {highlights.map((item, index) => (
            <div
              key={item.id}
              data-highlight
              className={`
                group relative min-w-0 px-4 py-4
                sm:px-6 lg:px-8 lg:py-0
                ${index === 0 ? "lg:pl-0" : ""}
                ${index === 3 ? "lg:pr-0" : ""}
                ${index % 2 === 0 ? "border-r border-white/15" : ""}
                ${index === 1 ? "lg:border-r lg:border-white/15" : ""}
                ${index < 2 ? "border-b border-white/15 lg:border-b-0" : ""}
              `}
            >

              {/* Numerical Index */}
              <div className="mb-2 flex items-center gap-2">
                <span className="text-[11px] tracking-widest text-white/40">
                  {item.id}
                </span>

                <span className="h-px w-5 bg-white/25 transition-all duration-500 group-hover:w-9 group-hover:bg-[#F97316]" />
              </div>

              {/* Kinetic Typography */}
              <div className="relative w-fit transition-transform duration-500 ease-out group-hover:-translate-y-1.5">

                {/* Outline Text */}
                <span
                  data-outline
                  className="block select-none text-[clamp(3rem,6vw,6rem)] font-bold leading-[1.05] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_#F97316]"
                >
                  {item.value}
                </span>

                {/* Orange Filled Text */}
                <span
                  data-fill
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 block select-none text-[clamp(3rem,6vw,6rem)] font-bold leading-[1.05] tracking-[-0.06em] text-[#F97316]"
                >
                  {item.value}
                </span>

              </div>

              {/* Highlight Content */}
              <div data-content className="mt-3">

                <h3 className="text-sm font-semibold leading-snug text-white sm:text-base lg:text-lg">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-white/50 transition-colors duration-300 group-hover:text-white/85 sm:text-sm">
                  {item.description}
                </p>

              </div>

              {/* Animated Underline */}
              <div className="relative mt-5 h-px w-full bg-white/15">
                <div
                  data-line
                  className="h-[2px] w-9 origin-left bg-[#F97316] transition-[width] duration-500 ease-out group-hover:w-full"
                />
              </div>

            </div>
          ))}

        </div>

        {/* Bottom Information Strip */}
        <div
          data-highlight-footer
          className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4"
        >
          <span className="text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
            Learn the basics. Build with confidence.
          </span>

          <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-[#F97316]">
            Foundation to Creation
            <ArrowUpRight size={13} />
          </span>
        </div>

      </div>
    </section>
  );
}
