import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { uiuxCurriculumChapters } from "../../../data/uiuxCurriculumData";

gsap.registerPlugin(ScrollTrigger);

function ChapterIllustration({ chapterId }) {
  if (chapterId === "foundations") {
    return (
      <svg
        viewBox="0 0 320 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full max-w-[320px] select-none"
        aria-hidden="true"
      >
        {/* Dashed selection frame */}
        <rect
          x="16"
          y="14"
          width="288"
          height="182"
          rx="6"
          stroke="#D8CEC2"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        {/* Typography alignment guides */}
        <line x1="28" y1="36" x2="170" y2="36" stroke="#E7CEB2" strokeWidth="1" />
        <line x1="28" y1="96" x2="170" y2="96" stroke="#E7CEB2" strokeWidth="1" />

        {/* Large "Aa." typography sample */}
        <text
          x="32"
          y="88"
          fill="#141414"
          fontSize="54"
          fontWeight="800"
          letterSpacing="-0.04em"
        >
          Aa<tspan fill="#F97316">.</tspan>
        </text>
        <text
          x="32"
          y="112"
          fill="#888888"
          fontSize="9"
          fontWeight="600"
          letterSpacing="0.14em"
        >
          PLUS JAKARTA SANS
        </text>

        {/* Color swatches */}
        <g>
          <rect x="32" y="132" width="32" height="32" rx="6" fill="#141414" />
          <rect x="72" y="132" width="32" height="32" rx="6" fill="#F97316" />
          <rect x="112" y="132" width="32" height="32" rx="6" fill="#E7CEB2" />
          <rect
            x="152"
            y="132"
            width="32"
            height="32"
            rx="6"
            fill="#F5F1EC"
            stroke="#D8CEC2"
            strokeWidth="1.2"
          />
          <text x="32" y="177" fill="#888888" fontSize="8">
            #141414
          </text>
          <text x="72" y="177" fill="#F97316" fontSize="8" fontWeight="600">
            #F97316
          </text>
        </g>

        {/* Abstract geometric composition */}
        <g>
          <rect
            x="204"
            y="32"
            width="82"
            height="82"
            rx="8"
            fill="#F5F1EC"
            stroke="#D8CEC2"
            strokeWidth="1.2"
          />
          <circle cx="235" cy="64" r="18" fill="#F97316" />
          <rect x="245" y="68" width="26" height="26" rx="4" fill="#141414" />
          <circle cx="245" cy="68" r="2.5" fill="#FFFCF6" />
        </g>

        {/* Small design annotation */}
        <text
          x="204"
          y="142"
          fill="#666666"
          fontSize="9"
          fontWeight="600"
          letterSpacing="0.08em"
        >
          BALANCE &amp; CONTRAST
        </text>
        <line
          x1="204"
          y1="150"
          x2="286"
          y2="150"
          stroke="#F97316"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  if (chapterId === "wireframing") {
    return (
      <svg
        viewBox="0 0 320 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full max-w-[320px] select-none"
        aria-hidden="true"
      >
        {/* Screen 01 */}
        <rect
          x="18"
          y="34"
          width="74"
          height="132"
          rx="8"
          fill="#FFFCF6"
          stroke="#141414"
          strokeWidth="1.4"
        />
        <rect x="26" y="46" width="58" height="24" rx="3" fill="#F5F1EC" stroke="#D8CEC2" />
        <line x1="26" y1="82" x2="74" y2="82" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
        <line x1="26" y1="90" x2="62" y2="90" stroke="#B5B5B5" strokeWidth="2" strokeLinecap="round" />
        <rect x="26" y="138" width="58" height="16" rx="4" fill="#141414" />

        {/* Screen 02 */}
        <rect
          x="123"
          y="22"
          width="74"
          height="132"
          rx="8"
          fill="#FFFCF6"
          stroke="#141414"
          strokeWidth="1.4"
        />
        <rect x="131" y="34" width="26" height="26" rx="3" fill="#F5F1EC" stroke="#D8CEC2" />
        <rect x="163" y="34" width="26" height="26" rx="3" fill="#F5F1EC" stroke="#D8CEC2" />
        <rect x="131" y="68" width="58" height="32" rx="3" fill="#F5F1EC" stroke="#F97316" strokeDasharray="3 2" />
        <rect x="131" y="126" width="58" height="16" rx="4" fill="#F97316" />

        {/* Screen 03 */}
        <rect
          x="228"
          y="34"
          width="74"
          height="132"
          rx="8"
          fill="#FFFCF6"
          stroke="#141414"
          strokeWidth="1.4"
        />
        <circle cx="265" cy="64" r="14" fill="#F5F1EC" stroke="#D8CEC2" />
        <line x1="240" y1="92" x2="290" y2="92" stroke="#141414" strokeWidth="2" strokeLinecap="round" />
        <line x1="246" y1="102" x2="284" y2="102" stroke="#B5B5B5" strokeWidth="2" strokeLinecap="round" />
        <rect x="236" y="138" width="58" height="16" rx="4" fill="#141414" />

        {/* Dashed orange user-flow arrows */}
        <path
          d="M92 146 H110 V84 H120"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />
        <circle cx="120" cy="84" r="2.8" fill="#F97316" />

        <path
          d="M197 134 H214 V100 H225"
          stroke="#F97316"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />
        <circle cx="225" cy="100" r="2.8" fill="#F97316" />

        {/* Research note */}
        <text
          x="18"
          y="188"
          fill="#666666"
          fontSize="9"
          fontWeight="600"
          letterSpacing="0.1em"
        >
          USER FLOW: DISCOVER → SELECT → CONFIRM
        </text>
      </svg>
    );
  }

  if (chapterId === "visual-design") {
    return (
      <svg
        viewBox="0 0 320 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full max-w-[320px] select-none"
        aria-hidden="true"
      >
        {/* High-fidelity mobile interface */}
        <rect
          x="24"
          y="18"
          width="112"
          height="174"
          rx="14"
          fill="#141414"
        />
        <rect x="30" y="24" width="100" height="162" rx="10" fill="#F5F1EC" />
        <text x="38" y="42" fill="#141414" fontSize="9" fontWeight="800">
          STUDIO<tspan fill="#F97316">.</tspan>
        </text>
        <rect x="38" y="50" width="84" height="54" rx="6" fill="#E7CEB2" />
        <circle cx="64" cy="77" r="14" fill="#F97316" />
        <rect x="82" y="66" width="22" height="22" rx="4" fill="#141414" />
        <rect x="38" y="114" width="66" height="5" rx="2.5" fill="#141414" />
        <rect x="38" y="124" width="48" height="4" rx="2" fill="#888888" />
        <rect x="38" y="142" width="84" height="24" rx="6" fill="#F97316" />
        <rect x="64" y="152" width="32" height="4" rx="2" fill="#FFFFFF" />

        {/* Selection handles around mobile screen */}
        <rect x="21" y="15" width="6" height="6" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.2" />
        <rect x="133" y="15" width="6" height="6" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.2" />
        <rect x="21" y="189" width="6" height="6" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.2" />
        <rect x="133" y="189" width="6" height="6" fill="#FFFFFF" stroke="#F97316" strokeWidth="1.2" />

        {/* Component & Design System Board */}
        <text
          x="162"
          y="34"
          fill="#F97316"
          fontSize="9"
          fontWeight="700"
          letterSpacing="0.14em"
        >
          COMPONENTS
        </text>
        {/* Button variants */}
        <rect x="162" y="44" width="132" height="26" rx="6" fill="#141414" />
        <rect x="186" y="55" width="44" height="4" rx="2" fill="#FFFFFF" />
        <rect x="162" y="78" width="132" height="26" rx="6" fill="#F97316" />
        <rect x="186" y="89" width="44" height="4" rx="2" fill="#FFFFFF" />

        {/* Auto Layout token box */}
        <rect
          x="162"
          y="116"
          width="132"
          height="42"
          rx="6"
          fill="#F5F1EC"
          stroke="#D8CEC2"
          strokeDasharray="3 3"
        />
        <text x="174" y="135" fill="#141414" fontSize="10" fontWeight="700">
          Auto Layout
        </text>
        <text x="174" y="149" fill="#666666" fontSize="9">
          Gap: 16px · Pad: 24px
        </text>

        {/* Mini palette */}
        <circle cx="172" cy="178" r="7" fill="#141414" />
        <circle cx="192" cy="178" r="7" fill="#F97316" />
        <circle cx="212" cy="178" r="7" fill="#E7CEB2" />
        <circle cx="232" cy="178" r="7" fill="#FFFCF6" stroke="#D8CEC2" />
      </svg>
    );
  }

  // prototyping
  return (
    <svg
      viewBox="0 0 320 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full max-w-[320px] select-none"
      aria-hidden="true"
    >
      {/* Screen A */}
      <rect x="22" y="24" width="96" height="156" rx="12" fill="#141414" />
      <rect x="27" y="29" width="86" height="146" rx="8" fill="#F5F1EC" />
      <rect x="35" y="42" width="70" height="44" rx="5" fill="#E7CEB2" />
      <circle cx="70" cy="64" r="12" fill="#F97316" />
      <rect x="35" y="96" width="54" height="4" rx="2" fill="#141414" />
      <rect x="35" y="105" width="40" height="3.5" rx="1.75" fill="#888888" />
      <rect x="35" y="138" width="70" height="20" rx="5" fill="#F97316" />

      {/* Screen B */}
      <rect x="202" y="24" width="96" height="156" rx="12" fill="#141414" />
      <rect x="207" y="29" width="86" height="146" rx="8" fill="#F5F1EC" />
      <circle cx="250" cy="68" r="20" fill="#141414" />
      <path
        d="M242 68 L248 74 L259 62"
        stroke="#F97316"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="222" y="102" width="56" height="5" rx="2.5" fill="#141414" />
      <rect x="228" y="112" width="44" height="4" rx="2" fill="#888888" />
      <rect x="215" y="138" width="70" height="20" rx="5" fill="#141414" />

      {/* Curved orange prototype connection */}
      <path
        d="M105 148 C150 148, 155 68, 200 68"
        stroke="#F97316"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="105" cy="148" r="4" fill="#F97316" stroke="#FFFCF6" strokeWidth="1.5" />
      <circle cx="200" cy="68" r="4" fill="#F97316" stroke="#FFFCF6" strokeWidth="1.5" />

      {/* Designer cursor */}
      <g transform="translate(108, 146)">
        <path
          d="M0 0 L12 5 L6.8 7.5 L4.6 12.8 Z"
          fill="#141414"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      {/* Presentation label */}
      <rect x="114" y="182" width="92" height="20" rx="10" fill="#141414" />
      <text
        x="160"
        y="195"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8"
        fontWeight="700"
        letterSpacing="0.14em"
      >
        INTERACTIVE
      </text>
    </svg>
  );
}

function LeftPageContent({ chapter }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            CHAPTER {chapter.number}
          </span>
          <span className="rounded-full border border-[#D8CEC2] bg-[#F5F1EC] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#666666]">
            {chapter.duration}
          </span>
        </div>

        <h3 className="mt-3 text-[24px] font-bold leading-[1.15] tracking-[-0.025em] text-[#141414] sm:text-[28px] lg:text-[30px]">
          {chapter.title}
        </h3>

        <p className="mt-2 text-[13px] leading-relaxed text-[#666666] sm:text-[13.5px]">
          {chapter.description}
        </p>

        <ul className="mt-4 divide-y divide-[#D8CEC2]/70 border-t border-[#D8CEC2]/70">
          {chapter.topics.map((topic) => (
            <li key={topic} className="flex items-center gap-2.5 py-2">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                aria-hidden="true"
              />
              <span className="text-[12.5px] font-medium text-[#141414] sm:text-[13px]">
                {topic}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-center justify-between pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#888888]">
        <span>SYLLABUS</span>
        <span>{chapter.leftPage}</span>
      </div>
    </div>
  );
}

function RightPageContent({ chapter }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
          THE CREATIVE NOTES
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#888888]">
          {chapter.navLabel}
        </span>
      </div>

      <div className="my-auto flex items-center justify-center py-3">
        <ChapterIllustration chapterId={chapter.id} />
      </div>

      <div className="flex items-center justify-between pt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#888888]">
        <span>{chapter.rightPage}</span>
        <span>CCWS STUDIO</span>
      </div>
    </div>
  );
}

export default function UIUXCurriculum() {
  const sectionRef = useRef(null);
  const flippingPageRef = useRef(null);
  const flipShadowRef = useRef(null);
  const pageTurnTlRef = useRef(null);
  const isAnimatingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [flipState, setFlipState] = useState(null);
  // flipState: { direction: "forward" | "backward", fromIndex, toIndex } | null

  const currentChapter = uiuxCurriculumChapters[activeIndex];

  // Entrance ScrollTrigger animation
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

      const headerItems = select("[data-cur-header]");
      if (headerItems.length) {
        tl.from(headerItems, { y: 12, opacity: 0, duration: 0.5 }, 0);
      }

      const topDivider = select("[data-cur-divider-top]");
      if (topDivider.length) {
        tl.from(
          topDivider,
          { scaleX: 0, transformOrigin: "left center", duration: 0.65 },
          0.08
        );
      }

      const heading = select("[data-cur-heading]");
      if (heading.length) {
        tl.from(heading, { y: 18, opacity: 0, duration: 0.65 }, 0.18);
      }

      const book = select("[data-cur-book]");
      if (book.length) {
        tl.from(
          book,
          {
            scaleX: 0.88,
            y: 16,
            opacity: 0,
            transformOrigin: "center center",
            duration: 1.4,
            ease: "power2.out",
          },
          0.35
        );
      }

      const pages = select("[data-cur-page-content]");
      if (pages.length) {
        tl.from(pages, { opacity: 0, y: 10, duration: 0.6, stagger: 0.15 }, 1.1);
      }

      const nav = select("[data-cur-nav]");
      if (nav.length) {
        tl.from(nav, { y: 12, opacity: 0, duration: 0.5 }, 1.4);
      }

      const footer = select("[data-cur-footer]");
      if (footer.length) {
        tl.from(footer, { y: 10, opacity: 0, duration: 0.5 }, 1.55);
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Clean up any active page-turn timeline on unmount
  useEffect(() => {
    return () => {
      if (pageTurnTlRef.current) {
        pageTurnTlRef.current.kill();
        pageTurnTlRef.current = null;
      }
    };
  }, []);

  // Run 3D page-turn animation when flipState is set
  useLayoutEffect(() => {
    if (!flipState) return;

    const flippingEl = flippingPageRef.current;
    const shadowEl = flipShadowRef.current;

    if (!flippingEl) {
      setActiveIndex(flipState.toIndex);
      setFlipState(null);
      isAnimatingRef.current = false;
      return;
    }

    const isForward = flipState.direction === "forward";

    gsap.set(flippingEl, {
      rotateY: 0,
      transformOrigin: isForward ? "left center" : "right center",
    });

    if (shadowEl) {
      gsap.set(shadowEl, { opacity: 0 });
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveIndex(flipState.toIndex);
        setFlipState(null);
        isAnimatingRef.current = false;
        pageTurnTlRef.current = null;
      },
    });

    tl.to(flippingEl, {
      rotateY: isForward ? -180 : 180,
      duration: 0.95,
      ease: "power2.inOut",
    });

    if (shadowEl) {
      tl.to(
        shadowEl,
        { opacity: 0.28, duration: 0.45, ease: "power1.in" },
        0
      ).to(
        shadowEl,
        { opacity: 0, duration: 0.45, ease: "power1.out" },
        0.48
      );
    }

    pageTurnTlRef.current = tl;
  }, [flipState]);

  const handleSelectChapter = (targetIndex) => {
    if (
      targetIndex === activeIndex ||
      targetIndex < 0 ||
      targetIndex >= uiuxCurriculumChapters.length ||
      isAnimatingRef.current
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (prefersReducedMotion || isMobile) {
      setActiveIndex(targetIndex);
      return;
    }

    isAnimatingRef.current = true;
    setFlipState({
      direction: targetIndex > activeIndex ? "forward" : "backward",
      fromIndex: activeIndex,
      toIndex: targetIndex,
    });
  };

  // Determine which chapters appear on the stationary left & right pages during a flip
  const leftStationaryChapter = flipState
    ? flipState.direction === "forward"
      ? uiuxCurriculumChapters[flipState.fromIndex]
      : uiuxCurriculumChapters[flipState.toIndex]
    : currentChapter;

  const rightStationaryChapter = flipState
    ? flipState.direction === "forward"
      ? uiuxCurriculumChapters[flipState.toIndex]
      : uiuxCurriculumChapters[flipState.fromIndex]
    : currentChapter;

  return (
    <section
      id="uiux-curriculum"
      ref={sectionRef}
      aria-label="Course Curriculum"
      className="bg-[#F5F1EC] py-10 text-[#141414] sm:py-12"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">
        {/* Editorial Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span
            data-cur-header
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F97316]"
          >
            EVERY GREAT DESIGN STARTS SOMEWHERE
          </span>
          <span
            data-cur-header
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#666666]"
          >
            04 / COURSE CURRICULUM
          </span>
        </div>

        <div
          data-cur-divider-top
          className="h-px w-full bg-[#141414]/10"
          aria-hidden="true"
        />

        {/* Centered Main Heading */}
        <div data-cur-heading className="mx-auto max-w-2xl pt-6 pb-6 text-center">
          <h2 className="text-[34px] font-bold leading-[1.12] tracking-[-0.03em] sm:text-[40px] lg:text-[44px]">
            <span className="text-[#141414]">45 Days. </span>
            <span className="text-[#F97316]">Endless Creativity.</span>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#666666] sm:text-[15px]">
            From your first creative idea to a fully interactive digital
            experience, explore every stage of the design journey.
          </p>
        </div>

        {/* Realistic Open Sketchbook */}
        <div data-cur-book className="mx-auto w-full max-w-[1180px]">
          {/* Matte-black outer cover */}
          <div className="relative rounded-2xl bg-[#141414] p-2.5 shadow-[0_20px_50px_-20px_rgba(20,20,20,0.35)] sm:p-3.5">
            {/* Subtle stacked paper layers along the bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-5 bottom-1.5 left-5 h-2 rounded-b-lg border-x border-b border-[#D8CEC2] bg-[#F3EDE3]"
            />

            {/* Desktop & Tablet Two-Page 3D Spread */}
            <div
              className="relative hidden min-h-[350px] grid-cols-2 rounded-xl border border-[#D8CEC2] bg-[#FFFCF6] md:grid"
              style={{ perspective: "1600px" }}
            >
              {/* Center binding & fold shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-10 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#141414]/10 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-10 w-px -translate-x-1/2 bg-[#D8CEC2]"
              />
              {/* Thin orange bookmark ribbon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 left-1/2 z-20 h-7 w-2.5 -translate-x-1/2 rounded-b-sm bg-[#F97316]"
              />

              {/* Stationary Left Page */}
              <div
                data-cur-page-content
                className="relative border-r border-[#D8CEC2]/60 p-7 lg:p-9"
              >
                <LeftPageContent chapter={leftStationaryChapter} />
              </div>

              {/* Stationary Right Page */}
              <div data-cur-page-content className="relative p-7 lg:p-9">
                <RightPageContent chapter={rightStationaryChapter} />
              </div>

              {/* 3D Flipping Page Overlay */}
              {flipState && (
                <div
                  ref={flippingPageRef}
                  className={`pointer-events-none absolute top-0 bottom-0 z-30 w-1/2 ${
                    flipState.direction === "forward" ? "left-1/2" : "left-0"
                  }`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front Surface */}
                  <div
                    className="absolute inset-0 rounded-r-xl border border-[#D8CEC2]/70 bg-[#FFFCF6] p-7 lg:p-9"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    {flipState.direction === "forward" ? (
                      <RightPageContent
                        chapter={uiuxCurriculumChapters[flipState.fromIndex]}
                      />
                    ) : (
                      <LeftPageContent
                        chapter={uiuxCurriculumChapters[flipState.fromIndex]}
                      />
                    )}
                    <div
                      ref={flipShadowRef}
                      className="pointer-events-none absolute inset-0 bg-[#141414]"
                    />
                  </div>

                  {/* Back Surface */}
                  <div
                    className="absolute inset-0 rounded-l-xl border border-[#D8CEC2]/70 bg-[#FFFCF6] p-7 lg:p-9"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    {flipState.direction === "forward" ? (
                      <LeftPageContent
                        chapter={uiuxCurriculumChapters[flipState.toIndex]}
                      />
                    ) : (
                      <RightPageContent
                        chapter={uiuxCurriculumChapters[flipState.toIndex]}
                      />
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Single-Page Creative Journal */}
            <div className="rounded-xl border border-[#D8CEC2] bg-[#FFFCF6] p-5 md:hidden">
              <LeftPageContent chapter={currentChapter} />
              <div className="my-5 h-px w-full bg-[#D8CEC2]" />
              <RightPageContent chapter={currentChapter} />
            </div>
          </div>
        </div>

        {/* Chapter Navigation */}
        <div
          data-cur-nav
          className="mx-auto mt-6 flex max-w-[1180px] flex-col items-center justify-between gap-4 sm:flex-row"
        >
          {/* Prev / Indicator / Next */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleSelectChapter(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous chapter"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#141414]/15 bg-white text-[#141414] transition-colors hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="min-w-[54px] text-center text-[12px] font-bold tracking-[0.16em] text-[#141414]">
              {currentChapter.number} / 0{uiuxCurriculumChapters.length}
            </span>

            <button
              type="button"
              onClick={() => handleSelectChapter(activeIndex + 1)}
              disabled={activeIndex === uiuxCurriculumChapters.length - 1}
              aria-label="Next chapter"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#141414]/15 bg-white text-[#141414] transition-colors hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Four Clickable Chapter Progress Indicators */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            role="tablist"
            aria-label="Course chapters"
          >
            {uiuxCurriculumChapters.map((chapter, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectChapter(index)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                    isActive
                      ? "bg-[#141414] text-white"
                      : "bg-white/70 text-[#666666] hover:bg-white hover:text-[#141414]"
                  }`}
                >
                  <span className={isActive ? "text-[#F97316]" : "text-[#888888]"}>
                    {chapter.number}
                  </span>{" "}
                  — {chapter.navLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div
          data-cur-footer
          className="mt-7 h-px w-full bg-[#141414]/10"
          aria-hidden="true"
        />
        <div
          data-cur-footer
          className="flex flex-wrap items-center justify-between gap-2 pt-4"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#666666] sm:text-[11px]">
            IMAGINE · EXPLORE · DESIGN · REFINE
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F97316] sm:text-[11px]">
            YOUR 45-DAY CREATIVE JOURNEY
          </span>
        </div>
      </div>
    </section>
  );
}
