import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  CheckCircle2,
  Database,
  Monitor,
  Server,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const layerIconMap = {
  Monitor,
  Server,
  Database,
};

const CourseOverview = ({ overview }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !overview) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".co-left-stagger", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(".co-arch-layer", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.fromTo(
        ".co-data-packet",
        { y: -6, opacity: 0 },
        {
          y: 18,
          opacity: 1,
          duration: 1.4,
          repeat: -1,
          ease: "power1.inOut",
          stagger: 0.45,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [overview]);

  if (!overview) return null;

  const handleDiscoverCurriculum = () => {
    const syllabusEl = document.getElementById("course-syllabus");
    if (syllabusEl) {
      syllabusEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Course Overview"
      className="bg-white text-[#141414] py-14 lg:py-20 overflow-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Content */}
        <div className="lg:col-span-6 space-y-5">
          <p className="co-left-stagger text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#EA580C]">
            {overview.eyebrow}
          </p>

          <h2 className="co-left-stagger text-[clamp(30px,3.6vw,48px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#141414]">
            <span className="block">{overview.headingLine1}</span>
            <span className="block">
              {overview.headingLine2Prefix}
              <span className="text-[#EA580C]">
                {overview.headingLine2Highlight}
              </span>
            </span>
          </h2>

          <p className="co-left-stagger text-[15px] lg:text-[16px] text-[#655F59] leading-relaxed max-w-xl">
            {overview.description}
          </p>

          <ul className="co-left-stagger space-y-2.5 pt-1">
            {overview.learningPoints.map((point) => (
              <li
                key={point}
                className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#141414]"
              >
                <CheckCircle2
                  size={17}
                  className="text-[#EA580C] shrink-0"
                  strokeWidth={2.2}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="co-left-stagger pt-2">
            <button
              type="button"
              onClick={handleDiscoverCurriculum}
              className="
                inline-flex items-center gap-2
                bg-[#141414] text-white
                px-6 py-3 rounded-full
                text-[14.5px] font-semibold
                hover:bg-[#EA580C]
                transition-colors duration-200
                group cursor-pointer
              "
            >
              <span>{overview.ctaLabel}</span>
              <ArrowDownRight
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>
          </div>
        </div>

        {/* Right Custom Full Stack Architecture Illustration */}
        <div className="lg:col-span-6">
          <div
            className="
              relative rounded-[18px]
              bg-[#F5F1EC]
              border border-[#E5D9CB]
              p-6 sm:p-8
            "
            style={{
              backgroundImage:
                "radial-gradient(rgba(20, 20, 20, 0.1) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            <div className="flex items-center justify-between mb-5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#655F59]">
              <span>FULL STACK ARCHITECTURE</span>
              <span className="text-[#EA580C]">DATA FLOW</span>
            </div>

            <div className="flex flex-col items-center">
              {overview.architectureLayers.map((layer, index) => {
                const Icon = layerIconMap[layer.iconName] || Monitor;
                const isDark = layer.variant === "dark";
                const isLast =
                  index === overview.architectureLayers.length - 1;

                return (
                  <div key={layer.id} className="w-full flex flex-col items-center">
                    {/* Layer Panel */}
                    <div
                      className={`
                        co-arch-layer w-full rounded-[12px] p-4 sm:px-5 sm:py-4
                        border transition-colors duration-200
                        flex items-center justify-between gap-4
                        ${
                          isDark
                            ? "bg-[#141414] text-white border-[#141414] hover:border-[#EA580C]"
                            : "bg-white text-[#141414] border-[#E5D9CB] hover:border-[#EA580C]"
                        }
                      `}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`
                            w-9 h-9 rounded-[9px] flex items-center justify-center shrink-0
                            ${
                              isDark
                                ? "bg-[#EA580C]/20 text-[#EA580C]"
                                : "bg-[#FFF3E8] text-[#EA580C]"
                            }
                          `}
                        >
                          <Icon size={18} strokeWidth={2} />
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-[15px] font-bold leading-snug ${
                              isDark ? "text-white" : "text-[#141414]"
                            }`}
                          >
                            {layer.layer}
                          </p>
                          <p
                            className={`text-[12.5px] truncate ${
                              isDark ? "text-[#9CA3AF]" : "text-[#655F59]"
                            }`}
                          >
                            {layer.tech}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`
                          text-[11px] font-bold uppercase tracking-[0.14em] shrink-0
                          ${isDark ? "text-[#EA580C]" : "text-[#655F59]"}
                        `}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    {/* Connecting Line + Animated Orange Data Packet */}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="relative h-7 w-[2px] bg-[#E5D9CB] flex justify-center overflow-hidden"
                      >
                        <span className="co-data-packet w-2 h-2 rounded-full bg-[#EA580C]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseOverview;
