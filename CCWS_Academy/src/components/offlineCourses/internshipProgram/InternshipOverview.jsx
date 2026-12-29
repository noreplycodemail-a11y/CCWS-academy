
import { useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const overviewItems = [
  {
    id: 1,
    title: "Practical Skill Development",
    description: "Transform knowledge into practical abilities.",
  },
  {
    id: 2,
    title: "Project-Oriented Learning",
    description: "Learn through meaningful project assignments.",
  },
  {
    id: 3,
    title: "Professional Work Environment",
    description: "Develop confidence and professional skills.",
  },
];

// ==================== DOSSIER VISUAL ====================

function ProjectDossier({ active }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const ids = {
    grid: `${uid}-grid`,
    folder: `${uid}-folder`,
    platform: `${uid}-platform`,
    paper: `${uid}-paper`,
    shadow: `${uid}-shadow`,
    documentMask: `${uid}-document-mask`,
  };

  const url = (id) => `url(#${id})`;

  const accent = (id, fallback) =>
    active === id ? "#F47B20" : fallback;

  const workflow = [
    { x: 66, y: 75, label: "PLAN" },
    { x: 17, y: 133, label: "BUILD" },
    { x: 115, y: 133, label: "TEST" },
    { x: 66, y: 191, label: "REVIEW" },
  ];

  return (
    <svg
      viewBox="0 0 620 520"
      className="h-auto w-full"
      role="img"
      aria-label="Illustrative professional internship project folder, project workflow and intern profile card"
    >
      <defs>
        {/* Technical Grid */}

        <pattern
          id={ids.grid}
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M25 0H0V25"
            fill="none"
            stroke="#A58C6C"
            strokeWidth="0.6"
            strokeOpacity="0.18"
          />
        </pattern>

        {/* Folder Material */}

        <linearGradient
          id={ids.folder}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F0DFC2" />
          <stop offset="55%" stopColor="#D6C3A6" />
          <stop offset="100%" stopColor="#BCA384" />
        </linearGradient>

        {/* Platform Material */}

        <linearGradient
          id={ids.platform}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F8ECD8" />
          <stop offset="100%" stopColor="#D6C3A6" />
        </linearGradient>

        {/* Paper Material */}

        <linearGradient
          id={ids.paper}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F5EFE3" />
        </linearGradient>

        {/* Natural Shadow */}

        <filter
          id={ids.shadow}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="9" />
        </filter>

        {/* Document Reveal Mask */}

        <clipPath id={ids.documentMask}>
          <rect
            x="0"
            y="0"
            width="620"
            height="355"
          />
        </clipPath>
      </defs>

      {/* ==================== BACKGROUND ==================== */}

      <g>
        <rect
          x="25"
          y="20"
          width="570"
          height="465"
          fill={url(ids.grid)}
        />

        <circle
          cx="310"
          cy="240"
          r="205"
          fill="none"
          stroke="#A58C6C"
          strokeWidth="0.8"
          strokeOpacity="0.25"
          strokeDasharray="4 7"
        />

        <circle
          cx="310"
          cy="240"
          r="175"
          fill="none"
          stroke="#A58C6C"
          strokeOpacity="0.12"
        />

        <path
          d="M310 15V490 M25 240H595"
          stroke="#A58C6C"
          strokeOpacity="0.12"
          strokeDasharray="5 7"
        />

        {[
          [35, 30],
          [585, 30],
          [35, 475],
          [585, 475],
        ].map(([x, y], index) => (
          <path
            key={index}
            d={`M${x - 5} ${y}H${x + 5} M${x} ${y - 5}V${y + 5}`}
            stroke="#A58C6C"
            strokeOpacity="0.5"
          />
        ))}
      </g>

      {/* ==================== FOUNDATION ==================== */}

      <g data-dossier-foundation>
        <ellipse
          cx="310"
          cy="453"
          rx="225"
          ry="35"
          fill="#8E7758"
          opacity="0.2"
          filter={url(ids.shadow)}
        />

        {/* Platform Top */}

        <polygon
          points="55,375 310,280 565,375 310,470"
          fill={url(ids.platform)}
          stroke="#F8ECD8"
          strokeWidth="1.2"
        />

        {/* Platform Front */}

        <polygon
          points="55,375 310,470 310,492 55,397"
          fill="#A58C6C"
        />

        {/* Platform Side */}

        <polygon
          points="310,470 565,375 565,397 310,492"
          fill="#8E7758"
        />

        <polyline
          points="55,375 310,470 565,375"
          stroke="#FFF4E3"
          strokeWidth="1.5"
          fill="none"
        />

        <polyline
          points="70,390 310,480 550,390"
          stroke="#D6C3A6"
          strokeOpacity="0.6"
          fill="none"
        />

        {/* Platform Technical Lines */}

        <path
          d="M115 352L370 447 M175 330L430 425 M235 307L490 402"
          stroke="#8E7758"
          strokeOpacity="0.15"
          fill="none"
        />

        <path
          d="M115 397L370 302 M175 420L430 325 M235 442L490 347"
          stroke="#8E7758"
          strokeOpacity="0.15"
          fill="none"
        />
      </g>

      {/* ==================== FOLDER BACK COVER ==================== */}

      <g transform="translate(115 105) rotate(-10 155 155)">
        <g data-folder-back>
          <rect
            x="12"
            y="25"
            width="310"
            height="310"
            rx="4"
            fill="#8E7758"
            opacity="0.22"
            filter={url(ids.shadow)}
          />

          <path
            d="M0 0H42V-18H140V0H310V310H0Z"
            fill="#8E7758"
            transform="translate(7 7)"
          />

          <path
            d="M0 0H42V-18H140V0H310V310H0Z"
            fill="#C5AD8B"
            stroke="#A58C6C"
            strokeWidth="1.2"
          />

          <path
            d="M12 12H298V298H12Z"
            stroke="#F8ECD8"
            strokeOpacity="0.5"
            fill="none"
          />
        </g>

        {/* ==================== PAPER LAYERS ==================== */}

        <g data-paper-stack>
          {[0, 1, 2, 3, 4].map((index) => (
            <rect
              key={index}
              x={17 + index * 2}
              y={12 - index * 3}
              width="280"
              height="282"
              rx="1"
              fill={index === 4 ? "#FFFCF6" : "#E4D3B7"}
              stroke="#BCA384"
              strokeWidth="0.7"
            />
          ))}

          <path
            d="M38 20H270 M38 27H250"
            stroke="#A58C6C"
            strokeOpacity="0.4"
          />
        </g>
      </g>

      {/* ==================== PROJECT BLUEPRINT ==================== */}

      <g clipPath={url(ids.documentMask)}>
        <g transform="translate(345 60) rotate(13 95 145)">
          <g data-blueprint>
            {/* Paper Shadow */}

            <rect
              x="8"
              y="10"
              width="196"
              height="290"
              fill="#8E7758"
              opacity="0.2"
              filter={url(ids.shadow)}
            />

            {/* Paper Thickness */}

            <rect
              x="4"
              y="5"
              width="196"
              height="290"
              fill="#D6C3A6"
            />

            {/* Main Paper */}

            <rect
              width="196"
              height="290"
              rx="1"
              fill={url(ids.paper)}
              stroke={accent(2, "#D6C3A6")}
              strokeWidth="1.3"
              className="transition-colors duration-500"
            />

            <text
              x="16"
              y="23"
              fontSize="9"
              fill="#F47B20"
              letterSpacing="1.5"
            >
              PROJECT / 001
            </text>

            <text
              x="16"
              y="44"
              fontSize="13"
              fontWeight="700"
              fill="#141414"
            >
              PROJECT BLUEPRINT
            </text>

            <path
              d="M16 55H180"
              stroke="#D6C3A6"
            />

            {/* Workflow Connectors */}

            {[
              "M98 103V118H49V133",
              "M98 118H147V133",
              "M49 161V176H98V191",
              "M147 161V176H98",
            ].map((path, index) => (
              <path
                key={index}
                data-workflow-path
                d={path}
                fill="none"
                stroke="#F47B20"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            ))}

            {/* Workflow Stages */}

            {workflow.map((step, index) => (
              <g key={step.label} data-workflow-step>
                <rect
                  x={step.x}
                  y={step.y}
                  width="64"
                  height="28"
                  rx="1"
                  fill={
                    index === 3
                      ? "#F47B20"
                      : "#F3F0E8"
                  }
                  stroke={
                    index === 3
                      ? "#F47B20"
                      : "#A58C6C"
                  }
                />

                <text
                  x={step.x + 32}
                  y={step.y + 18}
                  fontSize="9"
                  fontWeight="600"
                  textAnchor="middle"
                  fill={
                    index === 3
                      ? "#FFFFFF"
                      : "#75634B"
                  }
                >
                  {step.label}
                </text>
              </g>
            ))}

            {/* Document Footer */}

            <path
              d="M16 238H180 M16 247H150 M16 256H165"
              stroke="#D6C3A6"
              strokeWidth="1.5"
            />

            <text
              x="16"
              y="276"
              fontSize="7"
              letterSpacing="1"
              fill="#8E7758"
            >
              PROJECT DEVELOPMENT WORKFLOW
            </text>
          </g>
        </g>
      </g>

      {/* ==================== FOLDER FRONT COVER ==================== */}

      <g transform="translate(115 105) rotate(-10 155 155)">
        <g data-folder-front>
          {/* Front Cover Thickness */}

          <path
            d="M0 65H310V310H0Z"
            fill="#8E7758"
            transform="translate(5 5)"
          />

          {/* Front Cover */}

          <path
            d="M0 65H310V310H0Z"
            fill={url(ids.folder)}
            stroke={accent(1, "#A58C6C")}
            strokeWidth="1.5"
            className="transition-colors duration-500"
          />

          {/* Inner Border */}

          <path
            d="M12 77H298V298H12Z"
            fill="none"
            stroke="#8E7758"
            strokeOpacity="0.35"
          />

          {/* Folded Edge */}

          <path
            d="M0 65H310L300 77H10Z"
            fill="#F8ECD8"
            opacity="0.65"
          />

          {/* Folder Typography */}

          <text
            x="26"
            y="105"
            fill="#75634B"
            fontSize="12"
            fontWeight="500"
            letterSpacing="2.5"
          >
            CCWS ACADEMY
          </text>

          <path
            d="M26 119H284"
            stroke="#8E7758"
            strokeOpacity="0.65"
          />

          <text
            x="26"
            y="156"
            fontSize="29"
            fontWeight="700"
            fill="#141414"
          >
            INTERNSHIP
          </text>

          <text
            x="26"
            y="190"
            fontSize="29"
            fontWeight="700"
            fill="#141414"
          >
            PROJECT FILE
          </text>

          <text
            x="27"
            y="212"
            fontSize="9"
            letterSpacing="2"
            fill="#75634B"
          >
            LEARN · BUILD · EXPERIENCE
          </text>

          {/* File Label */}

          <rect
            x="26"
            y="235"
            width="67"
            height="26"
            fill="#F47B20"
          />

          <text
            x="59.5"
            y="252"
            fill="#FFFFFF"
            fontSize="10"
            textAnchor="middle"
            letterSpacing="1"
          >
            FILE 01
          </text>

          {/* Folder Decorative Information */}

          <path
            d="M26 277H135 M26 285H110"
            stroke="#8E7758"
            strokeOpacity="0.6"
          />

          <path
            d="M250 245H280V280H250Z"
            fill="none"
            stroke="#8E7758"
            strokeOpacity="0.4"
          />

          <path
            d="M256 251V274 M262 251V274 M268 251V274 M274 251V274"
            stroke="#8E7758"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
        </g>
      </g>

      {/* ==================== INTERN PROFILE CARD ==================== */}

      <g transform="translate(78 365) rotate(-12 90 50)">
        <g data-profile-card>
          {/* Card Shadow */}

          <rect
            x="5"
            y="7"
            width="185"
            height="106"
            rx="5"
            fill="#8E7758"
            opacity="0.25"
            filter={url(ids.shadow)}
          />

          {/* Card Thickness */}

          <rect
            x="3"
            y="4"
            width="185"
            height="106"
            rx="5"
            fill="#49443D"
          />

          {/* Main Card */}

          <rect
            width="185"
            height="106"
            rx="5"
            fill="#141414"
            stroke={accent(3, "#49443D")}
            strokeWidth="1.5"
            className="transition-colors duration-500"
          />

          <text
            x="14"
            y="20"
            fontSize="10"
            fill="#D6C3A6"
            letterSpacing="1.6"
          >
            INTERN PROFILE
          </text>

          <path
            d="M14 28H171"
            stroke="#D6C3A6"
            strokeOpacity="0.25"
          />

          {/* Profile Silhouette */}

          <circle
            cx="39"
            cy="59"
            r="21"
            fill="#D6C3A6"
          />

          <circle
            cx="39"
            cy="52"
            r="7"
            fill="#8E7758"
          />

          <path
            d="M25 69Q39 50 53 69"
            fill="#8E7758"
          />

          {/* Illustrative Profile Details */}

          <path
            d="M74 45H163 M74 57H150 M74 69H136"
            stroke="#D6C3A6"
            strokeWidth="2"
            strokeOpacity="0.8"
          />

          <rect
            x="14"
            y="91"
            width="43"
            height="2"
            fill="#F47B20"
          />

          <text
            x="171"
            y="94"
            fontSize="7"
            fill="#D6C3A6"
            textAnchor="end"
            letterSpacing="1"
          >
            LEARNER
          </text>
        </g>
      </g>

      {/* ==================== ORANGE LABEL ==================== */}

      <g transform="translate(453 25) rotate(10)">
        <g data-dossier-label>
          <rect
            x="3"
            y="4"
            width="103"
            height="29"
            fill="#B85B1D"
          />

          <rect
            width="103"
            height="29"
            fill="#F47B20"
          />

          <text
            x="51.5"
            y="19"
            fontSize="10"
            fontWeight="600"
            letterSpacing="2"
            fill="#FFFFFF"
            textAnchor="middle"
          >
            PRACTICE
          </text>
        </g>
      </g>

      {/* ==================== TECHNICAL ANNOTATIONS ==================== */}

      <g data-dossier-annotation>
        <path
          d="M112 99H45V165"
          fill="none"
          stroke="#F47B20"
          strokeWidth="1"
          strokeDasharray="4 5"
        />

        <circle
          cx="112"
          cy="99"
          r="3"
          fill="#F47B20"
        />

        <text
          x="45"
          y="87"
          fontSize="9"
          letterSpacing="1"
          fill="#75634B"
        >
          01 / PROJECT FILE
        </text>
      </g>

      <g data-dossier-annotation>
        <path
          d="M530 245H580V315"
          fill="none"
          stroke="#F47B20"
          strokeWidth="1"
          strokeDasharray="4 5"
        />

        <circle
          cx="530"
          cy="245"
          r="3"
          fill="#F47B20"
        />

        <text
          x="580"
          y="330"
          fontSize="9"
          textAnchor="end"
          letterSpacing="1"
          fill="#75634B"
        >
          02 / WORKFLOW
        </text>
      </g>

      <g data-dossier-annotation>
        <path
          d="M265 455H320V490"
          fill="none"
          stroke="#F47B20"
          strokeWidth="1"
          strokeDasharray="4 5"
        />

        <text
          x="330"
          y="505"
          fontSize="9"
          letterSpacing="1"
          fill="#75634B"
        >
          03 / PROFESSIONAL IDENTITY
        </text>
      </g>
    </svg>
  );
}

// ==================== MAIN COMPONENT ====================

export default function InternshipOverview() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  const [active, setActive] = useState(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;

    if (!section || !visual) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        // ==================== HEADER ANIMATION ====================

        gsap.from(select("[data-overview-heading]"), {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });

        // ==================== MAIN CONSTRUCTION ====================

        const tl = gsap.timeline({
          defaults: {
            ease: "power2.out",
          },
          scrollTrigger: {
            trigger: visual,
            start: "top 78%",
            once: true,
          },
        });

        // Phase 01 — Foundation

        tl.from(select("[data-dossier-foundation]"), {
          y: 28,
          opacity: 0,
          duration: 0.65,
        });

        // Phase 02 — Folder Back Cover

        tl.from(select("[data-folder-back]"), {
          y: 25,
          opacity: 0,
          duration: 0.5,
        });

        // Paper Stack

        tl.from(
          select("[data-paper-stack]"),
          {
            y: 30,
            opacity: 0,
            duration: 0.4,
          },
          "-=0.15"
        );

        // Folder Front Cover

        tl.from(select("[data-folder-front]"), {
          y: 20,
          opacity: 0,
          duration: 0.5,
        });

        // Phase 03 — Blueprint Slides Out

        tl.fromTo(
          select("[data-blueprint]"),
          {
            x: -100,
            y: 175,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: "power3.inOut",
          }
        );

        // Phase 04 — Workflow Nodes

        tl.from(select("[data-workflow-step]"), {
          scale: 0.85,
          opacity: 0,
          transformOrigin: "center center",
          duration: 0.3,
          stagger: 0.16,
        });

        // Workflow Line Drawing

        const paths = select("[data-workflow-path]");

        paths.forEach((path) => {
          const length = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        tl.to(
          paths,
          {
            strokeDashoffset: 0,
            duration: 0.5,
            stagger: 0.12,
            ease: "power1.inOut",
          },
          "-=0.15"
        );

        // Phase 05 — Profile Card

        tl.from(select("[data-profile-card]"), {
          x: -25,
          y: 25,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
        });

        // Phase 06 — Orange Label

        tl.from(
          select("[data-dossier-label]"),
          {
            y: -15,
            opacity: 0,
            duration: 0.45,
          },
          "-=0.2"
        );

        // Technical Annotations

        tl.from(
          select("[data-dossier-annotation]"),
          {
            opacity: 0,
            duration: 0.45,
            stagger: 0.12,
          },
          "-=0.15"
        );

        // Visualization Caption

        tl.from(
          select("[data-dossier-caption]"),
          {
            y: 8,
            opacity: 0,
            duration: 0.4,
          },
          "-=0.25"
        );

        // Overview Rows

        gsap.from(select("[data-overview-row]"), {
          x: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: select("[data-overview-list]")[0],
            start: "top 85%",
            once: true,
          },
        });
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="internship-overview"
      className="relative overflow-hidden bg-[#F3F0E8] py-12 text-[#141414] md:py-14 lg:py-16"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* ==================== TECHNICAL HEADER ==================== */}

        <div
          data-overview-heading
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6C3A6] pb-4"
        >
          <span className="text-[9px] font-medium tracking-[0.2em] text-[#B95B20] sm:text-[11px]">
            TURN KNOWLEDGE INTO EXPERIENCE
          </span>

          <span className="text-[10px] tracking-[0.16em] text-[#75634B]">
            03 / PROGRAM OVERVIEW
          </span>
        </div>

        {/* ==================== MAIN LAYOUT ==================== */}

        <div className="grid grid-cols-1 items-center gap-6 pt-8 lg:grid-cols-[1.08fr_1fr] lg:gap-12 lg:pt-6 xl:gap-16">

          {/* ==================== LEFT VISUALIZATION ==================== */}

          <div
            ref={visualRef}
            className="order-2 mx-auto w-full max-w-[610px] lg:order-1"
          >
            <ProjectDossier active={active} />

            <div
              data-dossier-caption
              className="mt-2 flex items-center justify-center gap-3"
            >
              <span className="h-px w-6 bg-[#A58C6C]/60 sm:w-10" />

              <span className="text-center text-[8px] font-medium tracking-[0.2em] text-[#75634B] sm:text-[10px]">
                THE PROFESSIONAL PROJECT DOSSIER
              </span>

              <span className="h-px w-6 bg-[#A58C6C]/60 sm:w-10" />
            </div>
          </div>

          {/* ==================== RIGHT CONTENT ==================== */}

          <div className="contents lg:order-2 lg:block">

            {/* Heading and Description */}

            <div className="order-1">

              <span
                data-overview-heading
                className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.18em] text-[#B95B20] sm:text-[11px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />

                BUILT FOR ASPIRING PROFESSIONALS
              </span>

              <h2
                data-overview-heading
                className="mt-4 text-[clamp(2.3rem,4vw,3.8rem)] font-medium leading-[1.08] tracking-[-0.045em]"
              >
                Learn by Doing.

                <span className="mt-1 block text-[#F47B20]">
                  Grow by Building.
                </span>
              </h2>

              <p
                data-overview-heading
                className="mt-5 max-w-xl text-sm leading-[1.85] text-[#62594D] md:text-base"
              >
                Bridge the gap between academic knowledge and
                practical application through a structured
                internship experience designed to develop your
                technical and professional skills.
              </p>
            </div>

            {/* ==================== EDITORIAL ROWS ==================== */}

            <div
              data-overview-list
              className="order-3 mt-2 lg:mt-7"
            >
              {overviewItems.map((item) => {
                const isActive = active === item.id;

                return (
                  <div
                    key={item.id}
                    data-overview-row
                    tabIndex={0}
                    onMouseEnter={() => setActive(item.id)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(item.id)}
                    onBlur={() => setActive(null)}
                    className="group relative flex cursor-default items-center gap-4 border-t border-[#D6C3A6] py-5 outline-none focus-visible:ring-1 focus-visible:ring-[#F47B20] sm:gap-5"
                  >
                    {/* Animated Accent Line */}

                    <span
                      className={`absolute left-0 top-0 h-px bg-[#F47B20] transition-all duration-500 ${
                        isActive
                          ? "w-full opacity-100"
                          : "w-0 opacity-0"
                      }`}
                    />

                    {/* Row Number */}

                    <span
                      className={`shrink-0 text-3xl font-light tracking-[-0.06em] transition-colors duration-500 sm:text-4xl ${
                        isActive
                          ? "text-[#F47B20]"
                          : "text-[#A58C6C]"
                      }`}
                    >
                      {String(item.id).padStart(2, "0")}
                    </span>

                    {/* Row Content */}

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-base font-medium leading-tight transition-colors duration-500 sm:text-lg ${
                          isActive
                            ? "text-[#B95B20]"
                            : "text-[#141414]"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#75634B] sm:text-sm">
                        {item.description}
                      </p>
                    </div>

                    {/* Arrow */}

                    <ArrowUpRight
                      aria-hidden="true"
                      size={19}
                      strokeWidth={1.4}
                      className={`shrink-0 transition-all duration-500 ${
                        isActive
                          ? "-translate-y-1 translate-x-1 text-[#F47B20]"
                          : "text-[#A58C6C]"
                      }`}
                    />
                  </div>
                );
              })}

              <div className="border-t border-[#D6C3A6]" />
            </div>
          </div>
        </div>

        {/* ==================== TECHNICAL FOOTER ==================== */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6C3A6] pt-4">
          <span className="text-[9px] tracking-[0.16em] text-[#75634B] sm:text-[10px]">
            FIG. 03 / THE PROJECT DOSSIER
          </span>

          <span className="text-[9px] font-medium tracking-[0.16em] text-[#B95B20] sm:text-[10px]">
            LEARN · BUILD · EVOLVE
          </span>
        </div>
      </div>
    </section>
  );
}
