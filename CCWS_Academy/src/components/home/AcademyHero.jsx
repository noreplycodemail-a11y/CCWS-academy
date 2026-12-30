import { useId, useLayoutEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2 } from "lucide-react";
import gsap from "gsap";
import { Link } from "react-router-dom";
import { useEnquiryModal } from "../../context/EnquiryModalContext";

import studentImg from "../../assets/images/image (11).webp";

const techLogos = [
    {
        id: "html5",
        name: "HTML5",
        logo: (
            <svg viewBox="0 0 128 128" className="h-full w-full" aria-hidden="true">
                <path fill="#E34F26" d="M19 114L9 0h110l-10 114-45 13z" />
                <path fill="#EF652A" d="M64 117l36-10 9-98H64z" />
                <path
                    fill="#EBEBEB"
                    d="M64 51H46l-1-14h19V23H30l3 42h31zm0 37h-1l-15-4-1-11H33l2 23 29 8z"
                />
                <path
                    fill="#FFF"
                    d="M64 51v14h17l-2 19-15 4v14l29-8 4-43zm0-28v14h34l1-14z"
                />
            </svg>
        ),
    },
    {
        id: "css3",
        name: "CSS3",
        logo: (
            <svg viewBox="0 0 128 128" className="h-full w-full" aria-hidden="true">
                <path fill="#1572B6" d="M19 114L9 0h110l-10 114-45 13z" />
                <path fill="#33A9DC" d="M64 117l36-10 9-98H64z" />
                <path
                    fill="#FFF"
                    d="M64 50H46l-1-14h19V23H30l3 41h31zm0 38h-1l-15-4-1-11H33l2 23 29 8z"
                />
                <path
                    fill="#EBEBEB"
                    d="M64 50v14h17l-2 20-15 4v14l29-8 4-44zm0-27v13h34l1-13z"
                />
            </svg>
        ),
    },
    {
        id: "javascript",
        name: "JS",
        logo: (
            <svg viewBox="0 0 128 128" className="h-full w-full" aria-hidden="true">
                <rect width="120" height="120" x="4" y="4" rx="14" fill="#F7DF1E" />
                <path
                    fill="#111827"
                    d="M36 96l9-6c2 3 4 6 8 6 4 0 6-2 6-8V52h11v37c0 12-7 17-17 17-9 0-14-4-17-10zm40-1l9-6c3 4 6 7 12 7 5 0 8-2 8-6 0-4-3-5-9-8l-3-1c-9-4-15-9-15-19 0-9 7-16 18-16 8 0 13 3 17 10l-9 6c-2-4-4-5-8-5-4 0-6 2-6 5 0 4 2 5 8 8l3 1c10 4 16 9 16 19 0 11-9 17-20 17-11 0-18-5-22-13z"
                />
            </svg>
        ),
    },
];

