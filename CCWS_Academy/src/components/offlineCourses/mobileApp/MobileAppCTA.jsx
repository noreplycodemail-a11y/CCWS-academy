
import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Smartphone,
  Rocket,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

// ==================== ROCKET ILLUSTRATION ====================

function LaunchIllustration() {
  const uid = useId().replace(/:/g, "");

  const ids = {
    rocket: `${uid}-rocket`,
    nose: `${uid}-nose`,
    platform: `${uid}-platform`,
    platformTop: `${uid}-platform-top`,
    window: `${uid}-window`,
    flame: `${uid}-flame`,
    shadow: `${uid}-shadow`,
    background: `${uid}-background`,
  };

  return (
    <div className="relative mx-auto w-full max-w-[540px]">

      <svg
        viewBox="0 0 540 360"
        className="h-auto w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>

          {/* Rocket metallic body */}

          <linearGradient
            id={ids.rocket}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#A6A6A6" />
            <stop offset="25%" stopColor="#F1F1F1" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#E7E7E7" />
            <stop offset="100%" stopColor="#A1A1A1" />
          </linearGradient>

          {/* Orange rocket nose */}

          <linearGradient
            id={ids.nose}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFBD85" />
            <stop offset="45%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#B94B09" />
          </linearGradient>

          {/* Black launch platform */}

          <linearGradient id={ids.platform}>
            <stop offset="0%" stopColor="#101010" />
            <stop offset="50%" stopColor="#484848" />
            <stop offset="100%" stopColor="#141414" />
          </linearGradient>

          <linearGradient
            id={ids.platformTop}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#4A4A4A" />
            <stop offset="100%" stopColor="#202020" />
          </linearGradient>

          {/* Rocket window */}

          <radialGradient id={ids.window}>
            <stop offset="0%" stopColor="#FFBD85" />
            <stop offset="60%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#C34D08" />
          </radialGradient>

          {/* Background circle */}

          <radialGradient id={ids.background}>
            <stop offset="0%" stopColor="#303030" />
            <stop offset="100%" stopColor="#141414" />
          </radialGradient>

          {/* Rocket ignition flame */}

          <linearGradient
            id={ids.flame}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#FFE0B7" />
            <stop offset="70%" stopColor="#FFAD52" />
            <stop
              offset="100%"
              stopColor="#F97316"
              stopOpacity="0"
            />
          </linearGradient>

          <filter
            id={ids.shadow}
            x="-50%"
            y="-100%"
            width="200%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="8" />
          </filter>

        </defs>

        {/* ==================== TECHNICAL BACKGROUND ==================== */}

        <g data-launch-background>

          <circle
            cx="270"
            cy="170"
            r="143"
            fill={`url(#${ids.background})`}
          />

          <circle
            cx="270"
            cy="170"
            r="157"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeDasharray="4 8"
          />

          <circle
            cx="270"
            cy="170"
            r="121"
            fill="none"
            stroke="#F97316"
            strokeOpacity="0.3"
          />

          <circle
            cx="270"
            cy="170"
            r="96"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.08"
          />

          {/* Technical crosshair */}

          <path
            d="M127 170H413 M270 27V313"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.12"
            strokeDasharray="4 6"
          />

          {/* Small technical points */}

          <circle cx="113" cy="170" r="3" fill="#FFFFFF" />
          <circle cx="427" cy="170" r="3" fill="#FFFFFF" />
          <circle cx="270" cy="13" r="3" fill="#FFFFFF" />

          {/* Decorative stars */}

          {[
            [175, 80],
            [367, 93],
            [160, 225],
            [380, 240],
            [330, 48],
          ].map(([x, y], index) => (
            <g key={index}>
              <path
                d={`M${x - 5} ${y}H${x + 5}
                    M${x} ${y - 5}V${y + 5}`}
                stroke="#FFFFFF"
                strokeWidth="1.3"
                strokeOpacity="0.8"
              />
            </g>
          ))}

        </g>

        {/* ==================== LAUNCH PLATFORM ==================== */}

        <g data-launch-platform>

          {/* Ground shadow */}

          <ellipse
            cx="270"
            cy="339"
            rx="124"
            ry="12"
            fill="#78340B"
            opacity="0.3"
            filter={`url(#${ids.shadow})`}
          />

          {/* Platform body */}

          <path
            d="
              M150 302
              V321
              A120 22 0 0 0 390 321
              V302
              Z
            "
            fill={`url(#${ids.platform})`}
          />

          {/* Platform top */}

          <ellipse
            cx="270"
            cy="302"
            rx="120"
            ry="22"
            fill={`url(#${ids.platformTop})`}
            stroke="#FFC18C"
            strokeWidth="1.3"
          />

          <ellipse
            cx="270"
            cy="302"
            rx="99"
            ry="15"
            fill="#141414"
            stroke="#F97316"
            strokeWidth="1"
          />

          <ellipse
            cx="270"
            cy="302"
            rx="74"
            ry="10"
            fill="#262626"
            stroke="#FFFFFF"
            strokeOpacity="0.08"
          />

          {/* Platform lights */}

          {[180, 210, 330, 360].map((x) => (
            <circle
              key={x}
              cx={x}
              cy="304"
              r="2.5"
              fill="#F97316"
            />
          ))}

          <text
            x="270"
            y="329"
            textAnchor="middle"
            fontSize="8"
            letterSpacing="2.5"
            fill="#E5E5E5"
          >
            CCWS LAUNCH STATION
          </text>

        </g>

        {/* ==================== ROCKET ==================== */}

        <g data-launch-rocket>

          {/* Ignition flame */}

          <g data-launch-flame>

            <path
              d="
                M245 231
                Q233 265 270 300
                Q307 265 295 231
                Z
              "
              fill={`url(#${ids.flame})`}
            />

            <path
              d="
                M256 231
                Q248 253 270 278
                Q292 253 284 231
                Z
              "
              fill="#FFF1D8"
              opacity="0.9"
            />

          </g>

          {/* Left rocket fin */}

          <path
            d="
              M234 165
              Q197 183 197 232
              L244 210
              Z
            "
            fill={`url(#${ids.nose})`}
            stroke="#FFB47A"
            strokeWidth="1.2"
          />

          {/* Right rocket fin */}

          <path
            d="
              M306 165
              Q343 183 343 232
              L296 210
              Z
            "
            fill={`url(#${ids.nose})`}
            stroke="#FFB47A"
            strokeWidth="1.2"
          />

          {/* Main rocket body */}

          <path
            d="
              M270 40
              Q218 78 225 143
              Q228 186 244 224
              H296
              Q312 186 315 143
              Q322 78 270 40
              Z
            "
            fill={`url(#${ids.rocket})`}
            stroke="#D2D2D2"
            strokeWidth="0.8"
          />

          {/* Rocket nose */}

          <path
            d="
              M270 40
              Q242 60 230 96
              Q270 107 310 96
              Q298 60 270 40
              Z
            "
            fill={`url(#${ids.nose})`}
          />

          {/* Metallic highlight */}

          <path
            d="M241 112Q233 151 247 190"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Rocket window outer ring */}

          <circle
            cx="270"
            cy="139"
            r="27"
            fill="#777777"
          />

          <circle
            cx="270"
            cy="139"
            r="23"
            fill="#141414"
            stroke="#DADADA"
            strokeWidth="2"
          />

          <circle
            cx="270"
            cy="139"
            r="16"
            fill={`url(#${ids.window})`}
          />

          <path
            d="M259 135Q263 126 274 128"
            fill="none"
            stroke="#FFE0BC"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Rocket branding */}

          <text
            x="270"
            y="190"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            letterSpacing="2"
            fill="#141414"
          >
            CCWS
          </text>

          <text
            x="270"
            y="202"
            textAnchor="middle"
            fontSize="6"
            letterSpacing="1.5"
            fill="#666666"
          >
            ACADEMY
          </text>

          {/* Rocket exhaust */}

          <rect
            x="245"
            y="219"
            width="50"
            height="12"
            rx="4"
            fill="#555555"
          />

          <rect
            x="251"
            y="230"
            width="38"
            height="7"
            rx="2"
            fill="#252525"
          />

          <path
            d="M253 224H287"
            stroke="#A5A5A5"
            strokeWidth="1.5"
          />

        </g>

      </svg>

      {/* ==================== FLOATING CARD 01 ==================== */}

      <div
        data-launch-card
        className="absolute left-0 top-[30%] flex items-center gap-2 rounded-xl border border-white/70 bg-[#FFFAF4]/95 px-3 py-2 shadow-[0_8px_30px_rgba(70,30,0,0.12)] backdrop-blur-md sm:gap-3 sm:px-4 sm:py-3"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/10 sm:h-10 sm:w-10">

          <Smartphone
            size={19}
            strokeWidth={1.7}
            className="text-[#F97316]"
          />

        </div>

        <div>
          <p className="text-[8px] font-medium uppercase tracking-widest text-[#9C8978]">
            Stage 01
          </p>

          <p className="mt-0.5 text-[10px] font-bold text-[#141414] sm:text-xs">
            Build Your App
          </p>
        </div>

      </div>

      {/* ==================== FLOATING CARD 02 ==================== */}

      <div
        data-launch-card
        className="absolute right-0 top-[57%] flex items-center gap-2 rounded-xl border border-white/70 bg-[#FFFAF4]/95 px-3 py-2 shadow-[0_8px_30px_rgba(70,30,0,0.12)] backdrop-blur-md sm:gap-3 sm:px-4 sm:py-3"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#141414] sm:h-10 sm:w-10">

          <Rocket
            size={19}
            strokeWidth={1.7}
            className="text-[#F97316]"
          />

        </div>

        <div>
          <p className="text-[8px] font-medium uppercase tracking-widest text-[#9C8978]">
            Stage 02
          </p>

          <p className="mt-0.5 text-[10px] font-bold text-[#141414] sm:text-xs">
            Ready to Launch
          </p>
        </div>

      </div>

    </div>
  );
}

