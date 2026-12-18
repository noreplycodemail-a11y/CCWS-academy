import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  Code2,
  GraduationCap,
  UserRound,
  UsersRound,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import whyChooseImg from "../../assets/images/whyChoose.webp";

gsap.registerPlugin(ScrollTrigger);

const leftBenefits = [
  {
    id: "live-mentor-led-classes",
    title: "Live Mentor-Led Classes",
    description: "Learn directly from industry mentors.",
    icon: UsersRound,
    side: "left",
  },
  {
    id: "project-based-learning",
    title: "Project-Based Learning",
    description: "Apply your skills through real-world projects.",
    icon: Code2,
    side: "left",
  },
];

const rightBenefits = [
  {
    id: "small-batches-personal-attention",
    title: "Small Batches, Personal Attention",
    description: "Experience focused learning with individual guidance.",
    icon: UserRound,
    side: "right",
  },
  {
    id: "resume-interview-preparation",
    title: "Resume & Interview Preparation",
    description: "Prepare confidently for career opportunities.",
    icon: GraduationCap,
    side: "right",
  },
];

const allBenefits = [...leftBenefits, ...rightBenefits];

const BenefitPanel = ({
  item,
  animClass,
  isHovered,
  onHoverStart,
  onHoverEnd,
  panelRef,
}) => {
  const IconComponent = item.icon;

  return (
    <div className={animClass}>
      <div
        ref={panelRef}
        onMouseEnter={() => onHoverStart(item.id)}
        onMouseLeave={onHoverEnd}
        className={`group relative cursor-default rounded-[12px] border bg-white px-4 py-3.5 shadow-[0_4px_16px_rgba(8,15,32,0.04)] transition-[transform,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none sm:px-4.5 sm:py-4 ${
          isHovered
            ? "-translate-y-[4px] border-[#EA580C]/45 shadow-[0_12px_26px_-6px_rgba(0,70,84,0.12)] motion-reduce:translate-y-0"
            : "border-[#DCE7E8] hover:-translate-y-[4px] hover:border-[#EA580C]/45 hover:shadow-[0_12px_26px_-6px_rgba(0,70,84,0.12)] motion-reduce:hover:translate-y-0"
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-[background-color,color,transform] duration-300 ease-out motion-reduce:transition-none ${
              isHovered
                ? "scale-105 bg-[#EA580C] text-white motion-reduce:scale-100"
                : "bg-[#FFF4ED] text-[#EA580C] group-hover:scale-105 group-hover:bg-[#EA580C] group-hover:text-white motion-reduce:group-hover:scale-100"
            }`}
          >
            <IconComponent
              className="h-5 w-5"
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0">
            <h3 className="text-[16.5px] font-semibold leading-snug tracking-tight text-[#004654] transition-colors duration-300 sm:text-[17.5px]">
              {item.title}
            </h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[#52616B] sm:text-[14px]">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const AcademyWhyChoose = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const haloRef = useRef(null);
  const svgRef = useRef(null);
  const dotsSvgRef = useRef(null);
  const panelRefs = useRef({});
  const maskPathRefs = useRef({});
  const linePathRefs = useRef({});
  const startDotRefs = useRef({});
  const endDotRefs = useRef({});

  const [hoveredId, setHoveredId] = useState(null);

  const updateConnectors = useCallback(() => {
    const gridEl = gridRef.current;
    const haloEl = haloRef.current;
    const svgEl = svgRef.current;
    const dotsSvgEl = dotsSvgRef.current;
    if (!gridEl || !haloEl || !svgEl) return;

    const gridRect = gridEl.getBoundingClientRect();
    if (!gridRect.width || !gridRect.height) return;

    const haloRect = haloEl.getBoundingClientRect();
    const cx = haloRect.left - gridRect.left + haloRect.width / 2;
    const cy = haloRect.top - gridRect.top + haloRect.height / 2;
    const radius = haloRect.width / 2;

    const vb = `0 0 ${gridRect.width} ${gridRect.height}`;
    svgEl.setAttribute("viewBox", vb);
    if (dotsSvgEl) dotsSvgEl.setAttribute("viewBox", vb);

    const leftColRect = leftColRef.current?.getBoundingClientRect();
    const rightColRect = rightColRef.current?.getBoundingClientRect();

    allBenefits.forEach((item, index) => {
      const panelEl = panelRefs.current[item.id];
      const maskPath = maskPathRefs.current[item.id];
      const linePath = linePathRefs.current[item.id];
      const startDot = startDotRefs.current[item.id];
      const endDot = endDotRefs.current[item.id];

      if (!panelEl || !maskPath || !linePath || !startDot || !endDot) return;

      const isLeft = item.side === "left";
      const colRect = isLeft ? leftColRect : rightColRect;
      if (!colRect) return;

      const isTop = index % 2 === 0;

      // Start on the dashed halo circumference facing each quadrant
      const angleDeg = isLeft ? (isTop ? -152 : 152) : isTop ? -28 : 28;
      const rad = (angleDeg * Math.PI) / 180;
      const sx = cx + Math.cos(rad) * radius;
      const sy = cy + Math.sin(rad) * radius;

      // End right at the settled inner edge midpoint of the benefit panel (immune to GSAP entrance x/y transforms)
      const rowWrapper = panelEl.parentElement;
      const ex = isLeft
        ? colRect.right - gridRect.left
        : colRect.left - gridRect.left;
      const ey =
        colRect.top -
        gridRect.top +
        (rowWrapper ? rowWrapper.offsetTop : 0) +
        panelEl.offsetHeight / 2;

      // Smooth S-curve from center halo outward to panel
      const dx = ex - sx;
      const c1x = sx + dx * 0.45;
      const c1y = sy;
      const c2x = sx + dx * 0.55;
      const c2y = ey;

      const d = `M ${sx.toFixed(1)},${sy.toFixed(1)} C ${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;

      maskPath.setAttribute("d", d);
      linePath.setAttribute("d", d);
      startDot.setAttribute("cx", sx.toFixed(1));
      startDot.setAttribute("cy", sy.toFixed(1));
      endDot.setAttribute("cx", ex.toFixed(1));
      endDot.setAttribute("cy", ey.toFixed(1));
    });
  }, []);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    updateConnectors();

    const gridEl = gridRef.current;
    let resizeObserver = null;
    if (gridEl && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        updateConnectors();
      });
      resizeObserver.observe(gridEl);
    }

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {}, sectionRef);

      try {
        ctx.add(() => {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          });

          tl.fromTo(
            ".why-eyebrow",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6 },
            0
          )
            .fromTo(
              ".why-heading-line",
              { yPercent: 110 },
              { yPercent: 0, duration: 0.85 },
              0.12
            )
            .fromTo(
              ".why-description",
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65 },
              0.28
            )
            .fromTo(
              ".why-illustration-reveal",
              { scale: 0.93, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.85,
                transformOrigin: "center center",
              },
              0.25
            )
            .fromTo(
              ".why-connector-mask-path",
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                duration: 0.75,
                stagger: 0.1,
                ease: "power3.out",
              },
              0.5
            )
            .fromTo(
              ".why-connector-dot",
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.35,
                stagger: 0.06,
              },
              0.62
            )
            .fromTo(
              ".why-benefit-left",
              { x: -26, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.7, stagger: 0.15 },
              0.45
            )
            .fromTo(
              ".why-benefit-right",
              { x: 26, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.7, stagger: 0.15 },
              0.45
            );

          // Slow, subtle rotation on the dashed circular outline only
          gsap.to(".why-halo-ring", {
            rotation: 360,
            duration: 56,
            ease: "none",
            repeat: -1,
            transformOrigin: "center center",
          });
        });
      } catch (error) {
        ctx.revert();
        console.error("AcademyWhyChoose animation initialization failed:", error);
      }

      return () => ctx.revert();
    });

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      media.revert();
    };
  }, [updateConnectors]);

  return (
    <section
      ref={sectionRef}
      id="academy-why-choose"
      aria-label="Why Choose CCWS Academy"
      className="relative w-full overflow-hidden bg-[#F8F7F3]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-9 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Centered Heading Area */}
        <div className="mx-auto mb-6 max-w-2xl text-center sm:mb-7">
          <div className="why-eyebrow mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
              THE CCWS ADVANTAGE
            </span>
          </div>

          <h2 className="text-3xl font-semibold leading-[1.14] tracking-[-0.03em] text-[#111111] sm:text-4xl lg:text-[42px] xl:text-[44px]">
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
              <span className="why-heading-line block">
                Not Just Learning.{" "}
                <span className="text-[#EA580C]">
                  Real Growth<span className="text-[#EA580C]">.</span>
                </span>
              </span>
            </span>
          </h2>

          <p className="why-description mt-2.5 text-[15px] leading-[1.6] text-[#52616B] sm:text-base">
            Experience practical, mentor-led learning designed to build your
            skills and prepare you for the IT industry.
          </p>
        </div>

        {/* Three-Column Connected Learning Experience */}
        <div
          ref={gridRef}
          className="relative grid grid-cols-1 items-center gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-[27fr_46fr_27fr] lg:gap-4 xl:gap-6"
        >
          {/* Curved Dotted SVG Connecting Lines (Desktop Only) */}
          <svg
            ref={svgRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible lg:block"
          >
            <defs>
              {allBenefits.map((item) => (
                <mask
                  key={`mask-${item.id}`}
                  id={`why-connector-mask-${item.id}`}
                  maskUnits="userSpaceOnUse"
                >
                  <path
                    ref={(el) => {
                      maskPathRefs.current[item.id] = el;
                    }}
                    pathLength="1"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="8"
                    strokeDasharray="1"
                    strokeDashoffset="0"
                    className="why-connector-mask-path"
                  />
                </mask>
              ))}
            </defs>

            {allBenefits.map((item) => {
              const isActive = hoveredId === item.id;
              return (
                <g key={`connector-${item.id}`}>
                  <path
                    ref={(el) => {
                      linePathRefs.current[item.id] = el;
                    }}
                    fill="none"
                    stroke={isActive ? "#EA580C" : "#004654"}
                    strokeOpacity={isActive ? 0.95 : 0.28}
                    strokeWidth={isActive ? 2 : 1.5}
                    strokeDasharray="3 6"
                    strokeLinecap="round"
                    mask={`url(#why-connector-mask-${item.id})`}
                    className="transition-[stroke,stroke-opacity,stroke-width] duration-300 ease-out"
                  />
                  <circle
                    ref={(el) => {
                      startDotRefs.current[item.id] = el;
                    }}
                    r={isActive ? 4 : 3}
                    fill="#EA580C"
                    fillOpacity={isActive ? 1 : 0.85}
                    className="why-connector-dot transition-[fill-opacity,r] duration-300 ease-out"
                  />
                </g>
              );
            })}
          </svg>

          {/* Orange Connection Dots at Panel Edges (Above Borders, Desktop Only) */}
          <svg
            ref={dotsSvgRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full overflow-visible lg:block"
          >
            {allBenefits.map((item) => {
              const isActive = hoveredId === item.id;
              return (
                <circle
                  key={`end-dot-${item.id}`}
                  ref={(el) => {
                    endDotRefs.current[item.id] = el;
                  }}
                  r={isActive ? 4.8 : 3.8}
                  fill="#EA580C"
                  fillOpacity={isActive ? 1 : 0.9}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  className="why-connector-dot transition-[fill-opacity,r] duration-300 ease-out"
                />
              );
            })}
          </svg>

          {/* Left Two Benefit Panels */}
          <div
            ref={leftColRef}
            className="relative z-10 order-2 space-y-4 lg:order-1 lg:space-y-5"
          >
            {leftBenefits.map((item) => (
              <BenefitPanel
                key={item.id}
                item={item}
                animClass="why-benefit-left"
                isHovered={hoveredId === item.id}
                onHoverStart={setHoveredId}
                onHoverEnd={() => setHoveredId(null)}
                panelRef={(el) => {
                  panelRefs.current[item.id] = el;
                }}
              />
            ))}
          </div>

          {/* Center Illustration + Gradient Halo + Slow Rotating Dashed Ring */}
          <div className="relative z-10 order-1 flex items-center justify-center sm:col-span-2 lg:col-span-1 lg:order-2">
            <div className="why-illustration-reveal relative flex w-full items-center justify-center py-2">
              {/* Soft Teal & Warm Ivory Circular Halo + Dashed Ring */}
              <div
                ref={haloRef}
                aria-hidden="true"
                className="pointer-events-none absolute flex h-[265px] w-[265px] items-center justify-center rounded-full sm:h-[330px] sm:w-[330px] lg:h-[360px] lg:w-[360px] xl:h-[400px] xl:w-[400px]"
                style={{
                  background:
                    "radial-gradient(circle at 46% 44%, rgba(0, 117, 138, 0.14) 0%, rgba(228, 240, 239, 0.72) 52%, rgba(248, 247, 243, 0.9) 100%)",
                }}
              >
                <svg
                  viewBox="0 0 400 400"
                  fill="none"
                  className="why-halo-ring h-full w-full overflow-visible"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="198"
                    stroke="#004654"
                    strokeOpacity="0.24"
                    strokeWidth="1.25"
                    strokeDasharray="6 7"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Stable Central Illustration (+10-15% larger) */}
              <img
                src={whyChooseImg}
                alt="Software development mentor guiding coding students at CCWS Academy"
                loading="lazy"
                decoding="async"
                className="relative z-10 h-auto w-full max-w-[350px] select-none object-contain pointer-events-none sm:max-w-[440px] lg:max-w-[515px] xl:max-w-[575px]"
              />
            </div>
          </div>

          {/* Right Two Benefit Panels */}
          <div
            ref={rightColRef}
            className="relative z-10 order-3 space-y-4 lg:space-y-5"
          >
            {rightBenefits.map((item) => (
              <BenefitPanel
                key={item.id}
                item={item}
                animClass="why-benefit-right"
                isHovered={hoveredId === item.id}
                onHoverStart={setHoveredId}
                onHoverEnd={() => setHoveredId(null)}
                panelRef={(el) => {
                  panelRefs.current[item.id] = el;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyWhyChoose;
