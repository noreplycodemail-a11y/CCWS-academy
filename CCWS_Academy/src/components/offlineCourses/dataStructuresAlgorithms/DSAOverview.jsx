
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpDown, RotateCcw } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const INITIAL_DATA = [45, 15, 65, 25, 55, 35];

const highlights = [
  {
    number: "01",
    title: "Understand",
    description:
      "Explore the fundamentals of data structures.",
  },
  {
    number: "02",
    title: "Analyze",
    description:
      "Understand different algorithmic approaches.",
  },
  {
    number: "03",
    title: "Organize",
    description:
      "Manage and structure information efficiently.",
  },
  {
    number: "04",
    title: "Optimize",
    description:
      "Develop effective solutions to complex problems.",
  },
];

// Generate actual Bubble Sort steps
function generateSortingSteps(values) {
  const array = [...values];
  const steps = [];

  for (let i = 0; i < array.length - 1; i++) {
    let swapped = false;

    for (let j = 0; j < array.length - i - 1; j++) {
      steps.push({
        values: [...array],
        active: [array[j], array[j + 1]],
        status: `COMPARING ${array[j]} AND ${array[j + 1]}`,
      });

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [
          array[j + 1],
          array[j],
        ];

        swapped = true;

        steps.push({
          values: [...array],
          active: [array[j], array[j + 1]],
          status: "SWAPPING POSITIONS",
        });
      }
    }

    if (!swapped) break;
  }

  steps.push({
    values: [...array],
    active: [],
    status: "SORTING COMPLETE",
  });

  return steps;
}

