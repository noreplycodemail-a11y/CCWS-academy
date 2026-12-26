
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronsLeftRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  {
    id: "01",
    name: "HTML",
    description: "Build the structure",
  },
  {
    id: "02",
    name: "CSS",
    description: "Design the experience",
  },
  {
    id: "03",
    name: "JavaScript",
    description: "Bring it to life",
  },
];

// ================= WIREFRAME WEBSITE =================

function WireframeWebsite() {
  return (
    <svg
      viewBox="0 0 640 380"
      className="block h-auto w-full"
      aria-hidden="true"
    >
      <rect width="640" height="380" fill="#ffffff" />

      {/* Browser Toolbar */}
      <rect width="640" height="38" fill="#E5DED5" />

      {[16, 30, 44].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="19"
          r="4"
          fill="#B5AA9D"
        />
      ))}

      <rect
        x="210"
        y="12"
        width="220"
        height="14"
        rx="3"
        fill="#D2C9BE"
      />

      {/* Navigation */}
      <rect
        data-blueprint-line
        x="20"
        y="53"
        width="600"
        height="32"
        fill="none"
        stroke="#B9ADA0"
        strokeDasharray="5 4"
      />

      <rect
        x="32"
        y="64"
        width="50"
        height="10"
        fill="#D8D0C6"
      />

      {[455, 510, 565].map((x) => (
        <rect
          key={x}
          x={x}
          y="65"
          width="35"
          height="7"
          fill="#D8D0C6"
        />
      ))}

      {/* Hero Wireframe */}
      <rect
        data-blueprint-line
        x="20"
        y="100"
        width="600"
        height="185"
        fill="none"
        stroke="#B9ADA0"
        strokeDasharray="5 4"
      />

      <rect
        x="40"
        y="123"
        width="120"
        height="7"
        fill="#D8D0C6"
      />

      <rect
        x="40"
        y="147"
        width="255"
        height="20"
        fill="#D8D0C6"
      />

      <rect
        x="40"
        y="179"
        width="205"
        height="20"
        fill="#D8D0C6"
      />

      <rect
        x="40"
        y="216"
        width="220"
        height="7"
        fill="#E5DED5"
      />

      <rect
        x="40"
        y="230"
        width="175"
        height="7"
        fill="#E5DED5"
      />

      <rect
        data-blueprint-line
        x="40"
        y="250"
        width="110"
        height="22"
        fill="none"
        stroke="#B9ADA0"
      />

      {/* Image Placeholder */}
      <rect
        data-blueprint-line
        x="390"
        y="116"
        width="205"
        height="153"
        fill="none"
        stroke="#B9ADA0"
        strokeDasharray="5 4"
      />

      <path
        d="M390 116L595 269M595 116L390 269"
        stroke="#CFC4B7"
      />

      {/* Bottom Content Blocks */}
      {[20, 223, 426].map((x) => (
        <g key={x}>
          <rect
            data-blueprint-line
            x={x}
            y="302"
            width="194"
            height="58"
            fill="none"
            stroke="#B9ADA0"
          />

          <rect
            x={x + 12}
            y="314"
            width="25"
            height="6"
            fill="#D8D0C6"
          />

          <rect
            x={x + 12}
            y="332"
            width="100"
            height="9"
            fill="#D8D0C6"
          />
        </g>
      ))}
    </svg>
  );
}

// ================= FINISHED WEBSITE =================

