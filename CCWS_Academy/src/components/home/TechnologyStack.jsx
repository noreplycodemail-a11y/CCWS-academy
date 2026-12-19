import { useLayoutEffect, useRef, useState } from "react";
import { CodeXml, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "devicon/devicon.min.css";

import developerImage from "../../assets/images/tech-stackimg.png";

gsap.registerPlugin(ScrollTrigger);

// Left Side Technologies
const leftTechnologies = [
    { name: "HTML5", icon: "html5" },
    { name: "CSS3", icon: "css3" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React.js", icon: "react" },
    { name: "Node.js", icon: "nodejs" },
    { name: "Express.js", icon: "express" },
    { name: "Python", icon: "python" },
    { name: "PHP", icon: "php" },
    { name: "Laravel", icon: "laravel" },
    { name: "Java", icon: "java" },
    { name: ".NET", icon: "dotnetcore" },
];

// Right Side Technologies
const rightTechnologies = [
    { name: "MongoDB", icon: "mongodb" },
    { name: "SQL Server", icon: "microsoftsqlserver" },
    { name: "Flutter", icon: "flutter" },
    { name: "Android", icon: "android" },
    { name: "Dart", icon: "dart" },
    { name: "Figma", icon: "figma" },
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "VS Code", icon: "vscode" },
];

// Animation Configuration
const VISIBLE_CARDS = 6;
const SCROLL_SPEED = 1.8;

// Individual Technology Card
function TechnologyCard({ technology }) {
    return (
        <div
            className="
        group flex h-[58px] w-[180px]
        items-center gap-3 rounded-[18px]
        border border-orange-200/80
        bg-white px-4
        shadow-[0_7px_20px_rgba(180,90,20,0.10)]
        transition-all duration-300
        hover:scale-110
        hover:border-orange-500
        hover:bg-orange-50
        hover:shadow-[0_10px_28px_rgba(249,115,22,0.25)]
        lg:h-[64px] lg:w-[200px]
        xl:w-[210px]
      "
        >
            <i
                className={`
          devicon-${technology.icon}-plain
          colored shrink-0 text-[32px]
          transition-transform duration-300
          group-hover:scale-110
          lg:text-[36px]
        `}
                aria-hidden="true"
            />

            <span
                className="
          whitespace-nowrap text-[13px]
          font-extrabold text-[#111111]
          lg:text-[15px]
        "
            >
                {technology.name}
            </span>
        </div>
    );
}

// Curved Animated Technology Column
function TechnologyColumn({
    technologies,
    side,
    paused,
}) {
    const columnRef = useRef(null);
    const animationRef = useRef(null);

    const [hovered, setHovered] = useState(false);

    useLayoutEffect(() => {
        const column = columnRef.current;

        if (!column) return;

        const cards = Array.from(
            column.querySelectorAll("[data-tech-card]")
        );

        const direction = side === "left" ? -1 : 1;

        const total = technologies.length;

        const motionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const progress = { value: 0 };

        const renderCards = () => {
            const height = column.clientHeight;
            if (!height || !column.clientWidth) return;

            const cardWidth = cards[0]?.offsetWidth || 200;
            const cardHeight = cards[0]?.offsetHeight || 64;

            const spacing = height / VISIBLE_CARDS;

            //   const curveDepth = Math.max(
            //     0,
            //     Math.min(
            //       65,
            //       (column.clientWidth - cardWidth) / 2 - 10
            //     )
            //   );

            const curveDepth = Math.max(
                0,
                Math.min(
                    105,
                    (column.clientWidth - cardWidth) / 2 - 12
                )
            );

            cards.forEach((card, index) => {
                const position = gsap.utils.wrap(
                    0,
                    total,
                    index + progress.value
                );

                const y = position * spacing - cardHeight;

                const normalized = gsap.utils.clamp(
                    0,
                    1,
                    (y + cardHeight / 2) / height
                );

                // Creates the curved arrangement
                const curve = Math.sin(
                    normalized * Math.PI
                );

                // const x = direction * curve * curveDepth;


                // const rotation =
                //     direction * (normalized - 0.5) * 22;

                const x =
                    direction * (curve - 0.5) * curveDepth;

                const rotation =
                    direction * (normalized - 0.5) * 32;





                const fadeIn = gsap.utils.clamp(
                    0,
                    1,
                    (y + cardHeight) / cardHeight
                );

                const fadeOut = gsap.utils.clamp(
                    0,
                    1,
                    (height - y) / cardHeight
                );

                const visible =
                    y > -cardHeight && y < height;

                gsap.set(card, {
                    xPercent: -50,
                    x,
                    y,
                    rotation,
                    opacity: visible
                        ? Math.min(fadeIn, fadeOut)
                        : 0,
                    visibility: visible
                        ? "visible"
                        : "hidden",
                    pointerEvents: visible
                        ? "auto"
                        : "none",
                });
            });
        };

        const ctx = gsap.context(() => {
            renderCards();

            if (!motionQuery.matches) {
                animationRef.current = gsap.to(progress, {
                    value: total,
                    duration: total * SCROLL_SPEED,
                    ease: "none",
                    repeat: -1,
                    onUpdate: renderCards,
                });
            }
        }, column);

        const resizeObserver = new ResizeObserver(
            renderCards
        );

        resizeObserver.observe(column);

        return () => {
            resizeObserver.disconnect();
            ctx.revert();
            animationRef.current = null;
        };
    }, [technologies, side]);

    // Pause animation when hovered
    useLayoutEffect(() => {
        if (!animationRef.current) return;

        if (paused || hovered) {
            animationRef.current.pause();
        } else {
            animationRef.current.resume();
        }
    }, [paused, hovered]);

    return (
        <div
            ref={columnRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="
        relative hidden h-[490px]
        w-full min-w-0 overflow-hidden
        lg:block
        motion-reduce:hidden
      "
            role="list"
            aria-label={`${side} technologies`}
        >
            {technologies.map((technology) => (
                <div
                    key={technology.name}
                    data-tech-card
                    role="listitem"
                    className="
    absolute left-1/2 top-0
    z-20 w-max
    will-change-transform
"
                >
                    <TechnologyCard
                        technology={technology}
                    />
                </div>
            ))}
        </div>
    );
}

// Main Technology Stack Section
export default function TechnologyStack() {
    const sectionRef = useRef(null);
    const developerRef = useRef(null);

    const [paused, setPaused] = useState(false);

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const ctx = gsap.context(() => {
                    // Heading Reveal
                    gsap.fromTo(
                        ".tech-heading-reveal",
                        {
                            y: 30,
                            opacity: 0,
                        },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.8,
                            stagger: 0.12,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: sectionRef.current,
                                start: "top 80%",
                                once: true,
                            },
                        }
                    );

                    // Developer Image Reveal
                    gsap.fromTo(
                        ".tech-developer-reveal",
                        {
                            scale: 0.9,
                            opacity: 0,
                            y: 25,
                        },
                        {
                            scale: 1,
                            opacity: 1,
                            y: 0,
                            duration: 1,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: sectionRef.current,
                                start: "top 75%",
                                once: true,
                            },
                        }
                    );

                    // Subtle Floating Animation
                    gsap.to(developerRef.current, {
                        y: -8,
                        duration: 2.8,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });
                }, sectionRef);

                return () => ctx.revert();
            }
        );

        return () => mm.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="
        relative isolate w-full overflow-hidden
        bg-[#FFF5EC]
        py-10
        text-[#111111]
        md:py-12
        lg:py-14
      "
        >
            <div className="mx-auto w-[90%] max-w-[1440px]">

                {/* =========================
            SECTION HEADING
        ========================== */}

                <div className="relative z-10 text-center">

                    {/* Eyebrow */}
                    <div
                        className="
              tech-heading-reveal
              inline-flex items-center gap-2
              rounded-full border
              border-orange-400
              px-4 py-2
            "
                    >
                        <CodeXml
                            size={19}
                            className="text-orange-500"
                        />

                        <span
                            className="
                text-[11px] font-extrabold
                tracking-[0.13em]
                md:text-xs
              "
                        >
                            OUR TECHNOLOGY STACK
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h2
                        className="
              tech-heading-reveal
              mx-auto mt-4 max-w-[1050px]
              text-[30px] font-extrabold
              leading-[1.15] tracking-[-1px]
              sm:text-[38px]
              lg:text-[48px]
              xl:text-[52px]
            "
                    >
                        Learn the Industry’s Most Powerful

                        <br className="hidden lg:block" />

                        <span className="text-[#F97316]">
                            {" "}Tech Stack{" "}
                        </span>

                        for Real Projects
                    </h2>

                    {/* Description */}
                    <p
                        className="
              tech-heading-reveal
              mx-auto mt-4 max-w-[690px]
              text-sm leading-relaxed
              text-[#626262]
              md:text-base
              lg:text-[17px]
            "
                    >
                        Get hands-on experience with modern
                        technologies used to build scalable,
                        high-performance web applications.
                    </p>

                    {/* Orange Divider */}
                    <div
                        className="
              tech-heading-reveal
              mx-auto mt-5 h-[3px]
              w-[75px] rounded-full
              bg-orange-500
            "
                    />
                </div>

                {/* =========================
            MAIN TECHNOLOGY SHOWCASE
        ========================== */}

                <div
                    className="
            relative mt-4 grid w-full
            grid-cols-1 items-center
            md:grid-cols-[minmax(0,1fr)]
            lg:grid-cols-[minmax(0,26fr)_minmax(0,48fr)_minmax(0,26fr)]
          "
                >

                    {/* LEFT CURVED CARDS */}
                    <TechnologyColumn
                        technologies={leftTechnologies}
                        side="left"
                        paused={paused}
                    />

                    {/* CENTER DEVELOPER */}
                    <div
                        className="
              tech-developer-reveal
              relative flex min-w-0
              items-center justify-center
              h-[300px]
              sm:h-[380px]
              md:h-[490px]
            "
                    >

                        {/* Orange Elliptical Orbit */}
                        <div
                            className="
                pointer-events-none
                absolute left-1/2 top-1/2
                h-[65%] w-[108%]
                -translate-x-1/2
                -translate-y-1/2
                -rotate-[5deg]
                rounded-[50%]
                border-[1.5px]
                border-orange-400/60
              "
                        />

                        {/* Subtle Glow Below Image */}
                        <div
                            className="
                pointer-events-none
                absolute bottom-[9%]
                left-1/2 h-[65px]
                w-[70%] -translate-x-1/2
                rounded-full
                bg-orange-400/15 blur-[35px]
              "
                        />

                        {/* Developer Illustration */}
                        <img
                            ref={developerRef}
                            src={developerImage}
                            alt="3D developer with laptop and programming tools"
                            loading="lazy"
                            decoding="async"
                            className="
                relative z-10
                w-full max-w-[650px]
                max-h-[470px]
                object-contain
                select-none
              "
                            draggable={false}
                        />

                    </div>

                    {/* RIGHT CURVED CARDS */}
                    <TechnologyColumn
                        technologies={rightTechnologies}
                        side="right"
                        paused={paused}
                    />

                </div>

                {/* =========================
            MOBILE / REDUCED MOTION
        ========================== */}

                <div
                    className="
            mt-6 grid grid-cols-2
            gap-3 lg:hidden
            motion-reduce:md:grid
            md:grid-cols-4
          "
                >
                    {[
                        ...leftTechnologies,
                        ...rightTechnologies,
                    ].map((technology) => (
                        <div
                            key={technology.name}
                            className="
                flex min-h-[58px]
                items-center gap-3
                rounded-xl border
                border-orange-200
                bg-white px-3 py-3
                shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:border-orange-500
                hover:shadow-md
              "
                        >
                            <i
                                className={`
                  devicon-${technology.icon}-plain
                  colored shrink-0 text-[28px]
                `}
                                aria-hidden="true"
                            />

                            <span
                                className="
                  text-xs font-bold
                  sm:text-sm
                "
                            >
                                {technology.name}
                            </span>
                        </div>
                    ))}
                </div>

                {/* =========================
            BOTTOM TAGLINE
        ========================== */}

                <div
                    className="
            relative z-10 mt-5
            flex items-center
            justify-center gap-3
            md:mt-2 md:gap-5
          "
                >

                    <div
                        className="
              h-px w-6
              bg-orange-400/70
              md:w-[75px]
            "
                    />

                    <p
                        className="
              text-center text-[9px]
              font-extrabold
              tracking-[0.18em]
              md:text-[11px]
              md:tracking-[0.25em]
            "
                    >
                        LEARN. PRACTICE. BUILD. INNOVATE.
                    </p>

                    <div
                        className="
              h-px w-6
              bg-orange-400/70
              md:w-[75px]
            "
                    />

                    {/* Pause / Play Button */}
                    <button
                        type="button"
                        onClick={() =>
                            setPaused((prev) => !prev)
                        }
                        aria-label={
                            paused
                                ? "Play technology scrolling"
                                : "Pause technology scrolling"
                        }
                        className="
              hidden h-8 w-8 shrink-0
              items-center justify-center
              rounded-full border
              border-orange-400
              text-orange-500
              transition-all duration-300
              hover:bg-orange-500
              hover:text-white
              md:flex
              motion-reduce:hidden
            "
                    >
                        {paused ? (
                            <Play size={13} />
                        ) : (
                            <Pause size={13} />
                        )}
                    </button>

                </div>
            </div>
        </section>
    );
}