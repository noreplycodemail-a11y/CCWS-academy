import { useLayoutEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const row1Technologies = [
    {
        id: "html5",
        name: "HTML5",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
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
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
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
        name: "JavaScript",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <rect width="120" height="120" x="4" y="4" rx="14" fill="#F7DF1E" />
                <path
                    fill="#111827"
                    d="M36 96l9-6c2 3 4 6 8 6 4 0 6-2 6-8V52h11v37c0 12-7 17-17 17-9 0-14-4-17-10zm40-1l9-6c3 4 6 7 12 7 5 0 8-2 8-6 0-4-3-5-9-8l-3-1c-9-4-15-9-15-19 0-9 7-16 18-16 8 0 13 3 17 10l-9 6c-2-4-4-5-8-5-4 0-6 2-6 5 0 4 2 5 8 8l3 1c10 4 16 9 16 19 0 11-9 17-20 17-11 0-18-5-22-13z"
                />
            </svg>
        ),
    },
    {
        id: "react",
        name: "React.js",
        logo: (
            <svg
                viewBox="-11.5 -10.23174 23 20.46348"
                className="w-full h-full"
                aria-hidden="true"
            >
                <circle cx="0" cy="0" r="2.05" fill="#00D8FF" />
                <g stroke="#00D8FF" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </g>
            </svg>
        ),
    },
    {
        id: "nodejs",
        name: "Node.js",
        logo: (
            <svg viewBox="0 0 256 288" className="w-full h-full" aria-hidden="true">
                <path
                    d="M128 0L249.2 69.9V209.9L128 279.8L6.8 209.9V69.9L128 0Z"
                    fill="#339933"
                />
                <path
                    d="M128 17.5L234 78.6V201.2L128 262.3L22 201.2V78.6L128 17.5Z"
                    fill="#66CC33"
                />
                <path
                    d="M128 65L185 98V164L128 197L71 164V98L128 65Z"
                    fill="#FFFFFF"
                />
            </svg>
        ),
    },
    {
        id: "expressjs",
        name: "Express.js",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="#F3F4F6"
                    stroke="#E5E7EB"
                    strokeWidth="4"
                />
                <text
                    x="64"
                    y="76"
                    textAnchor="middle"
                    fill="#141414"
                    fontSize="42"
                    fontWeight="700"
                    letterSpacing="-2"
                >
                    ex
                </text>
            </svg>
        ),
    },
    {
        id: "python",
        name: "Python",
        logo: (
            <svg viewBox="0 0 110 110" className="w-full h-full" aria-hidden="true">
                <path
                    d="M54.5 3C27.5 3 29.2 14.7 29.2 14.7L29.3 26.8H55V30.5H16.6C16.6 30.5 3 28.8 3 55.7C3 82.6 15 80.9 15 80.9H22.1V68.9C22.1 68.9 21.6 54.5 36.2 54.5H62.3C62.3 54.5 74.3 54.5 74.3 42.4V14.7C74.3 14.7 75.9 3 54.5 3ZM42.1 11.2C44.7 11.2 46.9 13.4 46.9 16C46.9 18.6 44.7 20.8 42.1 20.8C39.5 20.8 37.3 18.6 37.3 16C37.3 13.4 39.5 11.2 42.1 11.2Z"
                    fill="#3776AB"
                />
                <path
                    d="M55.5 107C82.5 107 80.8 95.3 80.8 95.3L80.7 83.2H55V79.5H93.4C93.4 79.5 107 81.2 107 54.3C107 27.4 95 29.1 95 29.1H87.9V41.1C87.9 41.1 88.4 55.5 73.8 55.5H47.7C47.7 55.5 35.7 55.5 35.7 67.6V95.3C35.7 95.3 34.1 107 55.5 107ZM67.9 98.8C65.3 98.8 63.1 96.6 63.1 94C63.1 91.4 65.3 89.2 67.9 89.2C70.5 89.2 72.7 91.4 72.7 94C72.7 96.6 70.5 98.8 67.9 98.8Z"
                    fill="#FFD43B"
                />
            </svg>
        ),
    },
    {
        id: "php",
        name: "PHP",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <ellipse cx="64" cy="64" rx="60" ry="34" fill="#777BB4" />
                <text
                    x="64"
                    y="74"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="34"
                    fontWeight="800"
                    fontStyle="italic"
                >
                    php
                </text>
            </svg>
        ),
    },
    {
        id: "laravel",
        name: "Laravel",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <g
                    fill="none"
                    stroke="#FF2D20"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                >
                    <path d="M22 30l20-11 20 11v44l24-13 20 11v25l-44 25-40-23z" />
                    <path d="M22 30l20 11 20-11M42 41v44l20 12 44-25M62 74v23M62 97l-20-12" />
                    <path d="M66 61l20 11 20-11" />
                </g>
            </svg>
        ),
    },
    {
        id: "java",
        name: "Java",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <path
                    fill="#E76F00"
                    d="M57 12c7 11-11 19-4 30 3 5 11 7 11 14-8-5-17-10-16-20 1-9 10-14 9-24zm18 6c5 9-9 15-3 24 2 4 8 6 8 11-6-4-13-7-12-16 0-7 8-11 7-19z"
                />
                <path
                    fill="#5382A1"
                    d="M32 68h52c11 0 16 7 14 14-2 8-10 12-18 12H38c-10 0-17-6-17-15 0-6 5-11 11-11zm52 7H36v5c0 4 4 7 9 7h34c5 0 9-3 10-7 1-3-1-5-5-5zm-58 26h66c-6 9-19 15-35 15-17 0-29-6-31-15z"
                />
            </svg>
        ),
    },
    {
        id: "dotnet",
        name: ".NET",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <rect width="116" height="116" x="6" y="6" rx="18" fill="#512BD4" />
                <text
                    x="64"
                    y="77"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="38"
                    fontWeight="800"
                    letterSpacing="-1"
                >
                    .NET
                </text>
            </svg>
        ),
    },
];

