
import { useLayoutEffect, useRef } from "react";
import {
    SearchCheck,
    BookOpen,
    CodeXml,
    GraduationCap,
    BriefcaseBusiness,
    ArrowDown,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        id: "01",
        title: "Discover",
        description: "Choose your path",
        icon: SearchCheck,
        theme: "orange",
    },
    {
        id: "02",
        title: "Learn",
        description: "Build your skills",
        icon: BookOpen,
        theme: "light",
    },
    {
        id: "03",
        title: "Build",
        description: "Work on live projects",
        icon: CodeXml,
        theme: "dark",
    },
    {
        id: "04",
        title: "Grow",
        description: "Get expert mentorship",
        icon: GraduationCap,
        theme: "light",
    },
    {
        id: "05",
        title: "Career Ready",
        description: "Prepare for your future",
        icon: BriefcaseBusiness,
        theme: "orange",
    },
];

const circleThemes = {
    orange:
        "border-transparent bg-gradient-to-br from-[#FFAA50] to-[#F97316] text-white shadow-[0_12px_35px_rgba(249,115,22,0.18)]",

    light:
        "border-[#E9C9AA] bg-gradient-to-br from-white to-[#FFF2E5] text-[#111111] shadow-[0_10px_30px_rgba(180,110,50,0.08)]",

    dark:
        "border-[#252525] bg-gradient-to-br from-[#303030] to-[#111111] text-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]",
};

