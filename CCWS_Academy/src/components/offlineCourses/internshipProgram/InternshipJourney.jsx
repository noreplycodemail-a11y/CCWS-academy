
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ==================== JOURNEY DATA ====================

const stages = [
  {
    id: 1,
    label: "APPLY",
    title: "Application & Registration",
    description:
      "Choose your preferred internship domain and duration to begin your professional journey.",
  },
  {
    id: 2,
    label: "ONBOARD",
    title: "Introduction & Onboarding",
    description:
      "Get introduced to the internship environment, learning process and professional expectations.",
  },
  {
    id: 3,
    label: "LEARN",
    title: "Learning & Development",
    description:
      "Strengthen your technical knowledge and develop practical skills through structured learning.",
  },
  {
    id: 4,
    label: "BUILD",
    title: "Practical Project Experience",
    description:
      "Apply your knowledge through practical project work and develop problem-solving abilities.",
  },
  {
    id: 5,
    label: "COMPLETE",
    title: "Internship Completion",
    description:
      "Reflect on your learning, recognize your progress and prepare for your next professional step.",
  },
];

const STATION_START = 120;
const STATION_GAP = 165;

const getStationX = (index) =>
  STATION_START + index * STATION_GAP;

// ==================== RAILWAY FOUNDATION ====================

