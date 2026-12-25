import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Code2,
  CodeXml,
  Globe,
  Layers,
  Monitor,
  Server,
  Terminal,
} from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";
import frontendImg from "../../../assets/images/frontend-img.webp";

gsap.registerPlugin(ScrollTrigger);

const LEFT_CAREERS = [
  {
    id: "frontend",
    title: "Frontend Developer",
    description: "Build interactive and responsive user interfaces.",
    icon: Monitor,
  },
  {
    id: "backend",
    title: "Backend Developer",
    description: "Develop robust server-side applications and APIs.",
    icon: Server,
  },
  {
    id: "web",
    title: "Web Developer",
    description: "Create and maintain dynamic, real-world websites.",
    icon: Globe,
  },
];

const RIGHT_CAREERS = [
  {
    id: "fullstack",
    title: "Full Stack Developer",
    description: "Build complete applications from front to back.",
    icon: Layers,
  },
  {
    id: "mern",
    title: "MERN Stack Developer",
    description: "Develop modern apps using MongoDB, Express, React and Node.js.",
    icon: CodeXml,
  },
  {
    id: "junior",
    title: "Junior Software Developer",
    description: "Kick-start your career in software development.",
    icon: Terminal,
  },
];

const CourseCareer = () => {
  const sectionRef = useRef(null);
  const mapRef = useRef(null);
  const centerCircleRef = useRef(null);
  const cardRefs = useRef({});

  const [connectors, setConnectors] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const { openEnquiry } = useEnquiryModal();

  const activeId = hoveredId ?? "fullstack";

  // Compute responsive SVG connector paths from the center circle boundary to each card
  useLayoutEffect(() => {
    const computeConnectors = () => {
      if (!mapRef.current || !centerCircleRef.current) return;
      if (window.innerWidth < 1024) {
        setConnectors([]);
        return;
      }

      const mapRect = mapRef.current.getBoundingClientRect();
      const circleRect = centerCircleRef.current.getBoundingClientRect();

      const cx = circleRect.left - mapRect.left + circleRect.width / 2;
      const cy = circleRect.top - mapRect.top + circleRect.height / 2;
      const radius = circleRect.width / 2 + 4;

      const nextConnectors = [];

      const buildSide = (items, side) => {
        items.forEach((item, index) => {
          const el = cardRefs.current[item.id];
          if (!el) return;

          const cardRect = el.getBoundingClientRect();
          const cardY = cardRect.top - mapRect.top + cardRect.height / 2;
          const cardX =
            side === "left"
              ? cardRect.right - mapRect.left + 5
              : cardRect.left - mapRect.left - 5;

          const angleOffsets = [-0.42, 0, 0.42];
          const baseAngle = side === "left" ? Math.PI : 0;
          const angle =
            side === "left"
              ? baseAngle - angleOffsets[index]
              : baseAngle + angleOffsets[index];

          const startX = cx + Math.cos(angle) * radius;
          const startY = cy + Math.sin(angle) * radius;

          const dx = cardX - startX;
          const c1x = startX + dx * 0.45;
          const c2x = startX + dx * 0.55;

          const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${c1x.toFixed(1)} ${startY.toFixed(1)}, ${c2x.toFixed(1)} ${cardY.toFixed(1)}, ${cardX.toFixed(1)} ${cardY.toFixed(1)}`;

          nextConnectors.push({
            id: item.id,
            d,
            endX: cardX,
            endY: cardY,
          });
        });
      };

      buildSide(LEFT_CAREERS, "left");
      buildSide(RIGHT_CAREERS, "right");

      setConnectors(nextConnectors);
    };

    computeConnectors();

    const observer = new ResizeObserver(() => {
      computeConnectors();
    });

    if (mapRef.current) observer.observe(mapRef.current);
    window.addEventListener("resize", computeConnectors);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", computeConnectors);
    };
  }, []);

  // Scoped GSAP ScrollTrigger assembly animation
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
          start: "top 80%",
          once: true,
        },
      });

      tl.fromTo(
        ".cc-heading",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      )
        .fromTo(
          ".cc-center-img",
          { scale: 0.93, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.16
        )
        .fromTo(
          ".cc-ring-draw",
          { strokeDashoffset: 1200, opacity: 0 },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.07,
            ease: "power2.out",
            clearProps: "opacity",
          },
          0.3
        )
        .fromTo(
          ".cc-connector-mask",
          { strokeDashoffset: 400 },
          {
            strokeDashoffset: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "power2.out",
          },
          0.52
        )
        .fromTo(
          ".cc-connector-dot",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.25,
            stagger: 0.04,
            ease: "back.out(2)",
            clearProps: "transform,opacity",
          },
          0.78
        )
        .fromTo(
          ".cc-card",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          0.72
        )
        .fromTo(
          ".cc-bottom",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
          1.12
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderCard = (item) => {
    const Icon = item.icon;
    const isActive = activeId === item.id;

    return (
      <div
        key={item.id}
        ref={(el) => {
          cardRefs.current[item.id] = el;
        }}
        tabIndex={0}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") setHoveredId(item.id);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") setHoveredId(null);
        }}
        onFocus={() => setHoveredId(item.id)}
        onBlur={() => setHoveredId(null)}
        className={`cc-card group relative z-10 flex items-center gap-3.5 rounded-[15px] px-4 py-3.5 min-h-[96px] border outline-none transition-all duration-300 ease-out ${
          isActive
            ? "bg-[#EA580C] border-[#EA580C] text-white -translate-y-[3px] shadow-[0_8px_18px_rgba(234,88,12,0.16)]"
            : "bg-white border-[#E5DFD7] text-[#141414] shadow-[0_2px_8px_rgba(20,20,20,0.03)]"
        }`}
      >
        <div
          className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
            isActive ? "bg-white/15 text-white" : "bg-[#FFF3EB] text-[#EA580C]"
          }`}
        >
          <Icon size={28} strokeWidth={1.75} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3
              className={`text-[18px] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 ${
                isActive ? "text-white" : "text-[#141414]"
              }`}
            >
              {item.title}
            </h3>
            <ArrowUpRight
              size={15}
              className={`shrink-0 transition-opacity duration-300 ${
                isActive ? "opacity-90 text-white" : "opacity-0"
              }`}
            />
          </div>
          <p
            className={`text-[13.5px] leading-snug mt-0.5 transition-colors duration-300 ${
              isActive ? "text-white/90" : "text-[#655F59]"
            }`}
          >
            {item.description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Career Opportunities"
      className="bg-[#F5F1EC] text-[#141414] py-9 lg:py-11 overflow-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Top Eyebrow Row */}
        <div className="cc-heading flex items-center gap-4 mb-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EA580C] whitespace-nowrap">
            YOUR FUTURE STARTS HERE
          </span>
          <div className="flex-1 h-px bg-[#DFD8CF]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#756F68] whitespace-nowrap">
            BEYOND THE CLASSROOM
          </span>
        </div>

        {/* Centered Main Heading & Description */}
        <div className="text-center mx-auto mb-6 lg:mb-7">
          <h2 className="cc-heading text-[clamp(26px,3vw,42px)] font-extrabold leading-[1.15] tracking-[-0.03em] lg:whitespace-nowrap">
            <span className="text-[#141414]">One Skill Set. </span>
            <span className="text-[#EA580C]">Multiple Career Paths.</span>
          </h2>
          <p className="cc-heading text-[14.5px] text-[#655F59] mt-1.5">
            Discover where your development skills can take you.
          </p>
        </div>

        {/* Main Career Map (slightly narrower centered inner container for compact composition) */}
        <div
          ref={mapRef}
          className="relative max-w-[1180px] mx-auto flex flex-col lg:grid lg:grid-cols-[minmax(0,340px)_auto_minmax(0,340px)] items-center justify-center gap-7 lg:gap-8 xl:gap-10"
        >
          {/* Desktop SVG Connecting Lines */}
          {connectors.length > 0 && (
            <svg
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
            >
              <defs>
                {connectors.map((conn) => (
                  <mask
                    key={`mask-${conn.id}`}
                    id={`cc-mask-${conn.id}`}
                    maskUnits="userSpaceOnUse"
                  >
                    <path
                      d={conn.d}
                      fill="none"
                      stroke="white"
                      strokeWidth="4"
                      strokeDasharray="400"
                      className="cc-connector-mask"
                    />
                  </mask>
                ))}
              </defs>

              {connectors.map((conn) => {
                const isActive = activeId === conn.id;
                return (
                  <g key={conn.id}>
                    <path
                      d={conn.d}
                      fill="none"
                      stroke="#EA580C"
                      strokeWidth={isActive ? 2 : 1.4}
                      strokeOpacity={isActive ? 0.95 : 0.65}
                      strokeDasharray="5 5"
                      mask={`url(#cc-mask-${conn.id})`}
                      className="transition-all duration-300"
                    />
                    <circle
                      cx={conn.endX}
                      cy={conn.endY}
                      r={isActive ? 4.2 : 3.2}
                      fill="#EA580C"
                      fillOpacity={isActive ? 1 : 0.85}
                      className="cc-connector-dot transition-all duration-300"
                    />
                  </g>
                );
              })}
            </svg>
          )}

          {/* Center Circular Developer Image */}
          <div className="order-1 lg:order-2 relative z-10 flex items-center justify-center">
            <div
              ref={centerCircleRef}
              className="cc-center-img relative w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] lg:w-[340px] lg:h-[340px] xl:w-[370px] xl:h-[370px] rounded-full p-2.5"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 380 380"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <circle
                  cx="190"
                  cy="190"
                  r="184"
                  fill="none"
                  stroke="#D8CFC4"
                  strokeWidth="1.25"
                  strokeDasharray="1200"
                  className="cc-ring-draw"
                />
                {/* Top-right orange arc */}
                <circle
                  cx="190"
                  cy="190"
                  r="184"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="68 1090"
                  transform="rotate(-55 190 190)"
                  className="cc-ring-draw"
                />
                {/* Bottom-right orange arc */}
                <circle
                  cx="190"
                  cy="190"
                  r="184"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="48 1110"
                  transform="rotate(32 190 190)"
                  className="cc-ring-draw"
                />
                {/* Bottom-left orange arc */}
                <circle
                  cx="190"
                  cy="190"
                  r="184"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="64 1095"
                  transform="rotate(128 190 190)"
                  className="cc-ring-draw"
                />
              </svg>

              <div className="w-full h-full rounded-full overflow-hidden bg-[#EBE4DB]">
                <img
                  src={frontendImg}
                  alt="Full Stack Developer working on laptop"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Left Column Cards */}
          <div className="order-2 lg:order-1 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 lg:gap-4">
            {LEFT_CAREERS.map(renderCard)}
          </div>

          {/* Right Column Cards */}
          <div className="order-3 lg:order-3 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 lg:gap-4">
            {RIGHT_CAREERS.map(renderCard)}
          </div>
        </div>

        {/* Bottom Divider & CTA */}
        <div className="cc-bottom mt-7 lg:mt-8">
          <div className="h-px bg-[#DFD8CF] mb-4" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3.5">
            <div className="flex items-center gap-2.5 text-[#141414]">
              <Code2 size={18} className="text-[#EA580C] shrink-0" />
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#655F59]">
                BUILD YOUR SKILLS. SHAPE YOUR FUTURE.
              </span>
            </div>

            <button
              type="button"
              onClick={openEnquiry}
              className="inline-flex items-center gap-2 rounded-full border border-[#EA580C] px-5 py-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#EA580C] transition-colors duration-200 hover:bg-[#EA580C] hover:text-white"
            >
              <span>BECOME CAREER READY.</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseCareer;
