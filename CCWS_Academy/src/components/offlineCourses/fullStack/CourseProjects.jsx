import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, Code2, Globe, LayoutDashboard, Palette } from "lucide-react";
import unitedInfracityImg from "../../../assets/images/United Infracity Pvt. Ltd..webp";
import gcaaaAdminImg from "../../../assets/images/academy-project-gcaaa-sanitized.webp";
import abhikramImg from "../../../assets/images/full-projects/abhikarm-frontend.onrender.com_.png";

gsap.registerPlugin(ScrollTrigger);

const CourseProjects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      tl.fromTo(
        ".cp-heading",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "all",
        }
      )
        .fromTo(
          ".cp-bg-decor",
          { scale: 0.92, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "all",
          },
          0.15
        )
        .fromTo(
          ".cp-screen-center",
          { scale: 0.94, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "all",
          },
          0.3
        )
        .fromTo(
          ".cp-screen-left",
          { x: -24, y: 18, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "all",
          },
          0.55
        )
        .fromTo(
          ".cp-screen-right",
          { x: 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "all",
          },
          0.7
        )
        .fromTo(
          ".cp-connect-svg",
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            ease: "power1.out",
            clearProps: "all",
          },
          0.9
        )
        .fromTo(
          ".cp-float-label",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "all",
          },
          1.1
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Practical Projects Showcase"
      className="bg-white text-[#141414] py-12 lg:py-16 overflow-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Top Decorative Label */}
        <div className="flex justify-end mb-1.5">
          <span className="cp-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#756F68]">
            THE PRACTICAL EXPERIENCE
          </span>
        </div>

        {/* Centered Section Heading */}
        <div className="text-center mx-auto mb-6">
          <p className="cp-heading text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#EA580C]">
            FROM CONCEPT TO REALITY
          </p>
          <h2 className="cp-heading text-[clamp(26px,3.2vw,46px)] font-extrabold leading-[1.15] tracking-[-0.03em] mt-1.5">
            <span className="text-[#141414]">Don&apos;t Just Write Code. </span>
            <span className="text-[#EA580C]">Create Experiences.</span>
          </h2>
          <p className="cp-heading text-[15px] text-[#655F59] mt-1.5">
            Explore real-world applications and practical development experiences.
          </p>
        </div>

        {/* Warm Cream Visual Canvas */}
        <div
          className="
            relative rounded-[18px]
            bg-[#F5F1EC] border border-[#E5D9CB]
            p-5 sm:p-8 lg:p-0
            lg:h-[440px]
            overflow-hidden
          "
          style={{
            backgroundImage:
              "radial-gradient(rgba(20, 20, 20, 0.1) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          {/* Background Decorative Circle & Concentric Outlines */}
          <div
            aria-hidden="true"
            className="cp-bg-decor hidden lg:flex items-center justify-center absolute inset-0 pointer-events-none"
          >
            <div className="w-[340px] h-[340px] rounded-full bg-[#EADBC8]/60" />
            <div className="absolute w-[440px] h-[440px] rounded-full border border-[#EA580C]/25" />
            <div className="absolute w-[550px] h-[550px] rounded-full border border-dashed border-[#141414]/15" />
          </div>

          {/* Minimal Coding Symbols & Plus Signs */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute top-16 left-10 font-mono text-[13px] font-bold text-[#EA580C]/55 select-none pointer-events-none"
          >
            &lt;/&gt;
          </span>
          <span
            aria-hidden="true"
            className="hidden lg:block absolute bottom-10 right-12 font-mono text-[15px] font-bold text-[#141414]/30 select-none pointer-events-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="hidden lg:block absolute top-20 right-12 font-mono text-[12px] font-bold text-[#141414]/30 select-none pointer-events-none"
          >
            {`{ }`}
          </span>

          {/* Curved Dashed Orange Connecting Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 440"
            fill="none"
            className="cp-connect-svg hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
          >
            <path
              d="M 190 290 Q 260 205 350 205"
              stroke="#EA580C"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
            <path
              d="M 650 175 Q 720 165 775 205"
              stroke="#EA580C"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
          </svg>

          {/* Overlapping Project Screens Composition */}
          <div className="relative z-10 flex flex-col gap-5 lg:block lg:w-full lg:h-full">
            {/* 1. Main Center Screen — United Infracity Pvt. Ltd. */}
            <div className="w-full lg:w-[53%] lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-6 z-10 hover:z-40">
              <div
                className="
                  cp-screen-center
                  rounded-[12px] overflow-hidden
                  bg-[#141414] border border-[#141414]
                  shadow-[0_12px_30px_-12px_rgba(20,20,20,0.22)]
                  transition-all duration-300 ease-out
                  lg:hover:-translate-y-1.5 lg:hover:scale-[1.02]
                  lg:hover:shadow-[0_20px_42px_-12px_rgba(20,20,20,0.28)]
                "
              >
                <div className="flex items-center justify-between px-3.5 py-2 bg-[#141414] text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  </div>
                  <span className="text-[11px] font-medium text-[#D6CBC0] truncate">
                    United Infracity Pvt. Ltd.
                  </span>
                  <span className="w-6" />
                </div>
                <div className="max-h-[250px] lg:max-h-[275px] overflow-hidden bg-white">
                  <img
                    src={unitedInfracityImg}
                    alt="United Infracity Pvt. Ltd. Real Estate Website"
                    className="w-full h-auto object-cover object-top block"
                  />
                </div>
              </div>
            </div>

            {/* 2. Bottom-Left Screen — GCAAA Admin Panel (cropped bottom to hide Windows taskbar) */}
            <div className="w-full sm:w-[75%] lg:w-[33%] lg:absolute lg:left-6 lg:bottom-6 z-20 hover:z-40">
              <div
                className="
                  cp-screen-left
                  rounded-[12px] overflow-hidden
                  bg-white border border-[#E5D9CB]
                  shadow-[0_12px_28px_-10px_rgba(20,20,20,0.18)]
                  transition-all duration-300 ease-out
                  lg:hover:-translate-y-1.5 lg:hover:scale-[1.02]
                  lg:hover:shadow-[0_20px_42px_-12px_rgba(20,20,20,0.26)]
                "
              >
                <div className="overflow-hidden">
                  <img
                    src={gcaaaAdminImg}
                    alt="GCAAA Admin Panel Full Stack Development"
                    className="w-full h-auto object-cover object-top block -mb-3"
                  />
                </div>
              </div>
            </div>

            {/* 3. Right-Side Screen — Abhikram Architect */}
            <div className="w-full sm:w-[55%] lg:w-[23%] lg:absolute lg:right-6 lg:top-14 z-20 hover:z-40">
              <div
                className="
                  cp-screen-right
                  rounded-[12px] overflow-hidden
                  bg-white border border-[#E5D9CB]
                  shadow-[0_12px_28px_-10px_rgba(20,20,20,0.18)]
                  transition-all duration-300 ease-out
                  lg:hover:-translate-y-1.5 lg:hover:scale-[1.02]
                  lg:hover:shadow-[0_20px_42px_-12px_rgba(20,20,20,0.26)]
                "
              >
                <div className="flex items-center justify-between px-3 py-1.5 bg-[#141414] text-white">
                  <span className="text-[10.5px] font-medium text-[#D6CBC0] truncate">
                    Abhikram Architect
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
                </div>
                <div className="max-h-[220px] lg:max-h-[245px] overflow-hidden bg-white">
                  <img
                    src={abhikramImg}
                    alt="Abhikram Architect Website"
                    className="w-full h-auto object-cover object-top block"
                  />
                </div>
              </div>
            </div>

            {/* Floating Labels */}
            <div
              className="
                cp-float-label
                hidden lg:inline-flex items-center gap-1.5
                absolute left-7 top-6 z-30
                bg-white text-[#141414] border border-[#E5D9CB]
                px-3 py-1.5 rounded-full text-[11.5px] font-semibold
                shadow-[0_4px_12px_rgba(20,20,20,0.06)]
              "
            >
              <Code2 size={13.5} className="text-[#EA580C]" />
              <span>Frontend Development</span>
            </div>

            <div
              className="
                cp-float-label
                hidden lg:inline-flex items-center gap-1.5
                absolute right-7 top-4 z-30
                bg-white text-[#141414] border border-[#E5D9CB]
                px-3 py-1.5 rounded-full text-[11.5px] font-semibold
                shadow-[0_4px_12px_rgba(20,20,20,0.06)]
              "
            >
              <Palette size={13.5} className="text-[#EA580C]" />
              <span>Website Design</span>
            </div>

            <div
              className="
                cp-float-label
                hidden lg:inline-flex items-center gap-1.5
                absolute left-1/2 -translate-x-1/2 bottom-4 z-30
                bg-[#141414] text-white
                px-3 py-1.5 rounded-full text-[11.5px] font-semibold
                shadow-[0_4px_12px_rgba(20,20,20,0.12)]
              "
            >
              <LayoutDashboard size={13.5} className="text-[#EA580C]" />
              <span>Full Stack Development</span>
            </div>
          </div>
        </div>

        {/* Bottom Content */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-6 text-[13.5px] font-semibold text-[#141414]">
          <div className="inline-flex items-center gap-2">
            <Building2 size={16} className="text-[#EA580C]" />
            <span>Real Estate Websites</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <LayoutDashboard size={16} className="text-[#EA580C]" />
            <span>Admin Dashboards</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <Globe size={16} className="text-[#EA580C]" />
            <span>Professional Websites</span>
          </div>
        </div>

        {/* Thin Divider + Decorative Text */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-4 mt-5 border-t border-[#E5D9CB] text-[11px] font-bold uppercase tracking-[0.2em]">
          <span className="text-[#756F68]">IMAGINE. DEVELOP. DEPLOY.</span>
          <span className="text-[#EA580C]">BUILD WHAT MATTERS.</span>
        </div>
      </div>
    </section>
  );
};

export default CourseProjects;
