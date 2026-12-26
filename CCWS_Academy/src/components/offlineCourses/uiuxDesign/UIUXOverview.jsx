import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const leftLabels = [
  { id: "01", title: "Visual Design", desc: "Colors, layouts & balance." },
  { id: "02", title: "Typography", desc: "Clarity & visual hierarchy." },
];

const rightLabels = [
  { id: "03", title: "User Research", desc: "Understand real needs." },
  { id: "04", title: "Usability", desc: "Intuitive interactions." },
];

export default function UIUXOverview() {
  const sectionRef = useRef(null);
  const rawId = useId();
  const safeId = rawId.replace(/:/g, "");
  const clipUiId = `ui-circle-clip-${safeId}`;

  const handleCurriculumScroll = () => {
    const target = document.getElementById("uiux-curriculum");
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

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

      // Stage 01 — Initial Reveal
      const headerItems = select("[data-ov-header]");
      if (headerItems.length) {
        tl.from(headerItems, { y: 12, opacity: 0, duration: 0.5 }, 0);
      }

      const topDivider = select("[data-ov-divider-top]");
      if (topDivider.length) {
        tl.from(
          topDivider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.65 },
          0.08
        );
      }

      const headingLines = select("[data-ov-heading-line]");
      if (headingLines.length) {
        tl.from(
          headingLines,
          { yPercent: 110, duration: 0.75, stagger: 0.1 },
          0.15
        );
      }

      const subDesc = select("[data-ov-desc]");
      if (subDesc.length) {
        tl.from(subDesc, { y: 12, opacity: 0, duration: 0.55 }, 0.35);
      }

      const canvas = select("[data-ov-canvas]");
      if (canvas.length) {
        tl.from(canvas, { opacity: 0, duration: 0.6 }, 0.3);
      }

      // Stage 02 — Connecting the Circles (symmetrical movement into overlap)
      // Final positions: UI cx=390, UX cx=610 (r=152, overlap=84px around center 500)
      const uiCircleShapes = select("[data-ov-ui-circle]");
      const uxCircleShapes = select("[data-ov-ux-circle]");
      const uiGroup = select("[data-ov-ui-group]");
      const uxGroup = select("[data-ov-ux-group]");

      if (uiCircleShapes.length && uiGroup.length) {
        tl.from(
          uiCircleShapes,
          {
            attr: { cx: 320 },
            duration: 1.35,
            ease: "power2.inOut",
          },
          0.45
        );
        tl.from(
          uiGroup,
          {
            x: -70,
            opacity: 0,
            duration: 1.35,
            ease: "power2.inOut",
          },
          0.45
        );
      }

      if (uxCircleShapes.length && uxGroup.length) {
        tl.from(
          uxCircleShapes,
          {
            attr: { cx: 680 },
            duration: 1.35,
            ease: "power2.inOut",
          },
          0.45
        );
        tl.from(
          uxGroup,
          {
            x: 70,
            opacity: 0,
            duration: 1.35,
            ease: "power2.inOut",
          },
          0.45
        );
      }

      // Stage 03 — Creative Intersection & Inner Details
      const intersection = select("[data-ov-intersection]");
      if (intersection.length) {
        tl.from(
          intersection,
          { opacity: 0, duration: 0.7, ease: "power2.out" },
          1.15
        );
      }

      const uiDetails = select("[data-ov-ui-detail]");
      if (uiDetails.length) {
        tl.from(
          uiDetails,
          { y: 8, opacity: 0, duration: 0.5, stagger: 0.08 },
          1.25
        );
      }

      const uxFlowLines = select("[data-ov-ux-flow]");
      if (uxFlowLines.length) {
        tl.from(
          uxFlowLines,
          {
            opacity: 0,
            scale: 0.9,
            transformOrigin: "center center",
            duration: 0.5,
            stagger: 0.08,
          },
          1.25
        );
      }

      // Stage 04 — Digital Experience (Mobile UI, Cursor, Connectors, Labels, Pill)
      const mobileUi = select("[data-ov-mobile]");
      if (mobileUi.length) {
        tl.from(
          mobileUi,
          {
            scale: 0.85,
            opacity: 0,
            transformOrigin: "center center",
            duration: 0.65,
            ease: "power3.out",
          },
          1.65
        );
      }

      const cursor = select("[data-ov-cursor]");
      if (cursor.length) {
        tl.from(
          cursor,
          { x: 12, y: 12, opacity: 0, duration: 0.5 },
          1.9
        );
      }

      const connectors = select("[data-ov-connector]");
      if (connectors.length) {
        tl.from(
          connectors,
          { opacity: 0, duration: 0.5, stagger: 0.08 },
          1.85
        );
      }

      const labels = select("[data-ov-label]");
      if (labels.length) {
        tl.from(
          labels,
          { y: 8, opacity: 0, duration: 0.45, stagger: 0.08 },
          1.95
        );
      }

      const pill = select("[data-ov-pill]");
      if (pill.length) {
        tl.from(pill, { y: 10, opacity: 0, duration: 0.45 }, 2.1);
      }

      // Bottom editorial strip
      const bottomDivider = select("[data-ov-divider-bottom]");
      if (bottomDivider.length) {
        tl.from(
          bottomDivider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.65 },
          2.15
        );
      }

      const footerItems = select("[data-ov-footer]");
      if (footerItems.length) {
        tl.from(footerItems, { y: 10, opacity: 0, duration: 0.5 }, 2.25);
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Course Overview"
      className="bg-white py-8 text-[#141414] sm:py-9 lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span
            data-ov-header
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F97316]"
          >
            WHERE CREATIVITY MEETS FUNCTION
          </span>
          <span
            data-ov-header
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#888888]"
          >
            03 / COURSE OVERVIEW
          </span>
        </div>

        <div
          data-ov-divider-top
          className="h-px w-full bg-[#141414]/10"
          aria-hidden="true"
        />

        {/* Centered Two-Line Heading */}
        <div className="mx-auto max-w-2xl pt-5 pb-4 text-center sm:pt-6 sm:pb-5">
          <h2 className="text-[32px] font-bold leading-[1.12] tracking-[-0.03em] sm:text-[38px] lg:text-[42px]">
            <span className="block overflow-hidden">
              <span data-ov-heading-line className="block text-[#141414]">
                Two Disciplines.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-ov-heading-line className="block text-[#F97316]">
                One Seamless Experience.
              </span>
            </span>
          </h2>
          <p
            data-ov-desc
            className="mt-2 text-[14px] leading-relaxed text-[#666666] sm:text-[15px]"
          >
            Discover the balance between visual creativity and human-centered
            design.
          </p>
        </div>

        {/* Central Creative Design Canvas */}
        <div
          data-ov-canvas
          className="relative overflow-hidden rounded-2xl border border-[#E5DDD3] bg-[#F5F1EC] px-3 py-4 sm:px-6 sm:py-5"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(20,20,20,0.022) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.022) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="mx-auto w-full max-w-[1220px]">
            <svg
              viewBox="0 0 1000 320"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Venn diagram showing UI and UX intersecting to form a digital experience"
            >
              <defs>
                {/* ClipPath synchronized with the animated UI circle */}
                <clipPath id={clipUiId}>
                  <circle data-ov-ui-circle cx="390" cy="160" r="152" />
                </clipPath>
              </defs>

              {/* Left Supporting Labels & Dashed Connectors (Desktop/Tablet) */}
              <g className="hidden md:block">
                {/* 01 / Visual Design */}
                <g data-ov-label>
                  <text
                    x="14"
                    y="102"
                    fill="#F97316"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.14em"
                  >
                    01 /
                  </text>
                  <text
                    x="46"
                    y="102"
                    fill="#141414"
                    fontSize="13.5"
                    fontWeight="600"
                  >
                    Visual Design
                  </text>
                  <text x="14" y="120" fill="#666666" fontSize="11">
                    Colors, layouts &amp; balance.
                  </text>
                </g>
                <g data-ov-connector>
                  <line
                    x1="158"
                    y1="100"
                    x2="242"
                    y2="100"
                    stroke="#C7BEB3"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <circle cx="242" cy="100" r="3.2" fill="#F97316" />
                </g>

                {/* 02 / Typography */}
                <g data-ov-label>
                  <text
                    x="14"
                    y="214"
                    fill="#F97316"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.14em"
                  >
                    02 /
                  </text>
                  <text
                    x="46"
                    y="214"
                    fill="#141414"
                    fontSize="13.5"
                    fontWeight="600"
                  >
                    Typography
                  </text>
                  <text x="14" y="232" fill="#666666" fontSize="11">
                    Clarity &amp; visual hierarchy.
                  </text>
                </g>
                <g data-ov-connector>
                  <line
                    x1="150"
                    y1="212"
                    x2="242"
                    y2="212"
                    stroke="#C7BEB3"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <circle cx="242" cy="212" r="3.2" fill="#F97316" />
                </g>
              </g>

              {/* Right Supporting Labels & Dashed Connectors (Desktop/Tablet) */}
              <g className="hidden md:block">
                {/* 03 / User Research */}
                <g data-ov-label>
                  <text
                    x="842"
                    y="102"
                    fill="#F97316"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.14em"
                  >
                    03 /
                  </text>
                  <text
                    x="874"
                    y="102"
                    fill="#141414"
                    fontSize="13.5"
                    fontWeight="600"
                  >
                    User Research
                  </text>
                  <text x="842" y="120" fill="#666666" fontSize="11">
                    Understand real needs.
                  </text>
                </g>
                <g data-ov-connector>
                  <line
                    x1="758"
                    y1="100"
                    x2="832"
                    y2="100"
                    stroke="#C7BEB3"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <circle cx="758" cy="100" r="3.2" fill="#F97316" />
                </g>

                {/* 04 / Usability */}
                <g data-ov-label>
                  <text
                    x="842"
                    y="214"
                    fill="#F97316"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="0.14em"
                  >
                    04 /
                  </text>
                  <text
                    x="874"
                    y="214"
                    fill="#141414"
                    fontSize="13.5"
                    fontWeight="600"
                  >
                    Usability
                  </text>
                  <text x="842" y="232" fill="#666666" fontSize="11">
                    Intuitive interactions.
                  </text>
                </g>
                <g data-ov-connector>
                  <line
                    x1="758"
                    y1="212"
                    x2="832"
                    y2="212"
                    stroke="#C7BEB3"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <circle cx="758" cy="212" r="3.2" fill="#F97316" />
                </g>
              </g>

              {/* Left Circle — User Interface (White with thin beige border) */}
              <circle
                data-ov-ui-circle
                cx="390"
                cy="160"
                r="152"
                fill="#FFFFFF"
                stroke="#E2D9CE"
                strokeWidth="1.5"
              />

              {/* Right Circle — User Experience (Matte Black) */}
              <circle
                data-ov-ux-circle
                cx="610"
                cy="160"
                r="152"
                fill="#141414"
              />

              {/* Geometrically Accurate Orange Intersection */}
              <g data-ov-intersection clipPath={`url(#${clipUiId})`}>
                <circle
                  data-ov-ux-circle
                  cx="610"
                  cy="160"
                  r="152"
                  fill="#F97316"
                />
              </g>

              {/* UI Circle Inner Content (Non-overlapping left portion) */}
              <g data-ov-ui-group>
                <text
                  x="278"
                  y="108"
                  fill="#141414"
                  fontSize="42"
                  fontWeight="800"
                  letterSpacing="-0.03em"
                >
                  UI
                </text>
                <text
                  x="278"
                  y="130"
                  fill="#F97316"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="0.16em"
                >
                  USER INTERFACE
                </text>
                <text x="278" y="148" fill="#666666" fontSize="11.5">
                  The visual language
                </text>

                {/* Four color palette swatches */}
                <g data-ov-ui-detail>
                  <circle cx="286" cy="180" r="8.5" fill="#141414" />
                  <circle cx="309" cy="180" r="8.5" fill="#F97316" />
                  <circle cx="332" cy="180" r="8.5" fill="#E7CEB2" />
                  <circle
                    cx="355"
                    cy="180"
                    r="8.5"
                    fill="#F5F1EC"
                    stroke="#D8CEC2"
                    strokeWidth="1"
                  />
                </g>

                {/* Large "Aa." typography sample */}
                <text
                  data-ov-ui-detail
                  x="278"
                  y="232"
                  fill="#141414"
                  fontSize="32"
                  fontWeight="700"
                  letterSpacing="-0.03em"
                >
                  Aa<tspan fill="#F97316">.</tspan>
                </text>
              </g>

              {/* UX Circle Inner Content (Non-overlapping right portion) */}
              <g data-ov-ux-group>
                <text
                  x="722"
                  y="108"
                  textAnchor="end"
                  fill="#FFFFFF"
                  fontSize="42"
                  fontWeight="800"
                  letterSpacing="-0.03em"
                >
                  UX
                </text>
                <text
                  x="722"
                  y="130"
                  textAnchor="end"
                  fill="#F97316"
                  fontSize="10"
                  fontWeight="700"
                  letterSpacing="0.16em"
                >
                  USER EXPERIENCE
                </text>
                <text
                  x="722"
                  y="148"
                  textAnchor="end"
                  fill="#A3A3A3"
                  fontSize="11.5"
                >
                  The human journey
                </text>

                {/* Custom User-Flow Illustration */}
                <g data-ov-ux-flow>
                  {/* Connecting lines */}
                  <path
                    d="M626 194 H658 M658 194 V178 H680 M658 194 V210 H680"
                    stroke="#F97316"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {/* Root node */}
                  <rect
                    x="600"
                    y="183"
                    width="26"
                    height="22"
                    rx="3.5"
                    fill="#1F1F1F"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.3"
                  />
                  {/* Branching nodes */}
                  <rect
                    x="680"
                    y="168"
                    width="42"
                    height="20"
                    rx="3.5"
                    fill="#1F1F1F"
                    stroke="#F97316"
                    strokeWidth="1.3"
                  />
                  <rect
                    x="680"
                    y="200"
                    width="42"
                    height="20"
                    rx="3.5"
                    fill="#1F1F1F"
                    stroke="rgba(255,255,255,0.35)"
                    strokeWidth="1.3"
                  />
                  {/* Node dots */}
                  <circle cx="613" cy="194" r="2.3" fill="#F97316" />
                  <circle cx="690" cy="178" r="2" fill="#F97316" />
                  <circle
                    cx="690"
                    cy="210"
                    r="2"
                    fill="rgba(255,255,255,0.5)"
                  />
                </g>
              </g>

              {/* Central Mobile Interface inside the Orange Intersection */}
              <g data-ov-mobile>
                {/* Matte-black mobile frame */}
                <rect
                  x="461"
                  y="76"
                  width="78"
                  height="136"
                  rx="11"
                  fill="#141414"
                />
                {/* Cream-colored screen */}
                <rect
                  x="465.5"
                  y="81"
                  width="69"
                  height="126"
                  rx="8"
                  fill="#F5F1EC"
                />
                {/* Speaker / Notch */}
                <rect
                  x="490"
                  y="85"
                  width="20"
                  height="2.5"
                  rx="1.25"
                  fill="#141414"
                />
                {/* Minimal brand typography */}
                <text
                  x="472"
                  y="100"
                  fill="#141414"
                  fontSize="7.5"
                  fontWeight="800"
                  letterSpacing="0.06em"
                >
                  CCWS<tspan fill="#F97316">.</tspan>
                </text>
                {/* Abstract geometric product illustration */}
                <rect
                  x="472"
                  y="107"
                  width="56"
                  height="38"
                  rx="4.5"
                  fill="#E7CEB2"
                />
                <circle cx="491" cy="126" r="9.5" fill="#F97316" />
                <rect
                  x="503"
                  y="119"
                  width="14"
                  height="14"
                  rx="2.5"
                  fill="#141414"
                />
                {/* Small content lines */}
                <rect
                  x="472"
                  y="152"
                  width="44"
                  height="4"
                  rx="2"
                  fill="#141414"
                />
                <rect
                  x="472"
                  y="160"
                  width="32"
                  height="3.5"
                  rx="1.75"
                  fill="#888888"
                />
                {/* Primary action button */}
                <rect
                  x="472"
                  y="174"
                  width="56"
                  height="18"
                  rx="4.5"
                  fill="#F97316"
                />
                <rect
                  x="488"
                  y="181.5"
                  width="24"
                  height="3"
                  rx="1.5"
                  fill="#FFFFFF"
                />

                {/* Small designer cursor */}
                <g data-ov-cursor transform="translate(518, 180)">
                  <path
                    d="M0 0 L12 5 L6.8 7.5 L4.6 12.8 Z"
                    fill="#141414"
                    stroke="#FFFFFF"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />
                </g>
              </g>

              {/* DIGITAL EXPERIENCE Pill */}
              <g data-ov-pill>
                <rect
                  x="426"
                  y="228"
                  width="148"
                  height="26"
                  rx="13"
                  fill="#141414"
                  stroke="#F97316"
                  strokeWidth="1"
                />
                <text
                  x="500"
                  y="244.5"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="0.16em"
                >
                  DIGITAL EXPERIENCE
                </text>
              </g>
            </svg>
          </div>

          {/* Mobile Supporting Labels (2-column compact grid below SVG) */}
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#141414]/10 pt-4 md:hidden">
            {[...leftLabels, ...rightLabels].map((item) => (
              <div key={item.id} className="flex flex-col gap-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#F97316]">
                    {item.id} /
                  </span>
                  <span className="text-[12px] font-semibold text-[#141414]">
                    {item.title}
                  </span>
                </div>
                <span className="text-[11px] text-[#666666]">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div
          data-ov-divider-bottom
          className="mt-5 h-px w-full bg-[#141414]/10"
          aria-hidden="true"
        />

        <div className="flex flex-col items-start justify-between gap-4 pt-4 pr-12 sm:flex-row sm:items-center sm:pr-0">
          <span
            data-ov-footer
            className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#666666] sm:text-[11px]"
          >
            DESIGNED FOR PEOPLE. BUILT WITH PURPOSE.
          </span>

          <button
            type="button"
            data-ov-footer
            onClick={handleCurriculumScroll}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-[12px] font-semibold tracking-wide text-white transition-colors duration-300 hover:bg-[#F97316]"
          >
            <span>Explore the Curriculum</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
