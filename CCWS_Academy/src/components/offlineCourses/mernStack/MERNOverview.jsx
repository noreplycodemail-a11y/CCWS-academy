import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ========================================
// TECHNOLOGY DATA
// ========================================

const technologies = [
    {
        id: "react",
        name: "React",
        role: "USER INTERFACE",
        y: 70,
        dark: false,
    },
    {
        id: "express",
        name: "Express.js",
        role: "API FRAMEWORK",
        y: 185,
        dark: false,
    },
    {
        id: "node",
        name: "Node.js",
        role: "SERVER RUNTIME",
        y: 300,
        dark: true,
    },
    {
        id: "mongodb",
        name: "MongoDB",
        role: "DATABASE",
        y: 415,
        dark: false,
    },
];

const features = [
    "Interactive Frontend",
    "Powerful Backend & APIs",
    "Seamless Data Management",
];

// ========================================
// TECHNOLOGY LOGOS
// ========================================

const TechnologyLogo = ({ type }) => {
    switch (type) {
        case "react":
            return (
                <g fill="none" stroke="#18B6DB" strokeWidth="2.2">
                    <ellipse rx="25" ry="10" />

                    <ellipse
                        rx="25"
                        ry="10"
                        transform="rotate(60)"
                    />

                    <ellipse
                        rx="25"
                        ry="10"
                        transform="rotate(120)"
                    />

                    <circle
                        r="4.5"
                        fill="#18B6DB"
                        stroke="none"
                    />
                </g>
            );

        case "express":
            return (
                <text
                    y="10"
                    textAnchor="middle"
                    fontSize="34"
                    fontWeight="300"
                    letterSpacing="-3"
                    fill="#222222"
                >
                    ex
                </text>
            );

        case "node":
            return (
                <g>
                    <path
                        d="M0 -25 L22 -12 V12 L0 25 L-22 12 V-12 Z"
                        fill="none"
                        stroke="#83CD29"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                    />

                    <text
                        y="8"
                        textAnchor="middle"
                        fontSize="23"
                        fontWeight="700"
                        fill="#83CD29"
                    >
                        JS
                    </text>
                </g>
            );

        case "mongodb":
            return (
                <g>
                    <path
                        d="M0 -28 C-10 -15 -22 -4 -17 10 C-13 21 -5 26 0 28 C8 23 17 16 18 4 C19 -7 8 -19 0 -28Z"
                        fill="#13AA52"
                    />

                    <path
                        d="M0 -28 V28 C8 23 17 16 18 4 C19 -7 8 -19 0 -28Z"
                        fill="#0B8340"
                    />

                    <path
                        d="M0 -13 V32"
                        stroke="#116149"
                        strokeWidth="2"
                    />
                </g>
            );

        default:
            return null;
    }
};

// ========================================
// SINGLE 3D TECHNOLOGY LAYER
// ========================================