function FinishedWebsite() {
  return (
    <svg
      viewBox="0 0 640 380"
      className="block h-auto w-full"
      aria-hidden="true"
    >
      <rect width="640" height="380" fill="#ffffff" />

      {/* Browser Toolbar */}
      <rect width="640" height="38" fill="#141414" />

      {["#FF605C", "#FFBD44", "#00CA4E"].map(
        (color, index) => (
          <circle
            key={color}
            cx={16 + index * 14}
            cy="19"
            r="4"
            fill={color}
          />
        )
      )}

      <rect
        x="210"
        y="10"
        width="220"
        height="18"
        rx="4"
        fill="#303030"
      />

      <text
        x="320"
        y="22"
        textAnchor="middle"
        fontSize="9"
        fill="#CCCCCC"
        fontFamily="monospace"
      >
        creative-studio / website
      </text>

      {/* Navigation */}
      <text
        x="30"
        y="76"
        fontSize="25"
        fontWeight="700"
        fill="#141414"
      >
        form.
      </text>

      {["Work", "Studio", "Contact"].map(
        (item, index) => (
          <text
            key={item}
            x={455 + index * 55}
            y="72"
            fontSize="11"
            fill="#555555"
          >
            {item}
          </text>
        )
      )}

      {/* Designed Hero */}
      <rect
        x="20"
        y="100"
        width="600"
        height="185"
        rx="5"
        fill="#EDE2D6"
      />

      <text
        x="40"
        y="130"
        fontSize="9"
        fontWeight="600"
        letterSpacing="1.5"
        fill="#C2410C"
      >
        IDEAS INTO EXPERIENCES
      </text>

      <text
        x="40"
        y="167"
        fontSize="33"
        fontWeight="700"
        letterSpacing="-1.5"
        fill="#141414"
      >
        Designed to
      </text>

      <text
        x="40"
        y="202"
        fontSize="33"
        fontWeight="700"
        letterSpacing="-1.5"
        fill="#141414"
      >
        Stand Out.
      </text>

      <text
        x="40"
        y="223"
        fontSize="10"
        fill="#6B6259"
      >
        Creating meaningful digital experiences.
      </text>

      <rect
        x="40"
        y="242"
        width="110"
        height="28"
        rx="14"
        fill="#141414"
      />

      <text
        x="95"
        y="259"
        textAnchor="middle"
        fontSize="10"
        fill="#FFFFFF"
      >
        Explore Work ↗
      </text>

      {/* Orange Geometric Illustration */}
      <circle
        cx="492"
        cy="192"
        r="85"
        fill="none"
        stroke="#F97316"
        strokeOpacity=".25"
      />

      <circle
        cx="492"
        cy="192"
        r="70"
        fill="#F97316"
      />

      {[0, 30, 60, 90, 120, 150].map((angle) => (
        <ellipse
          key={angle}
          cx="492"
          cy="192"
          rx="28"
          ry="70"
          fill="none"
          stroke="#FFD4B3"
          strokeWidth=".9"
          transform={`rotate(${angle} 492 192)`}
        />
      ))}

      <circle
        cx="492"
        cy="107"
        r="4"
        fill="#141414"
      />

      {/* Designed Content Blocks */}
      {["Design", "Develop", "Experience"].map(
        (item, index) => (
          <g key={item}>
            <rect
              x={20 + index * 203}
              y="302"
              width="194"
              height="58"
              rx="5"
              fill={
                index === 1 ? "#141414" : "#F5F1EC"
              }
            />

            <text
              x={32 + index * 203}
              y="319"
              fontSize="9"
              fill="#F97316"
            >
              0{index + 1}
            </text>

            <text
              x={32 + index * 203}
              y="342"
              fontSize="16"
              fontWeight="600"
              fill={
                index === 1 ? "#FFFFFF" : "#141414"
              }
            >
              {item}
            </text>
          </g>
        )
      )}
    </svg>
  );
}

// ================= MAIN COMPONENT =================

