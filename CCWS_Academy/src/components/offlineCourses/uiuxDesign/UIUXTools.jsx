import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const tools = [
  {
    id: "figma",
    name: "Figma",
    description: "Interface Design",
  },
  {
    id: "figjam",
    name: "FigJam",
    description: "Ideas & Collaboration",
  },
  {
    id: "design-systems",
    name: "Design Systems",
    description: "Reusable Components",
  },
  {
    id: "prototyping",
    name: "Prototyping",
    description: "Interactive Experiences",
  },
];

function ToolIllustration({ id }) {
  if (id === "figma") {
    return (
      <svg
        viewBox="0 0 48 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[54px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
        aria-hidden="true"
      >
        <path
          d="M14 60C19.5228 60 24 55.5228 24 50V40H14C8.47715 40 4 44.4772 4 50C4 55.5228 8.47715 60 14 60Z"
          fill="#0ACF83"
        />
        <path
          d="M4 30C4 24.4772 8.47715 20 14 20H24V40H14C8.47715 40 4 35.5228 4 30Z"
          fill="#A259FF"
        />
        <path
          d="M4 10C4 4.47715 8.47715 0 14 0H24V20H14C8.47715 20 4 15.5228 4 10Z"
          fill="#F24E1E"
        />
        <path
          d="M24 0H34C39.5228 0 44 4.47715 44 10C44 15.5228 39.5228 20 34 20H24V0Z"
          fill="#FF7262"
        />
        <path
          d="M44 30C44 35.5228 39.5228 40 34 40C28.4772 40 24 35.5228 24 30C24 24.4772 28.4772 20 34 20C39.5228 20 44 24.4772 44 30Z"
          fill="#1ABCFE"
        />
      </svg>
    );
  }

  if (id === "figjam") {
    return (
      <svg
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[54px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
        aria-hidden="true"
      >
        <rect x="6" y="6" width="48" height="48" rx="12" fill="#9747FF" />
        <path
          d="M20 22C20 19.7909 21.7909 18 24 18H36C38.2091 18 40 19.7909 40 22V32.5L32.5 40H24C21.7909 40 20 38.2091 20 36V22Z"
          fill="#FFFFFF"
        />
        <path d="M32.5 40V32.5H40L32.5 40Z" fill="#E9D5FF" />
        <circle cx="27" cy="26" r="2.2" fill="#9747FF" />
        <path
          d="M25 32.5H33"
          stroke="#9747FF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "design-systems") {
    return (
      <svg
        viewBox="0 0 72 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[54px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
        aria-hidden="true"
      >
        {/* Bottom layer: warm beige */}
        <path
          d="M36 35 L62 45 L36 55 L10 45 Z"
          fill="#E7CEB2"
          stroke="#C7B299"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Middle layer: matte black */}
        <path
          d="M36 22 L62 32 L36 42 L10 32 Z"
          fill="#141414"
          stroke="#2E2E2E"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Top layer: orange */}
        <path
          d="M36 9 L62 19 L36 29 L10 19 Z"
          fill="#F97316"
          stroke="#FB923C"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // prototyping
  return (
    <svg
      viewBox="0 0 80 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[54px] w-auto transition-transform duration-300 ease-out group-hover:-translate-y-1.5"
      aria-hidden="true"
    >
      {/* Screen 1 */}
      <rect x="6" y="8" width="26" height="44" rx="5" fill="#141414" />
      <rect x="8.5" y="10.5" width="21" height="39" rx="3" fill="#F5F1EC" />
      <rect x="11.5" y="15" width="15" height="10" rx="2" fill="#E7CEB2" />
      <rect x="11.5" y="29" width="15" height="3" rx="1.5" fill="#141414" />
      <rect x="11.5" y="38" width="15" height="7" rx="2" fill="#F97316" />

      {/* Screen 2 */}
      <rect x="48" y="8" width="26" height="44" rx="5" fill="#141414" />
      <rect x="50.5" y="10.5" width="21" height="39" rx="3" fill="#F5F1EC" />
      <circle cx="61" cy="23" r="6" fill="#141414" />
      <path
        d="M58.5 23 L60.2 24.7 L63.8 21.2"
        stroke="#F97316"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="53.5" y="34" width="15" height="3" rx="1.5" fill="#141414" />
      <rect x="53.5" y="40" width="15" height="6" rx="2" fill="#141414" />

      {/* Orange curved interaction connector */}
      <path
        d="M26.5 41.5 C37 41.5, 38 23, 48 23"
        stroke="#F97316"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="41.5" r="2.4" fill="#F97316" stroke="#FFFCF6" strokeWidth="1" />
      <circle cx="48" cy="23" r="2.4" fill="#F97316" stroke="#FFFCF6" strokeWidth="1" />
    </svg>
  );
}

export default function UIUXTools() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || !section.isConnected) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(section);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      // Stage 01 — Toolbox Reveal
      const headerItems = select("[data-tb-header]");
      if (headerItems.length) {
        tl.from(headerItems, { y: 12, opacity: 0, duration: 0.5 }, 0);
      }

      const topDivider = select("[data-tb-divider-top]");
      if (topDivider.length) {
        tl.from(
          topDivider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.6 },
          0.08
        );
      }

      const heading = select("[data-tb-heading]");
      if (heading.length) {
        tl.from(heading, { y: 16, opacity: 0, duration: 0.6 }, 0.16);
      }

      const canvas = select("[data-tb-canvas]");
      if (canvas.length) {
        tl.from(canvas, { opacity: 0, duration: 0.55 }, 0.25);
      }

      const toolbox = select("[data-tb-case]");
      if (toolbox.length) {
        tl.from(toolbox, { y: 20, opacity: 0, duration: 0.65 }, 0.35);
      }

      // Stage 02 — Unlock the Toolbox (locking clasps)
      const clasps = select("[data-tb-clasp]");
      if (clasps.length) {
        tl.to(
          clasps,
          { y: -4, duration: 0.35, ease: "power2.out", stagger: 0.08 },
          0.85
        );
      }

      // Stage 03 — Open the Lid (rotateX from closed to open)
      const lid = select("[data-tb-lid]");
      if (lid.length) {
        tl.from(
          lid,
          {
            rotateX: -96,
            transformOrigin: "top center",
            duration: 1.5,
            ease: "power2.inOut",
          },
          1.05
        );
      }

      const lidBranding = select("[data-tb-lid-brand]");
      if (lidBranding.length) {
        tl.from(lidBranding, { opacity: 0, duration: 0.6 }, 1.75);
      }

      // Stage 04 — Reveal the Tools sequentially
      const toolItems = select("[data-tb-tool]");
      if (toolItems.length) {
        tl.fromTo(
          toolItems,
          {
            y: 20,
            opacity: 0,
            scale: 0.9,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.25,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform,opacity",
          },
          2.15
        );
      }

      // Stage 05 — Final Composition (bottom editorial strip)
      const footer = select("[data-tb-footer]");
      if (footer.length) {
        tl.from(footer, { y: 10, opacity: 0, duration: 0.5 }, 3.1);
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Tools and Technologies"
      className="bg-white py-8 text-[#141414] sm:py-9 lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span
            data-tb-header
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F97316]"
          >
            EQUIPPED FOR CREATIVITY
          </span>
          <span
            data-tb-header
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#888888]"
          >
            05 / DESIGNER&apos;S TOOLKIT
          </span>
        </div>

        <div
          data-tb-divider-top
          className="h-px w-full bg-[#141414]/10"
          aria-hidden="true"
        />

        {/* Centered Main Heading */}
        <div data-tb-heading className="mx-auto max-w-2xl pt-5 pb-5 text-center sm:pt-6">
          <h2 className="text-[34px] font-bold leading-[1.12] tracking-[-0.03em] sm:text-[40px] lg:text-[44px]">
            <span className="text-[#141414]">Open a World of </span>
            <span className="text-[#F97316]">Creativity.</span>
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#666666] sm:text-[15px]">
            Everything you need to transform ideas into meaningful digital
            experiences.
          </p>
        </div>

        {/* Cream Visual Canvas */}
        <div
          data-tb-canvas
          className="rounded-2xl border border-[#E5DDD3] bg-[#F5F1EC] px-4 py-6 sm:px-8 sm:py-8"
        >
          {/* Matte-Black Toolbox with 3D Perspective */}
          <div
            data-tb-case
            className="relative mx-auto w-full max-w-[1140px]"
            style={{ perspective: "1600px" }}
          >
            {/* Upper Lid */}
            <div
              data-tb-lid
              className="relative z-20 rounded-t-2xl border border-[#2A2A2A] bg-[#141414] px-5 pt-4 pb-3.5 shadow-[0_12px_24px_-12px_rgba(20,20,20,0.45)]"
              style={{
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
              }}
            >
              {/* Rear Hinge Points */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-12 left-12 flex justify-between"
              >
                <span className="h-1.5 w-10 rounded-b-sm bg-[#2E2E2E]" />
                <span className="h-1.5 w-10 rounded-b-sm bg-[#2E2E2E]" />
              </div>

              {/* Recessed Interior Panel */}
              <div
                data-tb-lid-brand
                className="flex flex-col items-center justify-center rounded-xl border border-[#F97316]/35 bg-[#191919] py-3 text-center"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-white sm:text-[12px]">
                  CCWS ACADEMY
                </span>
                <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#F97316] sm:text-[10px]">
                  DESIGN ESSENTIALS
                </span>
              </div>

              {/* Front Metallic Locking Clasps & Orange Accent */}
              <div
                aria-hidden="true"
                className="mt-2.5 flex items-center justify-between px-6 sm:px-14"
              >
                <span
                  data-tb-clasp
                  className="h-2 w-8 rounded-sm border border-[#444444] bg-[#2B2B2B]"
                />
                <span className="h-1 w-14 rounded-full bg-[#F97316]" />
                <span
                  data-tb-clasp
                  className="h-2 w-8 rounded-sm border border-[#444444] bg-[#2B2B2B]"
                />
              </div>
            </div>

            {/* Stationary Lower Base & Warm Beige Interior */}
            <div className="relative z-10 rounded-b-2xl border-x border-b border-[#2A2A2A] bg-[#141414] p-3 shadow-[0_24px_45px_-22px_rgba(20,20,20,0.45)] sm:p-4">
              {/* Warm Beige Interior Tray */}
              <div className="rounded-xl bg-[#E7CEB2] p-2.5 sm:p-3.5">
                {/* Four Organized Tool Compartments */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 md:grid-cols-4">
                  {tools.map((tool) => (
                    <div
                      key={tool.id}
                      data-tb-tool
                      tabIndex={0}
                      className="group flex flex-col items-center justify-between rounded-lg border border-[#D8CEC2] bg-[#FFFCF6] px-3 py-5 text-center transition-all duration-300 hover:border-[#F97316]/70 hover:shadow-[0_10px_24px_-14px_rgba(20,20,20,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                    >
                      <div className="mb-3.5 flex h-[56px] items-center justify-center">
                        <ToolIllustration id={tool.id} />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-bold tracking-tight text-[#141414] transition-colors duration-300 group-hover:text-[#F97316] sm:text-[16px]">
                          {tool.name}
                        </h3>
                        <p className="mt-0.5 text-[11.5px] text-[#666666] sm:text-[12px]">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Premium Front Handle */}
              <div
                aria-hidden="true"
                className="mx-auto mt-3 flex w-28 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#1C1C1C] py-1"
              >
                <span className="h-1 w-14 rounded-full bg-[#333333]" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div
          data-tb-footer
          className="mt-6 h-px w-full bg-[#141414]/10"
          aria-hidden="true"
        />
        <div
          data-tb-footer
          className="flex flex-wrap items-center justify-between gap-2 pt-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#666666] sm:text-[11px]">
            THINK · DESIGN · COLLABORATE · CREATE
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316] sm:text-[11px]">
            YOUR CREATIVE ESSENTIALS
          </span>
        </div>
      </div>
    </section>
  );
}