const row2Technologies = [
    {
        id: "mongodb",
        name: "MongoDB",
        logo: (
            <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
                <path
                    d="M12 1.5s-4.5 5.5-4.5 10.5c0 3.5 2 6.5 4.5 8 2.5-1.5 4.5-4.5 4.5-8C16.5 7 12 1.5 12 1.5z"
                    fill="#47A248"
                />
                <path
                    d="M12 1.5v18.5c.2 0 .4-.1.6-.2 2.1-1.3 3.9-4.2 3.9-7.8C16.5 7 12 1.5 12 1.5z"
                    fill="#3E8E41"
                />
                <path
                    d="M12 19.8v2.7"
                    stroke="#B8C4C2"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                />
            </svg>
        ),
    },
    {
        id: "mssql",
        name: "Microsoft SQL Server",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <ellipse cx="64" cy="28" rx="40" ry="14" fill="#CC2927" />
                <path
                    fill="#A91D22"
                    d="M24 28v24c0 8 18 14 40 14s40-6 40-14V28c0 8-18 14-40 14S24 36 24 28z"
                />
                <path
                    fill="#CC2927"
                    d="M24 56v24c0 8 18 14 40 14s40-6 40-14V56c0 8-18 14-40 14S24 64 24 56z"
                />
                <path
                    fill="#8E161A"
                    d="M24 84v18c0 8 18 14 40 14s40-6 40-14V84c0 8-18 14-40 14S24 92 24 84z"
                />
            </svg>
        ),
    },
    {
        id: "flutter",
        name: "Flutter",
        logo: (
            <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
                <path d="M14.314 0L2.3 12 6.643 16.343 23 0z" fill="#47C5FB" />
                <path
                    d="M14.186 13.971L8.514 19.643 12.857 24l9.843-9.843-8.514-.186z"
                    fill="#02569B"
                />
                <path
                    d="M8.514 13.971l4.343-4.342 4.343 4.342-4.343 4.343z"
                    fill="#0175C2"
                />
            </svg>
        ),
    },
    {
        id: "android",
        name: "Android",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <path
                    fill="#3DDC84"
                    d="M92 50l10-17c1-2 0-4-2-5s-4 0-5 2L85 47C79 44 72 42 64 42s-15 2-21 5L33 30c-1-2-3-3-5-2s-3 3-2 5l10 17c-15 8-25 23-26 40h108c-1-17-11-32-26-40z"
                />
                <circle cx="44" cy="70" r="5" fill="#FFF" />
                <circle cx="84" cy="70" r="5" fill="#FFF" />
            </svg>
        ),
    },
    {
        id: "dart",
        name: "Dart",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <path fill="#01579B" d="M32 32L76 12l40 40v48H68L32 64z" />
                <path fill="#40C4FF" d="M12 52l20-20 44 44-20 20H32L12 76z" />
                <path fill="#29B6F6" d="M32 32h52l32 32v36H76z" />
            </svg>
        ),
    },
    {
        id: "figma",
        name: "Figma",
        logo: (
            <svg viewBox="0 0 38 57" className="w-full h-full" aria-hidden="true">
                <path
                    d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
                    fill="#1ABCFE"
                />
                <path
                    d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
                    fill="#0ACF83"
                />
                <path
                    d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
                    fill="#FF7262"
                />
                <path
                    d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
                    fill="#F24E1E"
                />
                <path
                    d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
                    fill="#A259FF"
                />
            </svg>
        ),
    },
    {
        id: "git",
        name: "Git",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <path
                    fill="#F05032"
                    d="M121 58L70 7c-3-3-9-3-12 0L47 18l14 14c3-1 7 0 10 2 3 3 3 7 2 10l13 13c3-1 7 0 10 2 4 4 4 10 0 14s-10 4-14 0c-3-3-3-7-2-10L68 51v32c1 1 2 1 3 2 4 4 4 10 0 14s-10 4-14 0-4-10 0-14c1-1 3-2 4-2V50c-1 0-3-1-4-2-3-3-3-7-2-10L41 24 7 58c-3 3-3 9 0 12l51 51c3 3 9 3 12 0l51-51c3-3 3-9 0-12z"
                />
            </svg>
        ),
    },
    {
        id: "github",
        name: "GitHub",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <path
                    fill="#181717"
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M64 10a54 54 0 00-17 105c3 1 4-1 4-3v-11c-15 3-18-6-18-6-3-6-6-8-6-8-5-3 0-3 0-3 6 0 9 6 9 6 5 9 14 6 17 5 1-4 2-6 4-8-12-1-25-6-25-27 0-6 2-11 6-15-1-2-3-7 0-15 0 0 5-1 15 6a52 52 0 0128 0c10-7 15-6 15-6 3 8 1 13 0 15 4 4 6 9 6 15 0 21-13 26-25 27 2 2 4 5 4 11v16c0 2 1 4 4 3A54 54 0 0064 10z"
                />
            </svg>
        ),
    },
    {
        id: "vscode",
        name: "Visual Studio Code",
        logo: (
            <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
                <path fill="#0065A9" d="M92 10L116 22v84L92 118 14 48l12-12 66 50z" />
                <path fill="#007ACC" d="M92 118L116 106V22L92 10 14 80l12 12 66-50z" />
                <path fill="#1F9CF0" d="M92 10v108l24-12V22z" />
            </svg>
        ),
    },
];

