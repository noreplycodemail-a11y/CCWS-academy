import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CIRCUIT_PATH =
  "M 40 34 L 210 34 Q 225 34 225 49 L 225 123 Q 225 138 240 138 L 435 138 Q 450 138 450 123 L 450 49 Q 450 34 465 34 L 660 34 Q 675 34 675 49 L 675 123 Q 675 138 690 138 L 860 138";

const highlights = [
  {
    id: "01",
    position: "upper",
    x: 115,
    y: 34,
    leftPct: "12.8%",
    metric: "06",
    numericTarget: 6,
    title: "Months",
    subtitle: "Structured Learning",
  },
  {
    id: "02",
    position: "lower",
    x: 340,
    y: 138,
    leftPct: "37.8%",
    metric: "04",
    numericTarget: 4,
    title: "Technologies",
    subtitle: "One Connected Stack",
  },
  {
    id: "03",
    position: "upper",
    x: 565,
    y: 34,
    leftPct: "62.8%",
    metric: "Live",
    numericTarget: null,
    title: "Projects",
    subtitle: "Hands-on Experience",
  },
  {
    id: "04",
    position: "lower",
    x: 790,
    y: 138,
    leftPct: "87.8%",
    metric: "Career",
    numericTarget: null,
    title: "Support",
    subtitle: "Professional Growth",
  },
];