const ArchitectureLayer = ({
    technology,
    surfaceId,
    shadowId,
}) => {
    const { id, name, role, y, dark } = technology;

    return (
        <g data-layer={id}>

            {/* Hover animation wrapper */}

            <g className="group cursor-default">

                <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:transform-none">

                    {/* 3D layer thickness */}

                    <path
                        d={`
              M 65 ${y}
              L 240 ${y - 40}
              L 415 ${y}
              L 415 ${y + 15}
              L 240 ${y + 55}
              L 65 ${y + 15}
              Z
            `}
                        fill={dark ? "#111111" : "#D0C5B9"}
                        stroke={dark ? "#333333" : "#C6BAAE"}
                        strokeWidth="0.8"
                        strokeLinejoin="round"
                        filter={`url(#${shadowId})`}
                    />

                    {/* Left side face */}

                    <path
                        d={`
              M 65 ${y}
              L 240 ${y + 40}
              L 240 ${y + 55}
              L 65 ${y + 15}
              Z
            `}
                        fill={dark ? "#191919" : "#E1D7CD"}
                    />

                    {/* Right side face */}

                    <path
                        d={`
              M 240 ${y + 40}
              L 415 ${y}
              L 415 ${y + 15}
              L 240 ${y + 55}
              Z
            `}
                        fill={dark ? "#101010" : "#C9BDB0"}
                    />

                    {/* Top surface */}

                    <path
                        d={`
              M 65 ${y}
              L 240 ${y - 40}
              L 415 ${y}
              L 240 ${y + 40}
              Z
            `}
                        fill={
                            dark
                                ? "#292929"
                                : `url(#${surfaceId})`
                        }
                        stroke={dark ? "#494949" : "#C9BDB0"}
                        strokeWidth="1"
                        strokeLinejoin="round"
                        className="transition-colors duration-300 group-hover:stroke-orange-500"
                    />

                    {/* Inner outline */}

                    <path
                        d={`
              M 87 ${y}
              L 240 ${y - 34}
              L 393 ${y}
              L 240 ${y + 34}
              Z
            `}
                        fill="none"
                        stroke={dark ? "#444444" : "#E2D9D0"}
                        strokeWidth="0.8"
                    />

                    {/* Decorative circuit details */}

                    <path
                        d={`
              M 105 ${y}
              L 145 ${y - 10}
              H 180
            `}
                        fill="none"
                        stroke={dark ? "#555555" : "#CFC3B7"}
                        strokeWidth="1"
                    />

                    <path
                        d={`
              M 300 ${y + 10}
              H 340
              L 375 ${y}
            `}
                        fill="none"
                        stroke={dark ? "#555555" : "#CFC3B7"}
                        strokeWidth="1"
                    />

                    <circle
                        cx="105"
                        cy={y}
                        r="2.5"
                        fill="#F97316"
                    />

                    <circle
                        cx="375"
                        cy={y}
                        r="2.5"
                        fill="#F97316"
                    />

                    {/* Logo platform shadow */}

                    <ellipse
                        cx="240"
                        cy={y + 4}
                        rx="44"
                        ry="29"
                        fill={dark ? "#111111" : "#D8CEC3"}
                        opacity="0.6"
                    />

                    {/* Logo platform */}

                    <ellipse
                        cx="240"
                        cy={y}
                        rx="44"
                        ry="29"
                        fill={dark ? "#1B1B1B" : "#FFFFFF"}
                        stroke={dark ? "#444444" : "#DED5CC"}
                        strokeWidth="1"
                    />

                    {/* Technology logo */}

                    <g transform={`translate(240 ${y})`}>
                        <TechnologyLogo type={id} />
                    </g>

                </g>

            </g>

            {/* ========================================
          TECHNOLOGY NAME AND CONNECTOR
      ======================================== */}

            <g data-layer-label>

                <path
                    d={`
            M 415 ${y}
            H 440
            L 455 ${y - 15}
            H 478
          `}
                    fill="none"
                    stroke="#F97316"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />

                <circle
                    cx="478"
                    cy={y - 15}
                    r="3"
                    fill="#F97316"
                />

                <circle
                    cx="478"
                    cy={y - 15}
                    r="7"
                    fill="none"
                    stroke="#F97316"
                    strokeOpacity="0.3"
                />

                <text
                    x="492"
                    y={y - 14}
                    fontSize="21"
                    fontWeight="700"
                    fill="#141414"
                    letterSpacing="-0.6"
                >
                    {name}
                </text>

                <text
                    x="492"
                    y={y + 6}
                    fontSize="10"
                    fontWeight="500"
                    letterSpacing="0.8"
                    fill="#8B7D70"
                >
                    {role}
                </text>

            </g>

        </g>
    );
};

// ========================================
// MAIN COMPONENT
// ========================================