const TechItem = ({ item }) => (
    <div
        className="
      group flex shrink-0 items-center justify-center
      gap-3 sm:gap-3.5
      h-[58px] sm:h-[64px] lg:h-[70px]
      px-5 sm:px-6 lg:px-7
      rounded-full
      border border-[#DED2C4]
      bg-[#FFFDFA]
      transition-all duration-300 ease-out
      hover:border-[#EA580C]
      hover:bg-[#FFF4E8]
      hover:-translate-y-1
      hover:shadow-[0_8px_20px_-6px_rgba(234,88,12,0.16)]
      cursor-default
    "
    >
        {/* Technology Logo */}
        <div
            className="
        flex shrink-0 items-center justify-center
        w-7 h-7
        sm:w-8 sm:h-8
        lg:w-10 lg:h-10
        transition-transform duration-300 ease-out
        group-hover:scale-110
      "
        >
            {item.logo}
        </div>

        {/* Technology Name */}
        <span
            className="
        whitespace-nowrap
        text-[13px] sm:text-[15px] lg:text-[16px]
        font-bold text-[#141414]
      "
        >
            {item.name}
        </span>
    </div>
);

const MarqueeRow = ({ items, direction }) => {
    return (
        <div className="academy-tech-marquee relative w-full overflow-hidden">
            <div
                className={`
          academy-tech-track flex w-max
          ${direction === "rtl"
                        ? "academy-tech-rtl"
                        : "academy-tech-ltr"
                    }
        `}
            >
                {/* Original Technology List */}
                <div
                    className="
            academy-tech-group
            flex shrink-0 items-center
            gap-3 sm:gap-4 lg:gap-5
            pr-3 sm:pr-4 lg:pr-5
          "
                >
                    {items.map((item) => (
                        <TechItem key={item.id} item={item} />
                    ))}
                </div>

                {/* Duplicate List for Seamless Animation */}
                <div
                    aria-hidden="true"
                    className="
            academy-tech-group academy-tech-clone
            flex shrink-0 items-center
            gap-3 sm:gap-4 lg:gap-5
            pr-3 sm:pr-4 lg:pr-5
          "
                >
                    {items.map((item) => (
                        <TechItem
                            key={`clone-${item.id}`}
                            item={item}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

const AcademyTechnologies = () => {
    const sectionRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);

    useLayoutEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const ctx = gsap.context(() => {
                    const tl = gsap.timeline({
                        defaults: {
                            ease: "power3.out",
                        },
                        scrollTrigger: {
                            trigger: section,
                            start: "top 85%",
                            once: true,
                        },
                    });

                    tl.from(".tech-eyebrow", {
                        y: 15,
                        opacity: 0,
                        duration: 0.45,
                    })
                        .from(
                            ".tech-heading",
                            {
                                y: 25,
                                opacity: 0,
                                duration: 0.65,
                            },
                            "-=0.2"
                        )
                        .from(
                            ".tech-description",
                            {
                                y: 15,
                                opacity: 0,
                                duration: 0.5,
                            },
                            "-=0.35"
                        )
                        .from(
                            ".tech-row-reveal",
                            {
                                y: 20,
                                opacity: 0,
                                duration: 0.65,
                                stagger: 0.15,
                            },
                            "-=0.25"
                        );
                }, section);

                return () => ctx.revert();
            }
        );

        return () => media.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="academy-technologies"
            aria-label="The Technology Ecosystem"
            className="
        relative isolate w-full overflow-hidden
        bg-[#F8F2E9]
        py-7 sm:py-8 lg:py-9
      "
        >
            {/* Subtle Dotted Background Texture (Left & Right Edges) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-40 sm:w-56 lg:w-72 opacity-40"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(20, 20, 20, 0.14) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                    WebkitMaskImage:
                        "linear-gradient(to right, black 10%, transparent 100%)",
                    maskImage:
                        "linear-gradient(to right, black 10%, transparent 100%)",
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-40 sm:w-56 lg:w-72 opacity-40"
                style={{
                    backgroundImage:
                        "radial-gradient(rgba(20, 20, 20, 0.14) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                    WebkitMaskImage:
                        "linear-gradient(to left, black 10%, transparent 100%)",
                    maskImage:
                        "linear-gradient(to left, black 10%, transparent 100%)",
                }}
            />

            {/* Minimal Curved Decorative Lines (Top-Right Corner) */}
            <svg
                aria-hidden="true"
                viewBox="0 0 280 180"
                fill="none"
                className="pointer-events-none absolute -top-2 right-0 w-48 sm:w-64 lg:w-72 text-[#EA580C]/15"
            >
                <path
                    d="M280 16C205 16 144 77 144 152"
                    stroke="currentColor"
                    strokeWidth="1.25"
                />
                <path
                    d="M280 48C223 48 176 95 176 152"
                    stroke="currentColor"
                    strokeWidth="1"
                />
                <path
                    d="M280 80C240 80 208 112 208 152"
                    stroke="currentColor"
                    strokeWidth="1"
                />
            </svg>
            <style>{`
        @keyframes academyTechRTL {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @keyframes academyTechLTR {
          from {
            transform: translate3d(-50%, 0, 0);
          }
          to {
            transform: translate3d(0, 0, 0);
          }
        }

        .academy-tech-rtl {
          animation: academyTechRTL 38s linear infinite;
          will-change: transform;
        }

        .academy-tech-ltr {
          animation: academyTechLTR 36s linear infinite;
          will-change: transform;
        }

        .academy-tech-marquee {
          padding-top: 7px;
          padding-bottom: 14px;

          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 7%,
            black 93%,
            transparent
          );

          mask-image: linear-gradient(
            to right,
            transparent,
            black 7%,
            black 93%,
            transparent
          );
        }

        .academy-tech-marquee:hover .academy-tech-track,
        .academy-tech-paused .academy-tech-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .academy-tech-track {
            animation: none;
            transform: none;
            width: 100%;
          }

          .academy-tech-clone {
            display: none;
          }

          .academy-tech-group {
            flex-wrap: wrap;
            justify-content: center;
            width: 100%;
            padding: 0 16px;
          }

          .academy-tech-marquee {
            mask-image: none;
            -webkit-mask-image: none;
          }

          .academy-tech-pause {
            display: none;
          }
        }
      `}</style>

            {/* Section Heading */}
            <div
                className="
          relative z-10
          mx-auto max-w-[1280px]
          px-4 md:px-8
          text-center
        "
            >
                {/* Eyebrow */}
                <div
                    className="
            tech-eyebrow
            flex items-center justify-center
            gap-3 sm:gap-4
          "
                >
                    <span className="hidden sm:block h-px w-12 bg-[#EA580C]/35" />

                    <div
                        className="
              inline-flex items-center gap-2
              rounded-full
              border border-[#E6C4A5]
              bg-[#FFF5E9]
              px-4 py-1.5
            "
                    >
                        <span className="h-2 w-2 rounded-full bg-[#EA580C]" />

                        <span
                            className="
                text-[10px] sm:text-xs
                font-bold tracking-[0.12em]
                text-[#EA580C]
              "
                        >
                            THE TECHNOLOGY ECOSYSTEM
                        </span>
                    </div>

                    <span className="hidden sm:block h-px w-12 bg-[#EA580C]/35" />
                </div>

                {/* Main Heading */}
                <h2
                    className="
            tech-heading mt-3.5
            text-[28px] sm:text-[36px]
            lg:text-[42px] xl:text-[46px]
            font-extrabold
            leading-[1.15]
            tracking-[-0.045em]
            text-[#141414]
          "
                >
                    Learn the Tools.{" "}
                    <span className="text-[#EA580C]">
                        Build What&apos;s Next.
                    </span>
                </h2>

                {/* Description */}
                <p
                    className="
            tech-description
            mx-auto mt-2.5 max-w-[850px]
            text-sm sm:text-base lg:text-[17px]
            leading-relaxed text-[#655F59]
          "
                >
                    Explore industry-standard technologies and tools
                    to build real-world digital solutions.
                </p>
            </div>

            {/* Technology Marquee */}
            <div
                className={`
          relative z-10 mx-auto w-full max-w-[1920px]
          mt-5 sm:mt-6 lg:mt-6
          flex flex-col gap-1.5 sm:gap-2
          ${isPaused ? "academy-tech-paused" : ""}
        `}
            >
                {/* Row 1: Right to Left */}
                <div className="tech-row-reveal">
                    <MarqueeRow
                        items={row1Technologies}
                        direction="rtl"
                    />
                </div>

                {/* Row 2: Left to Right */}
                <div className="tech-row-reveal">
                    <MarqueeRow
                        items={row2Technologies}
                        direction="ltr"
                    />
                </div>
            </div>

            {/* Minimal Animation Pause Control */}
            <div className="academy-tech-pause relative z-10 mt-1 flex justify-center">
                <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={
                        isPaused
                            ? "Resume technology animation"
                            : "Pause technology animation"
                    }
                    className="
            inline-flex items-center gap-1.5
            rounded-full border border-[#DED2C4]
            bg-[#FFFDFA]/80 px-3.5 py-1
            text-[11px] font-semibold
            text-[#655F59]
            transition-colors
            hover:border-[#EA580C]/50 hover:text-[#EA580C]
            focus-visible:outline-2
            focus-visible:outline-[#EA580C]
          "
                >
                    {isPaused ? (
                        <Play size={12} />
                    ) : (
                        <Pause size={12} />
                    )}

                    {isPaused ? "Resume" : "Pause"}
                </button>
            </div>
        </section>
    );
};

export default AcademyTechnologies;