const MERNHighlights = () => {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const particle1Ref = useRef(null);
  const particle2Ref = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    let particleTween1;
    let particleTween2;
    let pulseTween;

    const ctx = gsap.context(() => {
      // Left heading line-by-line reveal
      gsap.from(".mh-heading-line", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Circuit path draw-in from left to right (~1.5s)
      if (pathRef.current) {
        const totalLength = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }

      // Sequential highlight reveal (0.15s stagger)
      gsap.from(".mh-node-item", {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.15,
        delay: 0.25,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Subtle scale animation on connection nodes
      gsap.from(".mh-node-dot", {
        scale: 0,
        opacity: 0,
        duration: 0.45,
        stagger: 0.15,
        delay: 0.2,
        transformOrigin: "center center",
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Count-up for 06 and 04
      document.querySelectorAll(".mh-count-num").forEach((el) => {
        const target = Number(el.getAttribute("data-target") || 0);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.2,
          delay: 0.3,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.val)).padStart(2, "0");
          },
        });
      });

      // Subtle pulse on connection nodes
      pulseTween = gsap.to(".mh-node-ring", {
        scale: 1.45,
        opacity: 0.15,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.35,
        transformOrigin: "center center",
        ease: "sine.inOut",
      });

      // Continuous data particles along the SVG circuit path (6-8s)
      if (pathRef.current) {
        const pathEl = pathRef.current;
        const len = pathEl.getTotalLength();

        const proxy1 = { progress: 0 };
        particleTween1 = gsap.to(proxy1, {
          progress: 1,
          duration: 7,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            if (!particle1Ref.current) return;
            const pt = pathEl.getPointAtLength(proxy1.progress * len);
            particle1Ref.current.setAttribute("cx", pt.x);
            particle1Ref.current.setAttribute("cy", pt.y);
          },
        });

        const proxy2 = { progress: 0.5 };
        particleTween2 = gsap.to(proxy2, {
          progress: 1.5,
          duration: 7,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            if (!particle2Ref.current) return;
            const wrapped = proxy2.progress % 1;
            const pt = pathEl.getPointAtLength(wrapped * len);
            particle2Ref.current.setAttribute("cx", pt.x);
            particle2Ref.current.setAttribute("cy", pt.y);
          },
        });
      }

      // Pause continuous animations when outside viewport
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onEnter: () => {
          particleTween1?.play();
          particleTween2?.play();
          pulseTween?.play();
        },
        onEnterBack: () => {
          particleTween1?.play();
          particleTween2?.play();
          pulseTween?.play();
        },
        onLeave: () => {
          particleTween1?.pause();
          particleTween2?.pause();
          pulseTween?.pause();
        },
        onLeaveBack: () => {
          particleTween1?.pause();
          particleTween2?.pause();
          pulseTween?.pause();
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#141414] text-white overflow-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto py-7 lg:py-8">
        {/* Top Minimal Horizontal Header */}
        <div className="flex items-center justify-between gap-4 pb-3 mb-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="w-5 h-[2px] bg-[#EA580C] inline-block" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/90">
              THE MERN EXPERIENCE
            </span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
            BUILT FOR YOUR FUTURE
          </span>
        </div>

        {/* Main Content: 25% Left / 75% Right */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-7 lg:gap-8">
          {/* Left Content (25%) */}
          <div className="w-full lg:w-[25%] shrink-0">
            <h2 className="text-[clamp(26px,2.4vw,34px)] font-extrabold leading-[1.12] tracking-[-0.02em]">
              <span className="mh-heading-line block text-white">Learn.</span>
              <span className="mh-heading-line block text-white">Build.</span>
              <span className="mh-heading-line block text-[#EA580C]">
                Evolve.
              </span>
            </h2>
            <p className="mh-heading-line mt-3 text-[13.5px] text-[#9CA3AF] leading-relaxed max-w-[260px]">
              Your journey from learning to real-world development.
            </p>
          </div>

          {/* Right Animated Circuit (75%) */}
          <div
            className="w-full lg:w-[75%] relative rounded-xl"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          >
            {/* Desktop & Tablet Horizontal Connected Circuit */}
            <div className="hidden md:block relative w-full h-[175px]">
              <svg
                viewBox="0 0 900 175"
                fill="none"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Base dashed circuit track */}
                <path
                  d={CIRCUIT_PATH}
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeOpacity={hoveredNode ? "0.45" : "0.28"}
                  strokeDasharray="5 5"
                  className="transition-opacity duration-300"
                />

                {/* Animated draw-in circuit path */}
                <path
                  ref={pathRef}
                  d={CIRCUIT_PATH}
                  stroke="#EA580C"
                  strokeWidth="1.75"
                  strokeOpacity={hoveredNode ? "0.9" : "0.6"}
                  strokeLinecap="round"
                  className="transition-opacity duration-300"
                />

                {/* Data Particles */}
                <circle
                  ref={particle1Ref}
                  cx="40"
                  cy="34"
                  r="3.2"
                  fill="#FB923C"
                />
                <circle
                  ref={particle2Ref}
                  cx="450"
                  cy="86"
                  r="2.8"
                  fill="#EA580C"
                />

                {/* Connection Nodes */}
                {highlights.map((node) => {
                  const isHovered = hoveredNode === node.id;
                  return (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHovered ? 11 : 9}
                        fill="#EA580C"
                        fillOpacity="0.2"
                        className="mh-node-ring transition-all duration-300"
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHovered ? 5.5 : 4.5}
                        fill="#EA580C"
                        stroke="#141414"
                        strokeWidth="1.5"
                        className="mh-node-dot transition-all duration-300"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Highlight Labels Positioned Cleanly Around Nodes */}
              {highlights.map((node) => {
                const isUpper = node.position === "upper";
                const isHovered = hoveredNode === node.id;
                return (
                  <div
                    key={node.id}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{ left: node.leftPct }}
                    className={`mh-node-item absolute -translate-x-1/2 w-[145px] text-center cursor-default transition-transform duration-300 ${
                      isUpper ? "top-[48px]" : "top-[24px]"
                    } ${isHovered ? "scale-[1.03]" : ""}`}
                  >
                    <p
                      className={`text-[24px] lg:text-[28px] font-extrabold leading-none tracking-tight text-[#EA580C] ${
                        node.numericTarget !== null ? "mh-count-num" : ""
                      }`}
                      data-target={node.numericTarget ?? undefined}
                    >
                      {node.metric}
                    </p>
                    <p className="mt-1.5 text-[13.5px] font-bold text-white leading-tight">
                      {node.title}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-[#9CA3AF] leading-tight">
                      {node.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Mobile Vertical Connected Timeline */}
            <div className="md:hidden relative pl-6 py-2 space-y-5 border-l border-dashed border-[#EA580C]/45 ml-2">
              {highlights.map((node) => (
                <div key={node.id} className="mh-node-item relative">
                  <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#EA580C] ring-4 ring-[#EA580C]/20" />
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`text-[22px] font-extrabold text-[#EA580C] leading-none ${
                        node.numericTarget !== null ? "mh-count-num" : ""
                      }`}
                      data-target={node.numericTarget ?? undefined}
                    >
                      {node.metric}
                    </span>
                    <span className="text-[14px] font-bold text-white">
                      {node.title}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#9CA3AF] mt-0.5">
                    {node.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Decorative Strip */}
        <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#9CA3AF]">
          <span>CODE · CONNECT · CREATE</span>
          <span>01 — 04</span>
        </div>
      </div>
    </section>
  );
};

export default MERNHighlights;