const MERNOverview = () => {
    const sectionRef = useRef(null);
    const architectureRef = useRef(null);

    const uniqueId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

    const gridId = `mern-grid-${uniqueId}`;
    const surfaceId = `mern-surface-${uniqueId}`;
    const shadowId = `mern-shadow-${uniqueId}`;
    const fadeId = `mern-fade-${uniqueId}`;

    // ========================================
    // GSAP ANIMATIONS
    // ========================================

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const architecture = architectureRef.current;

        if (!section || !architecture) return;

        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const ctx = gsap.context(() => {

                    // ========================================
                    // LEFT CONTENT REVEAL
                    // ========================================

                    gsap.fromTo(
                        "[data-overview-reveal]",
                        {
                            opacity: 0,
                            y: 25,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.85,
                            stagger: 0.12,
                            ease: "power3.out",

                            scrollTrigger: {
                                trigger: architecture,
                                start: "top 85%",
                                end: "bottom 65%",
                                scrub: 1.5,
                                invalidateOnRefresh: true,
                            },
                        }
                    );

                    // ========================================
                    // ARCHITECTURE ELEMENTS
                    // ========================================

                    const layers = technologies
                        .map((technology) =>
                            architecture.querySelector(
                                `[data-layer="${technology.id}"]`
                            )
                        )
                        .filter(Boolean);

                    const labels = architecture.querySelectorAll(
                        "[data-layer-label]"
                    );

                    const connections = architecture.querySelectorAll(
                        "[data-connection]"
                    );

                    const packets = architecture.querySelectorAll(
                        "[data-packet]"
                    );

                    // ========================================
                    // INITIAL STACKED POSITION
                    // ========================================

                    const bottomY =
                        technologies[technologies.length - 1].y;

                    layers.forEach((layer, index) => {
                        const currentY = technologies[index].y;

                        const stackedY =
                            bottomY -
                            (technologies.length - 1 - index) * 18;

                        gsap.set(layer, {
                            y: stackedY - currentY,
                        });
                    });

                    gsap.set(labels, {
                        opacity: 0,
                        x: -15,
                    });

                    gsap.set(connections, {
                        opacity: 0,
                    });

                    gsap.set(packets, {
                        opacity: 0,
                    });

                    // ========================================
                    // CONTINUOUS DATA FLOW
                    // ========================================

                    const dataTimeline = gsap.timeline({
                        repeat: -1,
                        paused: true,
                        repeatDelay: 0.5,
                    });

                    packets.forEach((packet, index) => {
                        const distance = Number(
                            packet.dataset.distance
                        );

                        const startTime = index * 1.2;

                        dataTimeline.fromTo(
                            packet,
                            {
                                y: 0,
                                opacity: 1,
                            },
                            {
                                y: distance,
                                opacity: 1,
                                duration: 1,
                                ease: "none",
                                immediateRender: false,
                            },
                            startTime
                        );

                        dataTimeline.to(
                            packet,
                            {
                                opacity: 0,
                                duration: 0.2,
                            },
                            startTime + 1
                        );
                    });

                    // Reverse response animation

                    [...packets].reverse().forEach(
                        (packet, index) => {
                            const distance = Number(
                                packet.dataset.distance
                            );

                            const startTime = 4 + index * 1.2;

                            dataTimeline.fromTo(
                                packet,
                                {
                                    y: distance,
                                    opacity: 1,
                                },
                                {
                                    y: 0,
                                    opacity: 1,
                                    duration: 1,
                                    ease: "none",
                                    immediateRender: false,
                                },
                                startTime
                            );

                            dataTimeline.to(
                                packet,
                                {
                                    opacity: 0,
                                    duration: 0.2,
                                },
                                startTime + 1
                            );
                        }
                    );

                    // ========================================
                    // SCROLL-BASED LAYER SEPARATION
                    // ========================================

                    const explodeTimeline = gsap.timeline({
                        scrollTrigger: {
                            trigger: architecture,
                            start: "top 85%",
                            end: "bottom 65%",
                            scrub: 1.5,
                            invalidateOnRefresh: true,
                        },
                    });

                    explodeTimeline.to(layers, {
                        y: 0,
                        duration: 3,
                        stagger: 0.15,
                        ease: "none",
                    });

                    // Technology names reveal

                    explodeTimeline.to(
                        labels,
                        {
                            opacity: 1,
                            x: 0,
                            duration: 0.8,
                            stagger: 0.1,
                            ease: "power2.out",
                        },
                        "-=1"
                    );

                    // Connection lines reveal

                    explodeTimeline.to(
                        connections,
                        {
                            opacity: 1,
                            duration: 0.6,
                            stagger: 0.1,
                        },
                        "-=0.4"
                    );

                    // ========================================
                    // CONTROL DATA FLOW
                    // ========================================

                    const updateDataFlow = () => {
                        const rect =
                            architecture.getBoundingClientRect();

                        const isVisible =
                            rect.bottom > 0 &&
                            rect.top < window.innerHeight;

                        const isExpanded =
                            explodeTimeline.progress() >= 0.99;

                        if (isExpanded && isVisible) {
                            dataTimeline.play();
                        } else {
                            dataTimeline.pause(0);

                            gsap.set(packets, {
                                opacity: 0,
                            });
                        }
                    };

                    explodeTimeline.eventCallback(
                        "onUpdate",
                        updateDataFlow
                    );

                    ScrollTrigger.create({
                        trigger: architecture,
                        start: "top bottom",
                        end: "bottom top",
                        onToggle: updateDataFlow,
                        onRefresh: updateDataFlow,
                    });

                    // ========================================
                    // STATUS DOT ANIMATION
                    // ========================================

                    const statusPulse = gsap.to(
                        "[data-status-dot]",
                        {
                            scale: 1.25,
                            opacity: 0.4,
                            duration: 1.3,
                            repeat: -1,
                            yoyo: true,
                            ease: "sine.inOut",
                            paused: true,
                        }
                    );

                    ScrollTrigger.create({
                        trigger: section,
                        start: "top bottom",
                        end: "bottom top",

                        onToggle: (self) => {
                            if (self.isActive) {
                                statusPulse.play();
                            } else {
                                statusPulse.pause();
                            }
                        },
                    });

                    updateDataFlow();

                }, section);

                return () => ctx.revert();
            }
        );

        return () => mm.revert();
    }, []);

    // ========================================
    // EXPLORE CURRICULUM
    // ========================================

    const handleExploreCurriculum = () => {
        const curriculum = document.getElementById(
            "mern-curriculum"
        );

        if (!curriculum) return;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        curriculum.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
        });
    };

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden bg-[#F5F1EC] py-10 lg:py-12"
        >
            <div className="mx-auto w-[92%] max-w-[1600px]">

                {/* ========================================
            TOP HEADER
        ======================================== */}

                <div className="flex items-center justify-between gap-4 border-b border-[#DCD2C8] pb-4">

                    <div className="flex items-center gap-3">

                        <span className="h-[2px] w-7 shrink-0 bg-orange-500" />

                        <span className="text-[10px] font-semibold tracking-[0.18em] text-orange-600 sm:text-xs">
                            UNDERSTAND THE ECOSYSTEM
                        </span>

                    </div>

                    <span className="hidden text-[10px] font-medium tracking-[0.18em] text-[#96897D] sm:block">
                        03 / BEHIND THE CODE
                    </span>

                </div>

                {/* ========================================
            MAIN CONTENT
        ======================================== */}

                <div className="grid items-center gap-8 py-10 lg:grid-cols-[43%_minmax(0,1fr)] lg:gap-5 lg:py-6">

                    {/* ========================================
              LEFT CONTENT
          ======================================== */}

                    <div className="relative z-10">

                        <span
                            data-overview-reveal
                            className="text-[10px] font-semibold tracking-[0.18em] text-[#A0836C]"
                        >
                            THE ARCHITECTURE OF MODERN WEB
                        </span>

                        {/* Heading */}

                        <h2 className="mt-5 text-[36px] font-bold leading-[1.12] tracking-[-0.045em] text-[#141414] sm:text-5xl xl:text-[clamp(44px,3.7vw,58px)]">

                            <span
                                data-overview-reveal
                                className="block"
                            >
                                Four Technologies.
                            </span>

                            <span
                                data-overview-reveal
                                className="block"
                            >
                                One Powerful
                            </span>

                            <span
                                data-overview-reveal
                                className="block text-orange-500"
                            >
                                Ecosystem.
                            </span>

                        </h2>

                        {/* Description */}

                        <p
                            data-overview-reveal
                            className="mt-5 max-w-[460px] text-sm leading-[1.9] text-[#716A63] sm:text-base"
                        >
                            Go beyond writing code. Understand how
                            every layer of the MERN stack connects
                            to build powerful, scalable web
                            applications.
                        </p>

                        {/* Features */}

                        <div className="mt-6 max-w-[420px]">

                            {features.map((feature, index) => (
                                <div
                                    key={feature}
                                    data-overview-reveal
                                    className="group flex items-center gap-4 border-b border-[#DDD3C9] py-3.5"
                                >

                                    <span className="text-xs font-semibold text-orange-500">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <span className="flex-1 text-sm font-medium text-[#333333] transition-colors duration-300 group-hover:text-orange-600">
                                        {feature}
                                    </span>

                                    <ArrowUpRight
                                        size={15}
                                        strokeWidth={1.6}
                                        className="text-[#A99C90] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500"
                                    />

                                </div>
                            ))}

                        </div>

                        {/* CTA Button */}

                        <button
                            type="button"
                            data-overview-reveal
                            onClick={handleExploreCurriculum}
                            className="group mt-7 inline-flex items-center gap-7 rounded-full bg-[#141414] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-orange-600"
                        >
                            Explore the Curriculum

                            <ArrowUpRight
                                size={18}
                                strokeWidth={1.8}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />

                        </button>

                    </div>

                    {/* ========================================
              RIGHT ARCHITECTURE
          ======================================== */}

                    <div
                        ref={architectureRef}
                        className="relative min-w-0"
                    >

                        <svg
                            viewBox="0 0 680 510"
                            className="mx-auto block h-auto w-full max-w-[760px]"
                            role="img"
                            aria-label="MERN technology architecture: React frontend, Express API framework running on Node.js, and MongoDB database"
                        >

                            {/* ========================================
                  SVG DEFINITIONS
              ======================================== */}

                            <defs>

                                {/* Architectural background grid */}

                                <pattern
                                    id={gridId}
                                    width="24"
                                    height="24"
                                    patternUnits="userSpaceOnUse"
                                >
                                    <path
                                        d="M24 0H0V24"
                                        fill="none"
                                        stroke="#CFC3B7"
                                        strokeWidth="0.6"
                                    />
                                </pattern>

                                {/* Background fade */}

                                <radialGradient id={fadeId}>

                                    <stop
                                        offset="0%"
                                        stopColor="white"
                                    />

                                    <stop
                                        offset="100%"
                                        stopColor="black"
                                    />

                                </radialGradient>

                                <mask id={`${fadeId}-mask`}>

                                    <rect
                                        width="680"
                                        height="510"
                                        fill={`url(#${fadeId})`}
                                    />

                                </mask>

                                {/* 3D surface */}

                                <linearGradient
                                    id={surfaceId}
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="100%"
                                >

                                    <stop
                                        offset="0%"
                                        stopColor="#FFFFFF"
                                    />

                                    <stop
                                        offset="55%"
                                        stopColor="#F7F3EE"
                                    />

                                    <stop
                                        offset="100%"
                                        stopColor="#E8DFD5"
                                    />

                                </linearGradient>

                                {/* Soft shadow */}

                                <filter
                                    id={shadowId}
                                    x="-30%"
                                    y="-40%"
                                    width="160%"
                                    height="220%"
                                >

                                    <feDropShadow
                                        dx="0"
                                        dy="10"
                                        stdDeviation="8"
                                        floodColor="#534333"
                                        floodOpacity="0.13"
                                    />

                                </filter>

                            </defs>

                            {/* Background grid */}

                            <rect
                                width="680"
                                height="510"
                                fill={`url(#${gridId})`}
                                mask={`url(#${fadeId}-mask)`}
                                opacity="0.65"
                            />

                            {/* Bottom architecture shadow */}

                            <ellipse
                                cx="240"
                                cy="480"
                                rx="175"
                                ry="20"
                                fill="#CFC3B7"
                                opacity="0.25"
                            />

                            {/* ========================================
                  VERTICAL CONNECTION LINES
              ======================================== */}

                            {technologies.slice(0, -1).map(
                                (technology, index) => {
                                    const startY = technology.y + 55;

                                    const endY =
                                        technologies[index + 1].y - 40;

                                    return (
                                        <path
                                            key={technology.id}
                                            data-connection
                                            d={`M240 ${startY} V${endY}`}
                                            fill="none"
                                            stroke="#F97316"
                                            strokeWidth="1.5"
                                            strokeDasharray="4 4"
                                        />
                                    );
                                }
                            )}

                            {/* ========================================
                  RENDER TECHNOLOGY LAYERS
              ======================================== */}

                            {[...technologies]
                                .reverse()
                                .map((technology) => (
                                    <ArchitectureLayer
                                        key={technology.id}
                                        technology={technology}
                                        surfaceId={surfaceId}
                                        shadowId={shadowId}
                                    />
                                ))}

                            {/* ========================================
                  MOVING DATA PARTICLES
              ======================================== */}

                            {technologies.slice(0, -1).map(
                                (technology, index) => {
                                    const startY = technology.y + 55;

                                    const endY =
                                        technologies[index + 1].y - 40;

                                    const distance = endY - startY;

                                    return (
                                        <circle
                                            key={`packet-${technology.id}`}
                                            data-packet
                                            data-distance={distance}
                                            cx="240"
                                            cy={startY}
                                            r="3.5"
                                            fill="#F97316"
                                            opacity="0"
                                        />
                                    );
                                }
                            )}

                        </svg>

                        {/* Architecture caption */}

                        <div className="flex items-center justify-center gap-2 pb-2">

                            <span
                                data-status-dot
                                className="h-1.5 w-1.5 rounded-full bg-orange-500"
                            />

                            <span className="text-center text-[8px] font-medium tracking-[0.15em] text-[#948171] sm:text-[10px]">
                                CONNECTED APPLICATION ARCHITECTURE
                            </span>

                        </div>

                        {/* Mobile technology labels */}

                        <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-[#DDD3C9] pt-4 sm:hidden">

                            {technologies.map((technology) => (
                                <div
                                    key={technology.id}
                                    className="flex items-start gap-2"
                                >

                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />

                                    <div>

                                        <p className="text-sm font-semibold text-[#141414]">
                                            {technology.name}
                                        </p>

                                        <p className="mt-1 text-[9px] tracking-wide text-[#948171]">
                                            {technology.role}
                                        </p>

                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>

                </div>

                {/* ========================================
            BOTTOM DECORATIVE STRIP
        ======================================== */}

                <div className="flex items-center justify-between gap-4 border-t border-[#DCD2C8] pt-4">

                    <span className="text-[9px] font-medium tracking-[0.16em] text-[#94877B] sm:text-[10px]">
                        ENGINEERED TO WORK TOGETHER
                    </span>

                    <span className="shrink-0 text-xs font-semibold tracking-[0.2em] text-orange-500">
                        M · E · R · N
                    </span>

                </div>

            </div>
        </section>
    );
};

export default MERNOverview;