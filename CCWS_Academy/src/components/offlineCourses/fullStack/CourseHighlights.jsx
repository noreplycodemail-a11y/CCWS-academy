import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Clock, Code2, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlightIconMap = {
  Clock,
  MapPin,
  Code2,
  Briefcase,
};

const CourseHighlights = ({ highlights }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !highlights?.items?.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.fromTo(
        ".ch-connect-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.65,
          ease: "power2.out",
          transformOrigin: "left center",
        }
      )
        .from(
          ".ch-outline-num",
          {
            opacity: 0,
            y: 10,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.1
        )
        .from(
          ".ch-icon-circle",
          {
            scale: 0.6,
            opacity: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.4)",
            clearProps: "transform",
          },
          0.15
        )
        .from(
          ".ch-text-group",
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.2
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [highlights]);

  if (!highlights?.items?.length) return null;

  return (
    <section
      ref={sectionRef}
      aria-label="Course Highlights"
      className="bg-[#141414] text-white overflow-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto py-8 lg:py-9 lg:min-h-[245px] flex flex-col justify-between gap-6">
        {/* Top Editorial Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.2em]">
          <span className="text-[#EA580C]">{highlights.eyebrow}</span>
          <span className="text-[#9CA3AF]">{highlights.topRight}</span>
        </div>

        {/* Four Highlights */}
        <div className="relative">
          {/* Animated Orange Dashed Connecting Line (Desktop) */}
          <div
            aria-hidden="true"
            className="ch-connect-line hidden lg:block absolute top-[22px] left-[12%] right-[12%] h-[1px] border-t border-dashed border-[#EA580C]/60 pointer-events-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
            {highlights.items.map((item) => {
              const Icon = highlightIconMap[item.iconName] || Code2;

              return (
                <div
                  key={item.number}
                  className="group relative flex flex-col items-start lg:px-6 first:lg:pl-0 last:lg:pr-0 lg:border-r lg:border-white/10 last:lg:border-r-0"
                >
                  {/* Icon + Outlined Number Row */}
                  <div className="relative z-10 flex items-center justify-between w-full mb-3">
                    <div
                      className="
                        ch-icon-circle
                        w-11 h-11 rounded-full
                        bg-[#141414]
                        border border-[#EA580C]
                        text-[#EA580C]
                        flex items-center justify-center
                        transition-colors duration-200
                        group-hover:bg-[#EA580C] group-hover:text-white
                      "
                    >
                      <Icon size={18} strokeWidth={1.9} />
                    </div>

                    <span
                      aria-hidden="true"
                      className="
                        ch-outline-num
                        text-[32px] font-extrabold leading-none tracking-tight
                        text-transparent select-none
                      "
                      style={{
                        WebkitTextStroke: "1px rgba(255, 255, 255, 0.22)",
                      }}
                    >
                      {item.number}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="ch-text-group">
                    <h2 className="text-[17px] lg:text-[18px] font-bold text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-[13px] text-[#9CA3AF] mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-white/10 text-[11px] font-bold uppercase tracking-[0.2em]">
          <span className="text-[#9CA3AF]">{highlights.bottomLeft}</span>
          <span className="text-[#EA580C]">{highlights.bottomRight}</span>
        </div>
      </div>
    </section>
  );
};

export default CourseHighlights;