const LearningJourney = () => {
    const sectionRef = useRef(null);
    const roadmapRef = useRef(null);
    const nextButtonRef = useRef(null);


    useLayoutEffect(() => {
        const section = sectionRef.current;
        const roadmap = roadmapRef.current;

        if (!section || !roadmap) return;

        const mm = gsap.matchMedia();

        mm.add(
            {
                desktop: "(min-width: 1024px)",
                mobile: "(max-width: 1023px)",
                reducedMotion: "(prefers-reduced-motion: reduce)",
            },
            (context) => {
                const { desktop, reducedMotion } = context.conditions;

                if (reducedMotion) return;

                const balls = gsap.utils.toArray(
                    ".journey-ball",
                    roadmap
                );

                const icons = gsap.utils.toArray(
                    ".journey-icon",
                    roadmap
                );

                const numbers = gsap.utils.toArray(
                    ".journey-number",
                    roadmap
                );

                const contents = gsap.utils.toArray(
                    ".journey-copy",
                    roadmap
                );

                const connectors = gsap.utils.toArray(
                    ".journey-connector",
                    roadmap
                );

                const headings = gsap.utils.toArray(
                    ".journey-heading",
                    section
                );

                const finalRing = roadmap.querySelector(
                    ".journey-final-ring"
                );

                // Reset transformations before measuring positions
                gsap.set(balls, {
                    clearProps: "transform,opacity",
                });

                // Store original final positions BEFORE hiding balls
                const positions = balls.map((ball) => {
                    const rect = ball.getBoundingClientRect();

                    return {
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2,
                    };
                });

                gsap.set(balls, {
                    opacity: 0,
                    scale: 0,
                    transformOrigin: "50% 50%",
                });

                gsap.set(icons, {
                    opacity: 0,
                    scale: 0.6,
                    rotation: -10,
                });

                gsap.set(numbers, {
                    opacity: 0,
                    y: -5,
                });

                gsap.set(contents, {
                    opacity: 0,
                    y: 14,
                });

                gsap.set(connectors, {
                    opacity: 0,
                });

                gsap.set(headings, {
                    opacity: 0,
                    y: 22,
                });

                if (finalRing) {
                    gsap.set(finalRing, {
                        opacity: 0,
                        scale: 0.8,
                    });
                }

                if (nextButtonRef.current) {
                    gsap.set(nextButtonRef.current, {
                        opacity: 0,
                        y: -8,
                    });
                }

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: section,
                        start: "top 75%",
                        once: true,
                    },
                });

                tl.timeScale(1.4);

                // Section heading reveal
                tl.to(headings, {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: "power3.out",
                });

                balls.forEach((ball, index) => {
                    const icon = icons[index];
                    const number = numbers[index];
                    const content = contents[index];

                    // Each step starts AFTER previous step completes
                    const label = `journey-step-${index}`;

                    tl.addLabel(label, ">");

                    if (index === 0) {
                        // First ball: gravity drop
                        tl.fromTo(
                            ball,
                            {
                                x: 0,
                                y: -200,
                                scale: 0.8,
                                opacity: 0,
                            },
                            {
                                x: 0,
                                y: 0,
                                scale: 1,
                                opacity: 1,
                                duration: 0.7,
                                ease: "power2.in",
                                immediateRender: false,
                            },
                            label
                        );
                    } else {
                        // Previous ball's actual final position
                        const previous = positions[index - 1];
                        const current = positions[index];

                        const deltaX = previous.x - current.x;
                        const deltaY = previous.y - current.y;

                        // Subtle pulse on previous ball
                        tl.to(
                            balls[index - 1],
                            {
                                scale: 1.035,
                                duration: 0.16,
                                ease: "power2.out",
                            },
                            label
                        );

                        tl.to(balls[index - 1], {
                            scale: 1,
                            duration: 0.2,
                            ease: "power2.inOut",
                        });

                        // Bubble starts inside the PREVIOUS ball
                        tl.set(ball, {
                            x: deltaX,
                            y: deltaY,
                            scale: 0.12,
                            opacity: 1,
                        });

                        // Bubble travels from previous to next position
                        const movement = { progress: 0 };

                        tl.to(movement, {
                            progress: 1,
                            duration: 0.85,
                            ease: "power2.inOut",

                            onUpdate: () => {
                                const p = movement.progress;

                                const arc = desktop
                                    ? Math.sin(Math.PI * p) * 28
                                    : 0;

                                gsap.set(ball, {
                                    x: deltaX * (1 - p),
                                    y: deltaY * (1 - p) - arc,

                                    // Stay small while travelling,
                                    // expand near destination
                                    scale:
                                        0.12 +
                                        0.88 *
                                        Math.pow(p, 1.8),
                                });
                            },
                        });

                        // Connector reveal
                        if (desktop && connectors[index - 1]) {
                            tl.to(
                                connectors[index - 1],
                                {
                                    opacity: 1,
                                    duration: 0.65,
                                    ease: "power2.out",
                                },
                                "<"
                            );
                        }
                    }

                    // Soft landing effect
                    tl.to(ball, {
                        scaleX: 1.045,
                        scaleY: 0.96,
                        duration: 0.1,
                        ease: "power2.out",
                    });

                    tl.to(ball, {
                        x: 0,
                        y: 0,
                        scaleX: 1,
                        scaleY: 1,
                        duration: 0.3,
                        ease: "back.out(1.3)",
                    });

                    // Reveal icon after ball settles
                    tl.to(
                        icon,
                        {
                            opacity: 1,
                            scale: 1,
                            rotation: 0,
                            duration: 0.4,
                            ease: "power3.out",
                        },
                        "<0.1"
                    );

                    // Reveal number
                    tl.to(
                        number,
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.3,
                            ease: "power2.out",
                        },
                        "<"
                    );

                    // Reveal heading and description
                    tl.to(
                        content,
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.4,
                            ease: "power3.out",
                        },
                        "<0.1"
                    );
                });

                // Final achievement ring
                if (finalRing) {
                    tl.to(finalRing, {
                        opacity: 1,
                        scale: 1,
                        duration: 0.6,
                        ease: "power3.out",
                    });
                }

                if (nextButtonRef.current) {
                    tl.to(
                        nextButtonRef.current,
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.4,
                            ease: "power2.out",
                        },
                        "<"
                    );
                }
            },
            section
        );

        return () => {
            mm.revert();
        };
    }, []);

    const scrollToNextSection = () => {
        const nextSection =
            sectionRef.current?.nextElementSibling;

        nextSection?.scrollIntoView({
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
            id="learning-journey"
            className="relative w-full overflow-hidden bg-[#F6F3EE] px-4 py-12 md:px-8 md:py-14 lg:py-16"
        >
            <div className="relative mx-auto w-full max-w-[1280px]">

                {/* Section Heading */}
                <div className="relative z-10 text-center">

                    <div className="journey-heading mb-4 flex items-center justify-center gap-3">
                        <span className="h-px w-7 bg-[#F97316]" />

                        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D96808] md:text-[13px]">
                            Your Learning Journey
                        </span>

                        <span className="h-px w-7 bg-[#F97316]" />
                    </div>

                    <h2 className="journey-heading text-[clamp(32px,4vw,56px)] font-extrabold leading-[1.2] tracking-[-0.045em] text-[#111111]">
                        Learn. Build.{" "}
                        <span className="text-[#F97316]">
                            Move Forward.
                        </span>
                    </h2>

                    <p className="journey-heading mx-auto mt-4 max-w-[650px] text-[15px] leading-relaxed text-[#666666] md:text-[18px]">
                        Every step brings you closer to your
                        future in technology.
                    </p>
                </div>

                {/* Learning Roadmap */}
                <div
                    ref={roadmapRef}
                    className="relative mt-8 lg:mt-6 lg:h-[380px]"
                >

                    {/* Desktop Dotted Connecting Path */}

                    <svg
                        viewBox="0 0 1280 380"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
                    >
                        <g
                            fill="none"
                            stroke="#E6AE7C"
                            strokeWidth="1.8"
                            strokeDasharray="5 7"
                            strokeLinecap="round"
                        >
                            <path
                                className="journey-connector"
                                d="M128 234 C230 234 282 194 384 194"
                            />

                            <path
                                className="journey-connector"
                                d="M384 194 C486 194 538 154 640 154"
                            />

                            <path
                                className="journey-connector"
                                d="M640 154 C742 154 794 114 896 114"
                            />

                            <path
                                className="journey-connector"
                                d="M896 114 C998 114 1050 74 1152 74"
                            />
                        </g>
                    </svg>


                    {/* Mobile Connecting Line */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-20 left-14 top-14 w-px border-l-2 border-dashed border-[#E6AE7C] lg:hidden"
                    />

                    {/* Journey Steps */}
                    <ol className="relative grid grid-cols-1 gap-9 lg:grid-cols-5 lg:gap-0">

                        {steps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <li
                                    key={step.id}
                                    style={{
                                        "--step-offset": `${160 - index * 40}px`,
                                    }}
                                    className="journey-node group relative flex items-center gap-6 lg:flex-col lg:gap-0 lg:pt-[var(--step-offset)]"
                                >

                                    {/* Circle Wrapper */}
                                    <div className="relative shrink-0">

                                        {/* Final Circle Dotted Ring */}
                                        {index === steps.length - 1 && (
                                            <div
                                                aria-hidden="true"
                                                className="journey-final-ring pointer-events-none absolute -inset-[9px] rounded-full border border-dashed border-[#F3AC6A]"
                                            />
                                        )}

                                        {/* Ball */}
                                        <div
                                            className={`journey-ball relative z-10 flex h-28 w-28 items-center justify-center rounded-full border lg:h-[148px] lg:w-[148px] ${circleThemes[step.theme]}`}
                                        >
                                            
                                            <div
  aria-hidden="true"
  className="pointer-events-none absolute inset-[7px] rounded-full border border-current opacity-[0.12]"
/>

                                            {/* Inner Hover Layer */}
                                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-full transition-transform duration-500 group-hover:-translate-y-1">

                                                <span
                                                    className={`journey-number text-[11px] font-bold tracking-wider lg:text-[13px] ${step.theme === "orange"
                                                            ? "text-white"
                                                            : "text-[#F97316]"
                                                        }`}
                                                >
                                                    {step.id}
                                                </span>

                                                <Icon
                                                    aria-hidden="true"
                                                    strokeWidth={1.65}
                                                    className="journey-icon h-10 w-10 lg:h-[57px] lg:w-[57px]"
                                                />

                                            </div>
                                        </div>
                                    </div>

                                    {/* Step Content */}
                                    <div className="journey-copy relative z-10 min-w-0 lg:mt-5 lg:px-2 lg:text-center">

                                        <h3 className="text-[21px] font-extrabold leading-tight tracking-[-0.025em] text-[#111111] transition-colors duration-300 group-hover:text-[#F97316] lg:text-[23px]">
                                            {step.title}
                                        </h3>

                                        <p className="mt-2 text-[14px] leading-relaxed text-[#666666] lg:text-[15px]">
                                            {step.description}
                                        </p>

                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>

                {/* Scroll to Next Section */}
                <div className="relative z-10 mt-9 flex justify-center lg:-mt-2">

                    <button
                        ref={nextButtonRef}
                        type="button"
                        onClick={scrollToNextSection}
                        aria-label="Scroll to next section"
                        className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#E2D9D0] bg-white text-[#111111] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
                    >
                        <ArrowDown
                            size={21}
                            strokeWidth={1.6}
                            className="transition-transform duration-300 group-hover:translate-y-0.5"
                        />
                    </button>

                </div>
            </div>
        </section>
    );
};

export default LearningJourney;