export default function WebDevOverview() {
  const sectionRef = useRef(null);
  const revealTweenRef = useRef(null);

  const [position, setPosition] = useState(50);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const progress = { value: 100 };

        setPosition(100);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none none",
            once: true,
          },
        });

        // Section header entrance
        tl.from("[data-overview-header]", {
          opacity: 0,
          y: 15,
          duration: 0.6,
          ease: "power2.out",
        });

        // Blueprint canvas entrance
        tl.from(
          "[data-blueprint-canvas]",
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power3.out",
          },
          0.2
        );

        // Wireframe construction
        tl.from(
          "[data-blueprint-line]",
          {
            opacity: 0,
            duration: 0.4,
            stagger: 0.1,
            ease: "power2.out",
          },
          0.8
        );

        // Right-side heading
        tl.from(
          "[data-overview-heading]",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          },
          0.4
        );

        // Technology rows
        tl.from(
          "[data-overview-content]",
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
          },
          1
        );

        // Wireframe to finished website
        const revealTween = gsap.to(progress, {
          value: 0,
          duration: 2.8,
          ease: "power2.inOut",
          onUpdate: () => {
            setPosition(progress.value);
          },
        });

        revealTweenRef.current = revealTween;

        tl.add(revealTween, 2);

        return () => {
          revealTweenRef.current = null;
        };
      },
      section
    );

    mm.add(
      "(prefers-reduced-motion: reduce)",
      () => {
        setPosition(50);
      }
    );

    return () => mm.revert();
  }, []);

  // Manual slider interaction
  const handleSliderChange = (event) => {
    revealTweenRef.current?.kill();

    setPosition(Number(event.target.value));
  };

  const stopAutoReveal = () => {
    revealTweenRef.current?.kill();
  };

  const scrollToCurriculum = () => {
    document
      .getElementById("web-dev-curriculum")
      ?.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
          ? "auto"
          : "smooth",
        block: "start",
      });
  };

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-10 text-[#141414] lg:py-14"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">

        {/* Section Header */}
        <div
          data-overview-header
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DED5CA] pb-4"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#F97316]" />

            <span className="text-[11px] font-medium uppercase tracking-[0.17em] text-[#EA580C]">
              From Concept to Creation
            </span>
          </div>

          <span className="text-[11px] uppercase tracking-[0.15em] text-neutral-500">
            03 / Course Overview
          </span>
        </div>

        {/* Main Layout */}
        <div className="mt-7 grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">

          {/* LEFT — DIGITAL BLUEPRINT */}
          <div
            data-blueprint-canvas
            className="relative min-w-0 overflow-hidden rounded-xl border border-[#E3D9CE] bg-[#F5F1EC] p-4 sm:p-6"
          >

            {/* Architectural Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(#D9CDBE_1px,transparent_1px),linear-gradient(90deg,#D9CDBE_1px,transparent_1px)] [background-size:22px_22px]"
            />

            <div className="relative">

              {/* Top Labels */}
              <div className="mb-5 flex items-center justify-between gap-3 text-[9px] font-medium uppercase tracking-[0.14em] sm:text-[11px]">
                <span className="text-neutral-500">
                  01 / Wireframe
                </span>

                <span className="text-[#EA580C]">
                  02 / Live Website
                </span>
              </div>

              {/* Measurement Line */}
              <div className="relative mb-3 flex items-center justify-center border-t border-[#CBBEAF]">
                <span className="absolute -top-1 left-0 h-2 w-px bg-[#CBBEAF]" />

                <span className="absolute -top-1 right-0 h-2 w-px bg-[#CBBEAF]" />

                <span className="-mt-2 bg-[#F5F1EC] px-3 text-[9px] tracking-widest text-neutral-500">
                  WEBSITE CANVAS
                </span>
              </div>

              {/* Before / After Preview */}
              <div className="relative isolate overflow-hidden rounded-lg border border-[#CFC2B3] bg-white shadow-sm">

                {/* Before Layer */}
                <WireframeWebsite />

                {/* After Layer */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    clipPath: `inset(0 0 0 ${position}%)`,
                  }}
                >
                  <FinishedWebsite />
                </div>

                {/* Orange Divider */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-[#F97316]"
                  style={{
                    left: `${position}%`,
                  }}
                />

                {/* Slider Handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F97316] text-white shadow-md sm:h-11 sm:w-11"
                  style={{
                    left: `clamp(18px, ${position}%, calc(100% - 18px))`,
                  }}
                >
                  <ChevronsLeftRight size={20} />
                </div>

                {/* Accessible Slider */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={position}
                  onChange={handleSliderChange}
                  onPointerDown={stopAutoReveal}
                  onKeyDown={stopAutoReveal}
                  aria-label="Compare website wireframe and finished design"
                  aria-valuetext={`${Math.round(
                    100 - position
                  )}% finished website visible`}
                  className="peer absolute inset-0 z-30 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
                />

                <div className="pointer-events-none absolute inset-0 z-20 rounded-lg peer-focus-visible:ring-2 peer-focus-visible:ring-inset peer-focus-visible:ring-orange-600" />

              </div>

              {/* Bottom Visual Labels */}
              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="text-[9px] uppercase tracking-widest text-neutral-500">
                  Structure
                </span>

                <span className="flex items-center gap-1.5 text-center text-[9px] uppercase tracking-wider text-neutral-500 sm:text-[10px]">
                  <ChevronsLeftRight
                    size={13}
                    className="text-[#EA580C]"
                  />

                  Drag to Explore
                </span>

                <span className="text-[9px] uppercase tracking-widest text-[#EA580C]">
                  Experience
                </span>
              </div>

            </div>
          </div>

          {/* RIGHT — COURSE CONTENT */}
          <div className="min-w-0">

            <p
              data-overview-heading
              className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#EA580C]"
            >
              The Art of Web Development
            </p>

            <h2 className="text-[clamp(2rem,3.2vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.045em]">

              <span className="block overflow-hidden">
                <span
                  data-overview-heading
                  className="block"
                >
                  Don't Just Browse
                </span>
              </span>

              <span className="block overflow-hidden">
                <span
                  data-overview-heading
                  className="block"
                >
                  the Web.
                </span>
              </span>

              <span className="block overflow-hidden">
                <span
                  data-overview-heading
                  className="block text-[#F97316]"
                >
                  Build It.
                </span>
              </span>

            </h2>

            <p
              data-overview-content
              className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 lg:text-base"
            >
              Turn creative ideas into functional,
              responsive and interactive digital
              experiences. Learn the essential
              technologies behind modern websites
              and build your own from scratch.
            </p>

            {/* Technology Rows */}
            <div className="mt-5 border-b border-[#DED5CA]">

              {technologies.map((technology) => (
                <div
                  key={technology.id}
                  data-overview-content
                  className="group flex flex-wrap items-center justify-between gap-2 border-t border-[#DED5CA] py-3 transition-colors duration-300 hover:bg-[#F5F1EC]"
                >

                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-medium text-[#EA580C]">
                      {technology.id}
                    </span>

                    <h3 className="text-sm font-semibold transition-colors duration-300 group-hover:text-[#EA580C] sm:text-base">
                      {technology.name}
                    </h3>
                  </div>

                  <span className="text-xs text-neutral-500 sm:text-sm">
                    {technology.description}
                  </span>

                </div>
              ))}

            </div>

            {/* Curriculum Button */}
            <button
              type="button"
              data-overview-content
              onClick={scrollToCurriculum}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-[#141414] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#EA580C]"
            >
              Explore the Curriculum

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