function RailwayFoundation({ shadowId, platformId }) {
  return (
    <g data-railway-foundation>
      {/* Ground Shadow */}

      <ellipse
        cx="460"
        cy="322"
        rx="420"
        ry="22"
        fill="#8E7758"
        opacity="0.18"
        filter={`url(#${shadowId})`}
      />

      {/* Front Structural Depth */}

      <path
        d="M85 285H890V308H85Z"
        fill="#8E7758"
      />

      {/* Left Structural Depth */}

      <path
        d="M25 245L85 285V308L25 268Z"
        fill="#A58C6C"
      />

      {/* Main Platform */}

      <path
        d="M25 245H830L890 285H85Z"
        fill={`url(#${platformId})`}
        stroke="#D6C3A6"
        strokeWidth="1"
      />

      {/* Front Beveled Edge */}

      <path
        d="M85 285H890V290H85Z"
        fill="#E4D3B7"
      />

      {/* Structural Front Detailing */}

      {Array.from({ length: 16 }).map((_, index) => (
        <path
          key={index}
          d={`M${105 + index * 48} 294V304`}
          stroke="#A58C6C"
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

// ==================== RAILWAY TRACK ====================

function RailwayTrack() {
  return (
    <g>
      {/* Individual Railway Sleepers */}

      {Array.from({ length: 39 }).map((_, index) => {
        const x = 38 + index * 20;

        return (
          <g key={index} data-railway-sleeper>
            <path
              d={`M${x} 250L${x + 39} 276`}
              stroke="#75634B"
              strokeWidth="7"
              strokeLinecap="square"
            />

            <path
              d={`M${x} 248L${x + 39} 274`}
              stroke="#A58C6C"
              strokeWidth="4"
              strokeLinecap="square"
            />
          </g>
        );
      })}

      {/* Back Metallic Rail */}

      <g data-railway-rail>
        <path
          d="M38 250H815"
          stroke="#75634B"
          strokeWidth="8"
        />

        <path
          d="M38 247H815"
          stroke="#F8ECD8"
          strokeWidth="4"
        />

        <path
          d="M38 249H815"
          stroke="#D6C3A6"
          strokeWidth="1"
        />
      </g>

      {/* Front Metallic Rail */}

      <g data-railway-rail>
        <path
          d="M77 276H854"
          stroke="#75634B"
          strokeWidth="8"
        />

        <path
          d="M77 273H854"
          stroke="#F8ECD8"
          strokeWidth="4"
        />

        <path
          d="M77 275H854"
          stroke="#D6C3A6"
          strokeWidth="1"
        />
      </g>
    </g>
  );
}

// ==================== STATION COMPONENT ====================

function RailwayStation({
  stage,
  index,
  active,
  onSelect,
}) {
  return (
    <g transform={`translate(${getStationX(index)} 0)`}>
      <g
        data-railway-station
        role="button"
        tabIndex={0}
        aria-label={`Station ${stage.id}: ${stage.title}`}
        aria-pressed={active}
        onClick={() => onSelect(index)}
        onKeyDown={(event) => {
          if (
            event.key === "Enter" ||
            event.key === " "
          ) {
            event.preventDefault();
            onSelect(index);
          }
        }}
        className="cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F47B20]"
      >
        {/* Station Platform Shadow */}

        <ellipse
          cx="4"
          cy="232"
          rx="58"
          ry="9"
          fill="#8E7758"
          opacity="0.15"
        />

        {/* Station Platform Depth */}

        <path
          d="M-50 210L-30 224V237L-50 223Z"
          fill="#A58C6C"
        />

        <path
          d="M-30 224H57V237H-30Z"
          fill="#8E7758"
        />

        {/* Station Platform Top */}

        <path
          d="M-50 210H37L57 224H-30Z"
          fill="#F8ECD8"
          stroke="#D6C3A6"
        />

        {/* Signboard Support */}

        <rect
          x="-5"
          y="144"
          width="8"
          height="70"
          fill="#A58C6C"
        />

        <rect
          x="3"
          y="144"
          width="3"
          height="70"
          fill="#8E7758"
        />

        {/* Signboard Structural Depth */}

        <rect
          x="-49"
          y="103"
          width="106"
          height="48"
          rx="3"
          fill={active ? "#B85B1D" : "#39352F"}
          className="transition-colors duration-500"
        />

        {/* Main Station Signboard */}

        <rect
          x="-53"
          y="99"
          width="106"
          height="48"
          rx="3"
          fill={active ? "#F47B20" : "#141414"}
          className="transition-colors duration-500"
        />

        {/* Signboard Inner Border */}

        <rect
          x="-48"
          y="104"
          width="96"
          height="38"
          rx="1"
          fill="none"
          stroke={active ? "#FFB477" : "#8E7758"}
        />

        {/* Station Number */}

        <text
          x="0"
          y="117"
          textAnchor="middle"
          fontSize="8"
          letterSpacing="1.5"
          fill={active ? "#FFFFFF" : "#D6C3A6"}
        >
          STATION 0{stage.id}
        </text>

        {/* Station Label */}

        <text
          x="0"
          y="133"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          letterSpacing="0.8"
          fill="#FFFFFF"
        >
          {stage.label}
        </text>

        {/* Station Status Indicator */}

        <circle
          cx="0"
          cy="169"
          r="7"
          fill="#D6C3A6"
        />

        <circle
          cx="0"
          cy="169"
          r="4"
          fill={active ? "#F47B20" : "#8E7758"}
          className="transition-colors duration-500"
        />

        {/* Small Technical Annotation */}

        <text
          x="0"
          y="193"
          textAnchor="middle"
          fontSize="7"
          letterSpacing="1"
          fill="#75634B"
        >
          MILESTONE 0{stage.id}
        </text>
      </g>
    </g>
  );
}

// ==================== TRAIN WHEEL ====================

function TrainWheel({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g data-train-wheel>
        <circle
          r="11"
          fill="#141414"
          stroke="#39352F"
          strokeWidth="2"
        />

        <circle
          r="7"
          fill="#75634B"
          stroke="#D6C3A6"
          strokeWidth="1"
        />

        {/* Wheel Spokes */}

        {Array.from({ length: 6 }).map((_, index) => (
          <path
            key={index}
            d="M0 0V-6"
            stroke="#D6C3A6"
            strokeWidth="1.5"
            transform={`rotate(${index * 60})`}
          />
        ))}

        <circle
          r="2.5"
          fill="#F8ECD8"
        />
      </g>
    </g>
  );
}

// ==================== CCWS EXPRESS TRAIN ====================

function ExpressTrain({
  trainGradientId,
  glassGradientId,
}) {
  return (
    <g transform="translate(0 198)">
      {/* Separate Translation Group */}

      <g data-express-train>
        {/* Train Contact Shadow */}

        <ellipse
          cx="0"
          cy="75"
          rx="75"
          ry="7"
          fill="#141414"
          opacity="0.18"
        />

        {/* Back Wheels */}

        <g opacity="0.65">
          <TrainWheel x={-39} y={49} />
          <TrainWheel x={38} y={49} />
        </g>

        {/* Front Wheels */}

        <TrainWheel x={-49} y={65} />
        <TrainWheel x={37} y={65} />

        {/* Underbody Chassis */}

        <rect
          x="-66"
          y="47"
          width="124"
          height="12"
          rx="3"
          fill="#39352F"
        />

        {/* Train Main Body */}

        <path
          d="M-70 0H35L68 19V52H-70Z"
          fill={`url(#${trainGradientId})`}
          stroke="#B85B1D"
          strokeWidth="1"
        />

        {/* Train Roof */}

        <path
          d="M-70 0L-53 -13H47L35 0Z"
          fill="#FFB477"
          stroke="#F47B20"
        />

        {/* Roof Structural Highlight */}

        <path
          d="M-53 -13H47L42 -9H-57Z"
          fill="#F8ECD8"
          opacity="0.7"
        />

        {/* Aerodynamic Front Top */}

        <path
          d="M35 0L47 -13L80 7L68 19Z"
          fill="#F47B20"
        />

        {/* Front Side Surface */}

        <path
          d="M68 19L80 7V40L68 52Z"
          fill="#B85B1D"
          stroke="#D96D20"
        />

        {/* Passenger Windows */}

        {[-60, -30, 0].map((x, index) => (
          <g key={index}>
            <rect
              x={x}
              y="8"
              width="24"
              height="22"
              rx="3"
              fill="#D6C3A6"
            />

            <rect
              x={x + 1.5}
              y="9.5"
              width="21"
              height="19"
              rx="2"
              fill={`url(#${glassGradientId})`}
            />

            <path
              d={`M${x + 5} 12H${x + 19}`}
              stroke="#FFFFFF"
              strokeOpacity="0.25"
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Driver Windshield */}

        <path
          d="M38 7L61 21V30H38Z"
          fill="#D6C3A6"
        />

        <path
          d="M40 10L59 22V28H40Z"
          fill={`url(#${glassGradientId})`}
        />

        {/* Front Glass */}

        <path
          d="M70 20L78 12V29L70 36Z"
          fill="#141414"
        />

        {/* Premium Accent Stripe */}

        <path
          d="M-70 35H68"
          stroke="#F8ECD8"
          strokeWidth="2.5"
        />

        {/* Train Branding */}

        <text
          x="-15"
          y="46"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="1.5"
          fill="#FFFFFF"
        >
          CCWS EXPRESS
        </text>

        {/* Front Headlights */}

        <circle
          cx="73"
          cy="40"
          r="3.2"
          fill="#F8ECD8"
        />

        <circle
          cx="73"
          cy="40"
          r="1.5"
          fill="#FFFFFF"
        />

        {/* Train Door Detailing */}

        <path
          d="M29 5V33"
          stroke="#B85B1D"
          strokeWidth="1"
        />

        {/* Front Bumper */}

        <path
          d="M68 48L80 36V43L68 55Z"
          fill="#75634B"
        />
      </g>
    </g>
  );
}

// ==================== JOURNEY PROGRESS ====================

function JourneyProgress({ active }) {
  return (
    <g data-journey-progress>
      <text
        x="450"
        y="25"
        textAnchor="middle"
        fontSize="10"
        letterSpacing="3"
        fill="#75634B"
      >
        THE PROFESSIONAL JOURNEY
      </text>

      {/* Inactive Progress Line */}

      <path
        d={`M${getStationX(0)} 58H${getStationX(4)}`}
        stroke="#A58C6C"
        strokeWidth="1.5"
        strokeDasharray="5 5"
      />

      {/* Active Progress Line */}

      <path
        data-active-progress
        d={`M${getStationX(0)} 58H${getStationX(4)}`}
        pathLength="100"
        stroke="#F47B20"
        strokeWidth="2.5"
        strokeDasharray="100"
        strokeDashoffset="100"
        strokeLinecap="round"
        fill="none"
      />

      {/* Milestone Progress Nodes */}

      {stages.map((stage, index) => (
        <g key={stage.id}>
          {active === index && (
            <circle
              cx={getStationX(index)}
              cy="58"
              r="11"
              fill="#F47B20"
              opacity="0.12"
            />
          )}

          <circle
            cx={getStationX(index)}
            cy="58"
            r={active === index ? 6 : 4}
            fill={
              index <= active
                ? "#F47B20"
                : "#D6C3A6"
            }
            stroke={
              index <= active
                ? "#F47B20"
                : "#A58C6C"
            }
          />
        </g>
      ))}
    </g>
  );
}

// ==================== COMPLETE RAILWAY VISUAL ====================

function JourneyVisual({ active, onSelect }) {
  const uid = useId().replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  );

  const gridId = `${uid}-grid`;
  const shadowId = `${uid}-shadow`;
  const platformId = `${uid}-platform`;
  const trainGradientId = `${uid}-train`;
  const glassGradientId = `${uid}-glass`;

  return (
    <svg
      viewBox="0 0 920 365"
      className="h-auto w-full"
      role="group"
      aria-label="Interactive CCWS Express internship journey"
    >
      <defs>
        {/* Technical Grid */}

        <pattern
          id={gridId}
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M25 0H0V25"
            stroke="#D6C3A6"
            strokeWidth="0.5"
            strokeOpacity="0.45"
            fill="none"
          />
        </pattern>

        {/* Natural Shadow */}

        <filter
          id={shadowId}
          x="-30%"
          y="-100%"
          width="160%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="6" />
        </filter>

        {/* Champagne Platform Gradient */}

        <linearGradient
          id={platformId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#F8ECD8" />
          <stop offset="50%" stopColor="#D6C3A6" />
          <stop offset="100%" stopColor="#A58C6C" />
        </linearGradient>

        {/* Orange Train Gradient */}

        <linearGradient
          id={trainGradientId}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFAA64" />
          <stop offset="40%" stopColor="#F47B20" />
          <stop offset="100%" stopColor="#B85B1D" />
        </linearGradient>

        {/* Glass Gradient */}

        <linearGradient
          id={glassGradientId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#494137" />
          <stop offset="100%" stopColor="#141414" />
        </linearGradient>
      </defs>

      {/* Background Technical Grid */}

      <rect
        width="920"
        height="365"
        fill={`url(#${gridId})`}
        opacity="0.65"
      />

      {/* Journey Progress */}

      <JourneyProgress active={active} />

      {/* Railway Foundation */}

      <RailwayFoundation
        shadowId={shadowId}
        platformId={platformId}
      />

      {/* Railway Tracks */}

      <RailwayTrack />

      {/* Five Internship Stations */}

      {stages.map((stage, index) => (
        <RailwayStation
          key={stage.id}
          stage={stage}
          index={index}
          active={active === index}
          onSelect={onSelect}
        />
      ))}

      {/* Moving Express Train */}

      <g transform={`translate(${getStationX(0)} 0)`}>
        <ExpressTrain
          trainGradientId={trainGradientId}
          glassGradientId={glassGradientId}
        />
      </g>

      {/* Bottom Technical Caption */}

      <g data-journey-caption>
        <path
          d="M240 344H330M590 344H680"
          stroke="#D6C3A6"
        />

        <text
          x="460"
          y="347"
          textAnchor="middle"
          fontSize="10"
          letterSpacing="2.5"
          fill="#75634B"
        >
          THE PROFESSIONAL JOURNEY EXPRESS
        </text>
      </g>
    </svg>
  );
}

// ==================== MAIN COMPONENT ====================

export default function InternshipJourney() {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  const controllerRef = useRef(null);
  const activeRef = useRef(0);

  const [active, setActive] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const selectedStage = stages[active];

  // ==================== GSAP ANIMATIONS ====================

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;

    if (!section || !visual) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        normalMotion:
          "(prefers-reduced-motion: no-preference)",
        reducedMotion:
          "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reducedMotion } =
          context.conditions;

        const select = gsap.utils.selector(section);

        const train = select(
          "[data-express-train]"
        )[0];

        const wheels = select(
          "[data-train-wheel]"
        );

        const progressLine = select(
          "[data-active-progress]"
        )[0];

        const trainPosition = {
          x: 0,
        };

        let constructionTimeline;
        let automaticTimeline;
        let manualTimeline;

        let manualMode = false;
        let inViewport = false;

        // ==================== UPDATE ACTIVE STATION ====================

        const updateStation = (index) => {
          activeRef.current = index;
          setActive(index);
        };

        // ==================== TRAIN POSITION ====================

        const updateTrain = () => {
          gsap.set(train, {
            x: trainPosition.x,
          });

          // Wheel rotation follows actual distance.

          const rotation =
            (trainPosition.x / (2 * Math.PI * 11)) *
            360;

          gsap.set(wheels, {
            rotation,
            svgOrigin: undefined,
            transformOrigin: "50% 50%",
          });

          const progress = gsap.utils.clamp(
            0,
            100,
            (trainPosition.x /
              (STATION_GAP * 4)) *
              100
          );

          gsap.set(progressLine, {
            strokeDashoffset: 100 - progress,
          });
        };

        // ==================== REDUCED MOTION ====================

        if (reducedMotion) {
          setIsReady(true);
          setIsMoving(false);

          controllerRef.current = {
            selectStation(index) {
              trainPosition.x =
                index * STATION_GAP;

              updateTrain();
              updateStation(index);
            },

            restart() {
              trainPosition.x = 0;

              updateTrain();
              updateStation(0);
            },
          };

          trainPosition.x =
            activeRef.current * STATION_GAP;

          updateTrain();

          return () => {
            controllerRef.current = null;
          };
        }

        setIsReady(false);
        setIsMoving(false);

        updateStation(0);

        gsap.set(wheels, {
          transformOrigin: "50% 50%",
        });

        // ==================== AUTOMATIC JOURNEY ====================

        const playJourney = () => {
          automaticTimeline?.kill();
          manualTimeline?.kill();

          automaticTimeline = gsap.timeline({
            paused: true,

            onComplete: () => {
              setIsMoving(false);
            },
          });

          for (let index = 1; index < stages.length; index++) {
            automaticTimeline
              .call(() => {
                setIsMoving(true);
              })

              .to(trainPosition, {
                x: index * STATION_GAP,
                duration: 1.2,
                ease: "power2.inOut",
                onUpdate: updateTrain,
              })

              .call(() => {
                updateStation(index);
                setIsMoving(false);
              });

            if (index < stages.length - 1) {
              automaticTimeline.to({}, {
                duration: 0.95,
              });
            }
          }

          if (inViewport) {
            automaticTimeline.play();
          }
        };

        // ==================== MANUAL STATION SELECTION ====================

        const selectStation = (index) => {
          const target = gsap.utils.clamp(
            0,
            stages.length - 1,
            index
          );

          manualMode = true;

          automaticTimeline?.kill();
          manualTimeline?.kill();

          // Finish construction before manual navigation.

          if (
            constructionTimeline &&
            constructionTimeline.progress() < 1
          ) {
            constructionTimeline.progress(1, true);
            setIsReady(true);
          }

          setIsMoving(true);

          manualTimeline = gsap.timeline({
            onComplete: () => {
              updateStation(target);
              setIsMoving(false);
            },
          });

          manualTimeline.to(trainPosition, {
            x: target * STATION_GAP,
            duration: Math.min(
              2.2,
              Math.max(
                0.65,
                Math.abs(
                  target * STATION_GAP -
                    trainPosition.x
                ) / 180
              )
            ),
            ease: "power2.inOut",
            onUpdate: updateTrain,
          });
        };

        // ==================== RESTART JOURNEY ====================

        const restart = () => {
          automaticTimeline?.kill();
          manualTimeline?.kill();

          manualMode = false;

          trainPosition.x = 0;

          updateTrain();
          updateStation(0);
          setIsMoving(false);

          playJourney();
        };

        controllerRef.current = {
          selectStation,
          restart,
        };

        // ==================== HEADING REVEAL ====================

        gsap.from(
          select("[data-journey-heading]"),
          {
            y: 22,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",

            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );

        // ==================== CONSTRUCTION TIMELINE ====================

        constructionTimeline = gsap.timeline({
          paused: true,

          defaults: {
            ease: "power2.out",
          },

          onComplete: () => {
            setIsReady(true);
            setIsMoving(false);

            if (!manualMode) {
              playJourney();
            }
          },
        });

        // Initial Train Position

        trainPosition.x = -150;

        updateTrain();

        // Phase 01 — Foundation Reveal

        constructionTimeline.from(
          select("[data-railway-foundation]"),
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          }
        );

        // Phase 02 — Railway Sleepers

        constructionTimeline.from(
          select("[data-railway-sleeper]"),
          {
            opacity: 0,
            y: -8,
            duration: 0.3,
            stagger: 0.025,
          }
        );

        // Phase 03 — Metallic Rails

        constructionTimeline.from(
          select("[data-railway-rail]"),
          {
            scaleX: 0,
            opacity: 0,
            transformOrigin: "left center",
            duration: 0.6,
            stagger: 0.12,
          },
          "-=0.2"
        );

        // Phase 04 — Station Construction

        constructionTimeline.from(
          select("[data-railway-station]"),
          {
            y: -25,
            opacity: 0,
            duration: 0.6,
            stagger: 0.22,
            ease: "power3.out",
          }
        );

        // Phase 05 — Journey Progress Reveal

        constructionTimeline.from(
          select("[data-journey-progress]"),
          {
            opacity: 0,
            duration: 0.45,
          },
          "-=0.2"
        );

        // Phase 06 — Train Arrival

        constructionTimeline
          .from(
            train,
            {
              opacity: 0,
              duration: 0.35,
            }
          )

          .call(() => {
            setIsMoving(true);
          })

          .to(trainPosition, {
            x: 0,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: updateTrain,
          })

          .call(() => {
            updateStation(0);
            setIsMoving(false);
          })

          .from(
            select("[data-journey-caption]"),
            {
              opacity: 0,
              duration: 0.35,
            }
          )

          .to({}, {
            duration: 0.8,
          });

        // ==================== VIEWPORT CONTROL ====================

        ScrollTrigger.create({
          trigger: visual,
          start: "top 80%",
          end: "bottom top",

          onEnter: () => {
            inViewport = true;

            if (
              constructionTimeline.progress() < 1
            ) {
              constructionTimeline.resume();
            } else if (!manualMode) {
              automaticTimeline?.resume();
            }
          },

          onEnterBack: () => {
            inViewport = true;

            if (
              constructionTimeline.progress() < 1
            ) {
              constructionTimeline.resume();
            } else if (!manualMode) {
              automaticTimeline?.resume();
            }
          },

          onLeave: () => {
            inViewport = false;

            constructionTimeline.pause();
            automaticTimeline?.pause();
          },

          onLeaveBack: () => {
            inViewport = false;

            constructionTimeline.pause();
            automaticTimeline?.pause();
          },
        });

        // ==================== NAVIGATION REVEAL ====================

        gsap.from(
          select("[data-journey-navigation]"),
          {
            y: 15,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,

            scrollTrigger: {
              trigger: select(
                "[data-journey-navigation-list]"
              )[0],

              start: "top 90%",
              once: true,
            },
          }
        );

        // ==================== CLEANUP ====================

        return () => {
          constructionTimeline?.kill();
          automaticTimeline?.kill();
          manualTimeline?.kill();

          controllerRef.current = null;
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==================== NAVIGATION HANDLERS ====================

  const handleSelectStation = (index) => {
    controllerRef.current?.selectStation(index);
  };

  const handlePrevious = () => {
    if (active > 0) {
      handleSelectStation(active - 1);
    }
  };

  const handleNext = () => {
    if (active < stages.length - 1) {
      handleSelectStation(active + 1);
    }
  };

  const handleRestart = () => {
    controllerRef.current?.restart();
  };

  // ==================== RENDER ====================

  return (
    <section
      ref={sectionRef}
      id="internship-journey"
      className="relative overflow-hidden bg-[#F3F0E8] py-12 text-[#141414] md:py-14 lg:py-16"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* ==================== TECHNICAL HEADER ==================== */}

        <div
          data-journey-heading
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6C3A6] pb-4"
        >
          <span className="text-[9px] font-medium tracking-[0.2em] text-[#B95B20] sm:text-[11px]">
            EVERY STEP TAKES YOU FORWARD
          </span>

          <span className="text-[10px] tracking-[0.16em] text-[#75634B]">
            06 / INTERNSHIP JOURNEY
          </span>
        </div>

        {/* ==================== MAIN HEADING ==================== */}

        <div className="mx-auto max-w-4xl pt-8 text-center md:pt-10">
          <h2
            data-journey-heading
            className="text-[clamp(2.2rem,4.5vw,3.7rem)] font-medium leading-[1.08] tracking-[-0.045em]"
          >
            From Your First Step.

            <span className="mt-1 block text-[#F47B20]">
              To Your Next Chapter.
            </span>
          </h2>

          <p
            data-journey-heading
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#75634B] md:text-base"
          >
            A structured journey from application to
            professional development.
          </p>
        </div>

        {/* ==================== RAILWAY VISUALIZATION ==================== */}

        <div
          ref={visualRef}
          className="relative mx-auto mt-7 w-full max-w-[1050px] overflow-hidden md:mt-9"
        >
          <JourneyVisual
            active={active}
            onSelect={handleSelectStation}
          />
        </div>

        {/* ==================== JOURNEY NAVIGATION ==================== */}

        <div
          data-journey-navigation-list
          className="mt-6 grid grid-cols-2 gap-x-5 gap-y-2 md:grid-cols-5 md:gap-x-6"
        >
          {stages.map((stage, index) => {
            const isActive = active === index;

            const isCompleted = index < active;

            return (
              <button
                key={stage.id}
                type="button"
                data-journey-navigation
                aria-pressed={isActive}
                onClick={() =>
                  handleSelectStation(index)
                }
                className={`group relative min-w-0 border-t border-[#D6C3A6] px-2 py-4 text-left outline-none transition-colors duration-500 focus-visible:ring-1 focus-visible:ring-[#F47B20] ${
                  isActive
                    ? "bg-[#D6C3A6]/25"
                    : "bg-transparent"
                }`}
              >
                {/* Active Orange Progress Border */}

                <span
                  className={`absolute left-0 top-0 h-[2px] bg-[#F47B20] transition-all duration-500 ${
                    isActive || isCompleted
                      ? "w-full"
                      : "w-0"
                  }`}
                />

                {/* Station Number */}

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs tracking-[0.15em] ${
                      isActive
                        ? "text-[#B95B20]"
                        : "text-[#8E7758]"
                    }`}
                  >
                    0{stage.id}
                  </span>

                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                      isActive || isCompleted
                        ? "bg-[#F47B20]"
                        : "bg-[#D6C3A6]"
                    }`}
                  />
                </div>

                {/* Stage Title */}

                <h3
                  className={`mt-3 text-sm font-medium leading-snug transition-colors duration-500 md:text-[15px] ${
                    isActive
                      ? "text-[#B95B20]"
                      : "text-[#141414]"
                  }`}
                >
                  {stage.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* ==================== ACTIVE STATION INFORMATION ==================== */}

        <div className="mt-5 border border-[#D6C3A6] bg-[#F8F5EE] px-5 py-5 md:px-7 md:py-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">

            {/* Large Station Number */}

            <div className="flex shrink-0 items-center gap-4">
              <span className="text-5xl font-light tracking-[-0.06em] text-[#F47B20] md:text-6xl">
                0{selectedStage.id}
              </span>

              <span className="hidden h-14 w-px bg-[#D6C3A6] lg:block" />
            </div>

            {/* Station Information */}

            <div
              aria-live="polite"
              className="min-w-0 flex-1"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[9px] font-medium tracking-[0.2em] text-[#B95B20]">
                  CURRENT STATION
                </span>

                <span className="flex items-center gap-1.5 text-[9px] tracking-wider text-[#75634B]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isMoving
                        ? "bg-[#F47B20]"
                        : "bg-[#8E7758]"
                    }`}
                  />

                  {isMoving
                    ? "IN TRANSIT"
                    : "AT STATION"}
                </span>
              </div>

              <h3 className="mt-2 text-xl font-medium tracking-tight md:text-2xl">
                {selectedStage.title}
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#75634B]">
                {selectedStage.description}
              </p>
            </div>

            {/* Previous / Next Controls */}

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label="Previous station"
                disabled={!isReady || active === 0}
                onClick={handlePrevious}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A58C6C] transition-all duration-300 hover:border-[#F47B20] hover:bg-[#F47B20] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowLeft size={17} />
              </button>

              <span className="min-w-12 text-center text-xs tracking-widest text-[#75634B]">
                0{active + 1} / 05
              </span>

              {active === stages.length - 1 ? (
                <button
                  type="button"
                  aria-label="Restart journey"
                  onClick={handleRestart}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] text-white transition-colors duration-300 hover:bg-[#F47B20]"
                >
                  <RotateCcw size={17} />
                </button>
              ) : (
                <button
                  type="button"
                  aria-label="Next station"
                  disabled={!isReady}
                  onClick={handleNext}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] text-white transition-colors duration-300 hover:bg-[#F47B20] disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowRight size={17} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ==================== TECHNICAL FOOTER ==================== */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#D6C3A6] pt-4">
          <span className="text-[9px] tracking-[0.16em] text-[#75634B] sm:text-[10px]">
            FIG. 06 / THE PROFESSIONAL EXPRESS
          </span>

          <span className="text-[9px] font-medium tracking-[0.16em] text-[#B95B20] sm:text-[10px]">
            BEGIN · DEVELOP · EVOLVE
          </span>
        </div>
      </div>
    </section>
  );
}