// ==================== MAIN CTA COMPONENT ====================

export default function MobileAppCTA({
  onApply,
  onContact,
}) {
  const sectionRef = useRef(null);

  // ==================== GSAP ANIMATION ====================

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const headings = select("[data-launch-heading]");
        const description = select("[data-launch-description]");
        const buttons = select("[data-launch-button]");
        const background = select("[data-launch-background]");
        const platform = select("[data-launch-platform]");
        const rocket = select("[data-launch-rocket]");
        const flame = select("[data-launch-flame]");
        const cards = select("[data-launch-card]");
        const footer = select("[data-launch-footer]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        // ==================== TEXT REVEAL ====================

        if (headings.length) {
          tl.from(
            headings,
            {
              y: 25,
              opacity: 0,
              duration: 0.7,
              stagger: 0.13,
            },
            0
          );
        }

        if (description.length) {
          tl.from(
            description,
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
            },
            0.5
          );
        }

        if (buttons.length) {
          tl.from(
            buttons,
            {
              y: 12,
              opacity: 0,
              duration: 0.55,
              stagger: 0.15,
            },
            0.75
          );
        }

        // ==================== BACKGROUND REVEAL ====================

        if (background.length) {
          tl.from(
            background,
            {
              scale: 0.85,
              opacity: 0,
              transformOrigin: "center center",
              duration: 0.9,
            },
            0.15
          );
        }

        // ==================== PLATFORM REVEAL ====================

        if (platform.length) {
          tl.from(
            platform,
            {
              y: 20,
              opacity: 0,
              duration: 0.7,
            },
            0.45
          );
        }

        // ==================== ROCKET INITIAL POSITION ====================

        if (rocket.length) {
          tl.fromTo(
            rocket,
            {
              y: 40,
              opacity: 0,
            },
            {
              y: 40,
              opacity: 1,
              duration: 0.7,
            },
            0.7
          );
        }

        // ==================== IGNITION ====================

        if (flame.length) {
          tl.fromTo(
            flame,
            {
              scaleY: 0,
              opacity: 0,
              svgOrigin: "270 231",
            },
            {
              scaleY: 1,
              opacity: 1,
              duration: 0.5,
              ease: "power2.out",
            },
            1.5
          );
        }

        // ==================== ROCKET TAKEOFF ====================

        if (rocket.length) {
          tl.to(
            rocket,
            {
              y: 0,
              duration: 1.6,
              ease: "power2.inOut",
            },
            1.85
          );
        }

        // ==================== SETTLE IGNITION ====================

        if (flame.length) {
          tl.to(
            flame,
            {
              scaleY: 0.85,
              opacity: 0.9,
              duration: 0.5,
              ease: "sine.out",
            },
            3.2
          );
        }

        // ==================== FLOATING CARDS ====================

        if (cards.length) {
          tl.from(
            cards,
            {
              x: (index) => (index === 0 ? -20 : 20),
              y: 8,
              opacity: 0,
              duration: 0.65,
              stagger: 0.25,
            },
            2.9
          );
        }

        // ==================== FOOTER STRIP ====================

        if (footer.length) {
          tl.from(
            footer,
            {
              y: 8,
              opacity: 0,
              duration: 0.45,
            },
            3.7
          );
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==================== BUTTON STYLES ====================

  const primaryButton =
    "group inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#141414] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#292929] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] sm:text-sm";

  const secondaryButton =
    "group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#141414]/60 px-5 py-3.5 text-xs font-semibold text-[#141414] transition-all duration-300 hover:-translate-y-1 hover:border-[#141414] hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414] sm:text-sm";

  // ==================== JSX ====================

  return (
    <section
      ref={sectionRef}
      id="mobile-app-admission"
      className="relative overflow-hidden bg-[#F5F1EC] py-7 lg:py-9"
    >

      {/* ==================== MAIN CONTAINER ==================== */}

      <div className="mx-auto w-[85%] max-w-[1600px] max-lg:w-[92%]">

        <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FF923D] via-[#F97316] to-[#E76812] px-5 py-5 sm:px-8 lg:px-10 lg:py-6">

          {/* ==================== BACKGROUND GRID ==================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: `
                linear-gradient(
                  rgba(255,255,255,0.6) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  rgba(255,255,255,0.6) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "38px 38px",
            }}
          />

          {/* Decorative background circles */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/15"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[370px] w-[370px] rounded-full border border-white/15"
          />

          <div className="relative">

            {/* ==================== TOP STRIP ==================== */}

            <div
              data-launch-heading
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[#141414]/20 pb-3"
            >
              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#141414] sm:text-[11px]">
                Your Future Is Ready for Takeoff
              </span>

              <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#141414]/75 sm:text-[11px]">
                08 / Admissions
              </span>
            </div>

            {/* ==================== MAIN LAYOUT ==================== */}

            <div className="grid items-center gap-5 py-6 lg:grid-cols-[1fr_1fr] lg:gap-8 lg:py-3">

              {/* ==================== LEFT CONTENT ==================== */}

              <div className="relative z-10">

                <h2 className="text-[38px] font-extrabold leading-[1.06] tracking-[-0.05em] text-[#141414] sm:text-[48px] lg:text-[52px] xl:text-[60px]">

                  <span
                    data-launch-heading
                    className="block"
                  >
                    Your Ideas.
                  </span>

                  <span
                    data-launch-heading
                    className="block text-white"
                  >
                    Your Apps.
                  </span>

                  <span
                    data-launch-heading
                    className="block"
                  >
                    Your Future.
                  </span>

                </h2>

                <p
                  data-launch-description
                  className="mt-4 max-w-[480px] text-sm leading-[1.8] text-[#42200C] lg:text-[15px]"
                >
                  Turn your passion for technology into powerful
                  mobile experiences. Begin your mobile app
                  development journey with CCWS Academy.
                </p>

                {/* ==================== CTA BUTTONS ==================== */}

                <div className="mt-6 flex flex-wrap items-center gap-3">

                  {/* Apply for Admission */}

                 <div data-launch-button>
  <button
    type="button"
    onClick={onApply}
    className={primaryButton}
  >
    Apply for Admission

    <ArrowUpRight
      size={17}
      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  </button>
</div>

                  {/* Talk to Our Experts */}

                  <div data-launch-button>

                    {onContact ? (
                      <button
                        type="button"
                        onClick={onContact}
                        className={secondaryButton}
                      >
                        <MessageCircle
                          size={16}
                          strokeWidth={1.8}
                        />

                        Talk to Our Experts
                      </button>
                    ) : (
                      <Link
                        to="/contact"
                        className={secondaryButton}
                      >
                        <MessageCircle
                          size={16}
                          strokeWidth={1.8}
                        />

                        Talk to Our Experts
                      </Link>
                    )}

                  </div>

                </div>

              </div>

              {/* ==================== RIGHT ILLUSTRATION ==================== */}

              <div className="relative flex min-w-0 items-center justify-center px-1 sm:px-4 lg:px-0">

                <LaunchIllustration />

              </div>

            </div>

            {/* ==================== BOTTOM STRIP ==================== */}

            <div
              data-launch-footer
              className="flex flex-wrap items-center justify-between gap-3 border-t border-[#141414]/20 pt-3"
            >

              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#141414]/80 sm:text-[10px]">
                Imagine · Develop · Launch
              </span>

              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#141414] sm:text-[10px]">
                Your Next Chapter
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