const AcademyHero = () => {
    const heroRef = useRef(null);
    const orbitStageRef = useRef(null);
    const circleGradId = useId();

    useLayoutEffect(() => {
        if (!heroRef.current || !orbitStageRef.current) return;

        const media = gsap.matchMedia();

        media.add("(prefers-reduced-motion: no-preference)", () => {
            const stageEl = orbitStageRef.current;
            if (!heroRef.current || !stageEl) return;

            const ctx = gsap.context(() => { }, heroRef);

            try {
                ctx.add(() => {
                    const tl = gsap.timeline({
                        defaults: {
                            ease: "power3.out",
                        },
                    });

                    tl.fromTo(
                        ".academy-eyebrow",
                        { y: 14, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
                        0
                    )
                        .fromTo(
                            ".academy-heading-line",
                            { yPercent: 110 },
                            {
                                yPercent: 0,
                                duration: 0.9,
                                stagger: 0.18,
                                ease: "power3.out",
                            },
                            0.14
                        )
                        .fromTo(
                            ".academy-heading-dot",
                            { scale: 0.4, opacity: 0 },
                            {
                                scale: 1,
                                opacity: 1,
                                duration: 0.36,
                                ease: "power3.out",
                            },
                            1.3
                        )
                        .fromTo(
                            ".academy-description",
                            { y: 16, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.65,
                                ease: "power3.out",
                            },
                            0.48
                        )
                        .fromTo(
                            ".academy-cta-btn",
                            { y: 16, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.55,
                                stagger: 0.12,
                                ease: "power3.out",
                                clearProps: "transform",
                            },
                            0.72
                        )
                        .from(
                            ".academy-orbit-circle",
                            {
                                scale: 0.84,
                                opacity: 0,
                                duration: 0.85,
                                transformOrigin: "center center",
                            },
                            0.12
                        )
                        .from(
                            ".academy-orbit-rings",
                            {
                                scale: 0.92,
                                opacity: 0,
                                duration: 0.85,
                                transformOrigin: "center center",
                            },
                            0.22
                        )
                        .fromTo(
                            ".academy-orbit-student",
                            {
                                clipPath: "inset(100% 0% 0% 0%)",
                                y: 22,
                                opacity: 0.3,
                            },
                            {
                                clipPath: "inset(0% 0% 0% 0%)",
                                y: 0,
                                opacity: 1,
                                duration: 0.9,
                            },
                            0.26
                        )
                        .from(
                            ".academy-orbit-float-item",
                            {
                                y: 18,
                                scale: 0.94,
                                opacity: 0,
                                duration: 0.55,
                                stagger: 0.11,
                            },
                            0.46
                        )
                        .from(
                            ".academy-mini-code-line",
                            {
                                clipPath: "inset(0 100% 0 0)",
                                duration: 0.48,
                                ease: "none",
                                stagger: 0.18,
                            },
                            0.72
                        );

                    // Slow orbital stroke glide along elliptical tracks
                    gsap.to(".academy-orbit-track-1", {
                        strokeDashoffset: -180,
                        duration: 28,
                        ease: "none",
                        repeat: -1,
                    });

                    gsap.to(".academy-orbit-track-2", {
                        strokeDashoffset: 180,
                        duration: 36,
                        ease: "none",
                        repeat: -1,
                    });

                    // Gentle independent floating motion on each card
                    const floatConfigs = [
                        { y: -5, duration: 3.1, delay: 0.1 },
                        { y: 5, duration: 3.5, delay: 0.45 },
                        { y: -4, duration: 2.9, delay: 0.7 },
                        { y: 4, duration: 3.3, delay: 0.25 },
                    ];
                    const bobEls = gsap.utils.toArray(".academy-orbit-float-bob", stageEl);
                    bobEls.forEach((el, idx) => {
                        const cfg = floatConfigs[idx % floatConfigs.length];
                        gsap.to(el, {
                            y: cfg.y,
                            duration: cfg.duration,
                            delay: cfg.delay,
                            ease: "sine.inOut",
                            repeat: -1,
                            yoyo: true,
                        });
                    });

                    // Cursor blink inside compact developer.js editor
                    gsap.to(".academy-mini-cursor", {
                        autoAlpha: 0,
                        duration: 0.48,
                        ease: "steps(1)",
                        repeat: -1,
                        yoyo: true,
                    });
                });
            } catch (error) {
                ctx.revert();
                console.error("AcademyHero animation initialization failed:", error);
            }

            return () => ctx.revert();
        });

        return () => media.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative flex min-h-[calc(100svh-68px)] lg:min-h-[max(560px,calc(100svh-84px))] w-full items-center overflow-hidden py-10 sm:py-12 lg:py-8"
            style={{
                background:
                    "linear-gradient(125deg, #FFF5EB 0%, #F8EFE5 52%, #F3E4D5 100%)",
            }}
        >
            <div className="relative z-10 mx-auto w-[90%] max-w-[1440px] py-2 lg:py-0">
                <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[56fr_44fr] lg:gap-8 xl:grid-cols-[57fr_43fr]">
                    <div className="relative z-10">
                        <div className="academy-eyebrow mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5">
                            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
                // CCWS ACADEMY
                            </span>
                        </div>

                        <h1 className="font-sans text-[clamp(2.65rem,6.5vw,3.5rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#111111] lg:text-[clamp(3.3rem,5.2vw,4.35rem)] xl:text-[clamp(4.5rem,5.6vw,4.82rem)]">
                            <span className="block overflow-hidden pb-[0.16em] -mb-[0.12em]">
                                <span className="academy-heading-line block lg:whitespace-nowrap">Learn to Code.</span>
                            </span>
                            <span className="block overflow-hidden pb-[0.16em] -mb-[0.12em]">
                                <span className="academy-heading-line block text-[#EA580C] lg:whitespace-nowrap">
                                    Build Real Projects.
                                </span>
                            </span>
                            <span className="block overflow-hidden pb-[0.16em] -mb-[0.12em]">
                                <span className="academy-heading-line block lg:whitespace-nowrap">
                                    Get Job-Ready
                                    <span className="academy-heading-dot inline-block origin-center text-[#EA580C]">
                                        .
                                    </span>
                                </span>
                            </span>
                        </h1>

                        <p className="academy-description mt-5 max-w-[550px] text-[15px] font-medium leading-[1.65] text-[#52616B] sm:mt-6 sm:text-[17px] lg:text-[18px]">
                            Hands-on courses in Web Development, Python and Data Structures,
                            taught by industry mentors.
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4">
                            <button
                                type="button"
                                onClick={useEnquiryModal().openEnquiry}
                                className="academy-cta-btn group inline-flex cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#111111] bg-[#111111] px-7 py-3.5 text-sm leading-5 font-semibold text-white shadow-[0_10px_24px_-10px_rgba(17,17,17,0.32)] transition-[background-color,border-color,color,box-shadow,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:shadow-[0_12px_28px_-8px_rgba(234,88,12,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                            >
                                Book Free Demo Class
                                <ArrowUpRight
                                    size={18}
                                    aria-hidden="true"
                                    className="shrink-0 text-white transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </button>

                            <Link
                                to="/offline-program/full-stack-development"
                                className="academy-cta-btn group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#111111] bg-transparent px-7 py-3.5 text-sm leading-5 font-semibold text-[#111111] transition-[background-color,border-color,color,box-shadow,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#111111] hover:bg-[#111111] hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(17,17,17,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                            >
                                Explore Courses
                                <ArrowRight
                                    size={18}
                                    aria-hidden="true"
                                    className="shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Animated Developer Orbit */}
                    <div
                        ref={orbitStageRef}
                        className="relative mx-auto w-full max-w-[360px] sm:max-w-[500px] lg:max-w-[560px] xl:max-w-[600px]"
                    >
                        <div className="relative flex items-end justify-center pt-8 sm:pt-10 lg:pt-8">
                            {/* Thin Elliptical Orbital Lines & Orange Decorative Dots */}
                            <svg
                                viewBox="0 0 600 470"
                                fill="none"
                                aria-hidden="true"
                                className="academy-orbit-rings pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
                            >
                                <g transform="rotate(-14 300 260)">
                                    <ellipse
                                        cx="300"
                                        cy="260"
                                        rx="258"
                                        ry="138"
                                        stroke="#004654"
                                        strokeOpacity="0.2"
                                        strokeWidth="1.25"
                                        strokeDasharray="6 8"
                                        className="academy-orbit-track-1"
                                    />
                                </g>

                                <g transform="rotate(13 300 265)">
                                    <ellipse
                                        cx="300"
                                        cy="265"
                                        rx="246"
                                        ry="152"
                                        stroke="#004654"
                                        strokeOpacity="0.16"
                                        strokeWidth="1.2"
                                        strokeDasharray="10 10"
                                        className="academy-orbit-track-2"
                                    />
                                </g>

                                <g transform="rotate(-4 300 265)">
                                    <ellipse
                                        cx="300"
                                        cy="265"
                                        rx="222"
                                        ry="184"
                                        stroke="#004654"
                                        strokeOpacity="0.11"
                                        strokeWidth="1"
                                    />
                                </g>

                                {/* Small Orange Decorative Dots (#EA580C) */}
                                <circle cx="92" cy="188" r="4.5" fill="#EA580C" fillOpacity="0.9" />
                                <circle cx="514" cy="154" r="4" fill="#EA580C" fillOpacity="0.85" />
                                <circle cx="526" cy="364" r="5" fill="#EA580C" fillOpacity="0.9" />
                                <circle cx="110" cy="396" r="3.5" fill="#EA580C" fillOpacity="0.8" />
                                <circle cx="240" cy="76" r="3.5" fill="#EA580C" fillOpacity="0.75" />
                            </svg>

                            {/* Circular Background (#004654 to #00758A) + Student Portrait */}
                            <div className="relative z-10 flex w-[276px] items-end justify-center sm:w-[356px] lg:w-[376px] xl:w-[404px]">
                                {/* Gradient Circle Behind Student */}
                                <div
                                    className="academy-orbit-circle pointer-events-none absolute inset-x-0 bottom-0 aspect-square w-full overflow-hidden rounded-full shadow-[0_24px_56px_-14px_rgba(0,70,84,0.28)]"
                                    aria-hidden="true"
                                >
                                    <svg viewBox="0 0 400 400" className="h-full w-full">
                                        <defs>
                                            <linearGradient
                                                id={circleGradId}
                                                x1="15%"
                                                y1="10%"
                                                x2="85%"
                                                y2="90%"
                                            >
                                                <stop offset="0%" stopColor="#004654" />
                                                <stop offset="100%" stopColor="#00758A" />
                                            </linearGradient>
                                        </defs>
                                        <circle cx="200" cy="200" r="200" fill={`url(#${circleGradId})`} />
                                    </svg>
                                </div>

                                {/* Student Cutout: Head Extends Above Circle, Bottom Tucked Along Circle Curve */}
                                <div className="relative z-10 w-full overflow-hidden rounded-b-full">
                                    <div className="academy-orbit-student mx-auto w-[86%] pt-2">
                                        <img
                                            src={studentImg}
                                            alt="Smiling CCWS Academy student holding a laptop"
                                            loading="eager"
                                            fetchPriority="high"
                                            decoding="async"
                                            className="block h-auto w-full select-none object-contain object-bottom pointer-events-none"
                                        />
                                    </div>
                                </div>

                                {/* 1. Top-Left Floating Element: Web Development (anchored to circular visual container) */}
                                <div className="academy-orbit-float-item absolute top-[11%] -left-9 z-20 sm:top-[15%] sm:-left-12 lg:-left-14">
                                    <div className="academy-orbit-float-bob flex items-center gap-2 rounded-xl border border-[#004654]/12 bg-white/95 px-2.5 py-2 shadow-[0_12px_28px_-6px_rgba(8,15,32,0.12)] backdrop-blur-xs sm:gap-2.5 sm:px-3.5 sm:py-2.5">
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#004654]/10 text-[#004654] sm:h-8 sm:w-8">
                                            <Code2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={2} aria-hidden="true" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="whitespace-nowrap text-[11.5px] font-semibold leading-tight text-[#004654] sm:text-[13px]">
                                                Web Development
                                            </p>
                                            <p className="mt-0.5 whitespace-nowrap text-[10px] font-medium leading-tight text-[#52616B] sm:text-[11.5px]">
                                                Learn by building
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 2. Top-Right Floating Element: Compact developer.js Code Editor */}
                            <div className="academy-orbit-float-item absolute top-0 right-0 z-20 sm:top-2 sm:right-0">
                                <div
                                    role="img"
                                    aria-label="Compact code editor snippet showing developer.js"
                                    className="academy-orbit-float-bob w-[166px] overflow-hidden rounded-xl border border-[#004654]/14 bg-white/95 shadow-[0_14px_32px_-8px_rgba(8,15,32,0.14)] backdrop-blur-xs sm:w-[205px]"
                                >
                                    <div className="flex items-center justify-between border-b border-[#004654]/10 px-2.5 py-1.5 sm:px-3 sm:py-2">
                                        <div className="flex items-center gap-1.5" aria-hidden="true">
                                            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                                            <span className="h-2 w-2 rounded-full bg-[#E8B94F]" />
                                            <span className="h-2 w-2 rounded-full bg-[#004654]/45" />
                                        </div>
                                        <span className="text-[10px] font-medium tracking-wide text-[#52616B] sm:text-[11px]">
                                            developer.js
                                        </span>
                                    </div>
                                    <pre
                                        className="px-2.5 py-2 text-[10px] leading-[1.6] text-[#080F20] sm:px-3 sm:py-2.5 sm:text-[11.5px]"
                                        style={{
                                            fontFamily:
                                                "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                        }}
                                    >
                                        <code>
                                            <span className="academy-mini-code-line block whitespace-pre">
                                                <span className="font-semibold text-[#004654]">const</span>
                                                {" future = "}
                                                <span className="text-[#EA580C]">{"{"}</span>
                                            </span>
                                            <span className="academy-mini-code-line block whitespace-pre">
                                                {"  learn: "}
                                                <span className="font-semibold text-[#00758A]">true</span>
                                                <span className="text-[#52616B]">,</span>
                                            </span>
                                            <span className="academy-mini-code-line block whitespace-pre">
                                                {"  build: "}
                                                <span className="font-semibold text-[#00758A]">true</span>
                                            </span>
                                            <span className="academy-mini-code-line block whitespace-pre">
                                                <span className="text-[#EA580C]">{"};"}</span>
                                                <span
                                                    className="academy-mini-cursor ml-1 inline-block h-[1em] w-[1.5px] translate-y-[0.15em] bg-[#EA580C]"
                                                    aria-hidden="true"
                                                />
                                            </span>
                                        </code>
                                    </pre>
                                </div>
                            </div>

                            {/* 3. Middle-Right Floating Element: HTML5, CSS3 & JavaScript Logos */}
                            <div className="academy-orbit-float-item absolute top-[54%] right-0 z-20 sm:top-[56%] sm:right-0">
                                <div className="academy-orbit-float-bob flex items-center gap-2 rounded-xl border border-[#004654]/12 bg-white/95 px-2.5 py-2 shadow-[0_12px_28px_-6px_rgba(8,15,32,0.12)] backdrop-blur-xs sm:gap-2.5 sm:px-3 sm:py-2.5">
                                    {techLogos.map((tech) => (
                                        <div
                                            key={tech.id}
                                            className="flex flex-col items-center gap-1"
                                        >
                                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FAF8F4] p-1 border border-[#004654]/8 sm:h-8 sm:w-8 sm:p-1.5">
                                                {tech.logo}
                                            </span>
                                            <span className="text-[9px] font-semibold tracking-wide text-[#080F20] sm:text-[10px]">
                                                {tech.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 4. Bottom-Left Floating Element: Real Projects */}
                            <div className="academy-orbit-float-item absolute bottom-3 left-0 z-20 sm:bottom-5 sm:left-0">
                                <div className="academy-orbit-float-bob flex items-center gap-2 rounded-xl border border-[#004654]/12 bg-white/95 px-2.5 py-2 shadow-[0_12px_28px_-6px_rgba(8,15,32,0.12)] backdrop-blur-xs sm:gap-2.5 sm:px-3.5 sm:py-2.5">
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EA580C]/12 text-[#EA580C] sm:h-8 sm:w-8">
                                        <CheckCircle2
                                            className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                                            strokeWidth={2.1}
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="whitespace-nowrap text-[11.5px] font-semibold leading-tight text-[#004654] sm:text-[13px]">
                                            Real Projects
                                        </p>
                                        <p className="mt-0.5 whitespace-nowrap text-[10px] font-medium leading-tight text-[#52616B] sm:text-[11.5px]">
                                            Practical experience
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AcademyHero;