export default function DSAOverview() {
  const sectionRef = useRef(null);
  const timerRef = useRef(null);
  const sortingRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [values, setValues] = useState([...INITIAL_DATA]);
  const [active, setActive] = useState([]);
  const [status, setStatus] = useState("UNSORTED DATA");
  const [isSorting, setIsSorting] = useState(false);
  const [isSorted, setIsSorted] = useState(false);

  // Reset sorting
  function resetSorting() {
    clearTimeout(timerRef.current);

    sortingRef.current = false;

    setValues([...INITIAL_DATA]);
    setActive([]);
    setStatus("UNSORTED DATA");
    setIsSorting(false);
    setIsSorted(false);
  }

  // Run Bubble Sort
  function runSorting() {
    if (sortingRef.current) return;

    clearTimeout(timerRef.current);

    sortingRef.current = true;

    setIsSorting(true);
    setIsSorted(false);
    setValues([...INITIAL_DATA]);

    const steps = generateSortingSteps(INITIAL_DATA);

    if (reducedMotionRef.current) {
      const finalStep = steps[steps.length - 1];

      setValues(finalStep.values);
      setActive([]);
      setStatus(finalStep.status);
      setIsSorting(false);
      setIsSorted(true);

      sortingRef.current = false;
      return;
    }

    let index = 0;

    function playStep() {
      if (!sortingRef.current) return;

      const step = steps[index];

      if (!step) {
        setIsSorting(false);
        setIsSorted(true);
        sortingRef.current = false;
        return;
      }

      setValues(step.values);
      setActive(step.active);
      setStatus(step.status);

      index += 1;

      if (index === steps.length) {
        setIsSorting(false);
        setIsSorted(true);
        sortingRef.current = false;
        return;
      }

      timerRef.current = setTimeout(playStep, 550);
    }

    playStep();
  }

  // GSAP entrance animation
  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions;

        reducedMotionRef.current = reduced;

        if (reduced) return;

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .from("[data-overview-heading]", {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
          })
          .from(
            "[data-sort-platform]",
            {
              y: 30,
              opacity: 0,
              duration: 0.8,
            },
            "-=0.3"
          )
          .from(
            "[data-sort-block]",
            {
              scaleY: 0,
              opacity: 0,
              transformOrigin: "center bottom",
              duration: 0.7,
              stagger: 0.18,
            },
            "-=0.3"
          )
          .from("[data-sort-controls]", {
            opacity: 0,
            y: 10,
            duration: 0.5,
          })
          .from(
            "[data-overview-highlight]",
            {
              opacity: 0,
              y: 20,
              duration: 0.65,
              stagger: 0.12,
            },
            "-=0.2"
          );

        return () => timeline.kill();
      },
      section
    );

    return () => mm.revert();
  }, []);

  // Cleanup sorting animation
  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      sortingRef.current = false;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-7 lg:py-9"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">

        {/* Section Labels */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6CBB9] pb-3">
          <span className="text-[10px] font-medium tracking-[0.2em] text-[#F47B20] sm:text-xs">
            FROM CHAOS TO STRUCTURE
          </span>

          <span className="text-[10px] tracking-[0.15em] text-neutral-500 sm:text-xs">
            03 / COURSE OVERVIEW
          </span>
        </div>

        {/* Heading */}
        <div className="mx-auto mb-5 mt-5 max-w-3xl text-center">
          <h2
            data-overview-heading
            className="text-3xl font-semibold leading-[1.12] tracking-tight text-[#171717] sm:text-4xl lg:text-5xl"
          >
            Understand the Data.
            <br />
            <span className="text-[#F47B20]">
              Discover the Logic.
            </span>
          </h2>

          <p
            data-overview-heading
            className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-neutral-500 sm:text-base"
          >
            Build a strong foundation in data structures,
            algorithmic thinking and efficient problem solving.
          </p>
        </div>

        {/* Sorting Laboratory */}
        <div className="relative overflow-hidden rounded-2xl border border-[#D6CBB9] bg-[#F3F0E8] px-4 pb-4 pt-4 sm:px-8">

          {/* Technical Grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(#D6CBB9 1px, transparent 1px), linear-gradient(90deg, #D6CBB9 1px, transparent 1px)",
              backgroundSize: "30px 30px",
            }}
          />

          {/* Technical Labels */}
          <div className="relative flex justify-between gap-3 text-[9px] tracking-[0.15em] text-[#927B5D] sm:text-[11px]">
            <span>SORTING EXPERIMENT / 001</span>
            <span>BUBBLE SORT</span>
          </div>

          {/* Architectural Visualization */}
          <div className="relative mx-auto max-w-[900px]">
            <svg
              viewBox="0 0 760 320"
              className="h-auto w-full overflow-visible"
              role="img"
              aria-label={`Bubble sort visualization: ${values.join(", ")}`}
            >
              <defs>
                <linearGradient
                  id="dsa-sort-material"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#F5E8D2" />
                  <stop offset="55%" stopColor="#DCC8A9" />
                  <stop offset="100%" stopColor="#B29A76" />
                </linearGradient>

                <linearGradient
                  id="dsa-sort-orange"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFB477" />
                  <stop offset="100%" stopColor="#F47B20" />
                </linearGradient>

                <filter id="dsa-sort-shadow">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
              </defs>

              {/* Foundation */}
              <g data-sort-platform>
                <ellipse
                  cx="380"
                  cy="282"
                  rx="305"
                  ry="22"
                  fill="#8E7758"
                  opacity="0.25"
                  filter="url(#dsa-sort-shadow)"
                />

                {/* Front Surface */}
                <path
                  d="M55 250H630L705 202V228L630 276H55Z"
                  fill="#A58C6C"
                />

                {/* Side Surface */}
                <path
                  d="M630 250L705 202V228L630 276Z"
                  fill="#8E7758"
                />

                {/* Top Surface */}
                <path
                  d="M55 250L130 202H705L630 250Z"
                  fill="#E4D3B7"
                  stroke="#F8EBD5"
                />

                <path
                  d="M65 249H629"
                  stroke="#F8EBD5"
                  strokeWidth="1.5"
                />
              </g>

              {/* Stable Data Blocks */}
              {INITIAL_DATA.map((value) => {
                const index = values.indexOf(value);
                const height = value * 2.7;
                const isActive = active.includes(value);

                return (
                  <g
                    key={value}
                    style={{
                      transform: `translate(${105 + index * 88}px, 237px)`,
                      transition: reducedMotionRef.current
                        ? "none"
                        : "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <g data-sort-block>

                      {/* Front Surface */}
                      <rect
                        x="0"
                        y={-height}
                        width="54"
                        height={height}
                        fill={
                          isActive
                            ? "url(#dsa-sort-orange)"
                            : "url(#dsa-sort-material)"
                        }
                      />

                      {/* Top Surface */}
                      <path
                        d={`M0 ${-height}
                            L22 ${-height - 16}
                            H76
                            L54 ${-height}Z`}
                        fill={
                          isActive ? "#FFB477" : "#F8ECD8"
                        }
                      />

                      {/* Right Surface */}
                      <path
                        d={`M54 ${-height}
                            L76 ${-height - 16}
                            V-16
                            L54 0Z`}
                        fill={
                          isActive ? "#BF5819" : "#A58C6C"
                        }
                      />

                      {/* Edge Highlight */}
                      <path
                        d={`M1 ${-height + 1}H53`}
                        stroke="#FFF1DB"
                        strokeWidth="1"
                      />

                      {/* Data Value */}
                      <text
                        x="27"
                        y={-height + 23}
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="600"
                        fill={
                          isActive ? "#FFFFFF" : "#75634B"
                        }
                      >
                        {value}
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Fixed Array Index Labels */}
              {INITIAL_DATA.map((_, index) => (
                <text
                  key={index}
                  x={132 + index * 88}
                  y="265"
                  fontSize="9"
                  textAnchor="middle"
                  fill="#F5E8D2"
                >
                  INDEX {index}
                </text>
              ))}
            </svg>
          </div>

          {/* Status and Controls */}
          <div
            data-sort-controls
            className="relative flex flex-col items-center gap-4"
          >
            <div
              role="status"
              aria-live="polite"
              className="flex min-h-10 w-full max-w-[320px] items-center justify-center gap-3 bg-[#171717] px-4 py-3"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F47B20]" />

              <span className="text-center font-mono text-[10px] tracking-wider text-[#F5B17A] sm:text-xs">
                {status}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetSorting}
                className="flex items-center gap-2 rounded-full border border-[#B29A76] px-5 py-2.5 text-xs font-medium text-[#75634B] transition-colors hover:bg-[#E4D3B7]"
              >
                <RotateCcw size={14} />
                Reset
              </button>

              <button
                type="button"
                onClick={runSorting}
                disabled={isSorting}
                className="flex items-center gap-2 rounded-full bg-[#171717] px-6 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#F47B20] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <ArrowUpDown size={15} />

                {isSorting
                  ? "Sorting..."
                  : isSorted
                    ? "Replay Sorting"
                    : "Run Sorting Algorithm"}
              </button>
            </div>
          </div>
        </div>

        {/* Course Overview Content */}
        <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {highlights.map((item) => (
            <div
              key={item.number}
              data-overview-highlight
              className="group border-t border-[#D6CBB9] pt-4 transition-colors hover:border-[#F47B20]"
            >
              <span className="text-xs tracking-widest text-[#F47B20]">
                {item.number} /
              </span>

              <h3 className="mt-2 text-lg font-semibold text-[#171717] transition-colors group-hover:text-[#F47B20] sm:text-xl">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
