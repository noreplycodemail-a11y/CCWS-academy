import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowUpRight,
  Monitor,
  Atom,
  Layers3,
  Server,
  Code2,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ============================================
// CAREER DATA
// ============================================

const careers = [
  {
    id: "frontend",
    number: "01",
    title: "Frontend",
    subtitle: "Developer",
    icon: Monitor,
    description:
      "Create responsive, interactive and visually engaging user interfaces for modern web applications.",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "React.js",
      "Responsive Design",
    ],
  },
  {
    id: "react",
    number: "02",
    title: "React",
    subtitle: "Developer",
    icon: Atom,
    description:
      "Build scalable and dynamic applications using reusable React components and modern frontend technologies.",
    skills: [
      "React Hooks",
      "State Management",
      "React Router",
      "API Integration",
    ],
  },
  {
    id: "mern",
    number: "03",
    title: "MERN Stack",
    subtitle: "Developer",
    icon: Layers3,
    description:
      "Build complete web applications by connecting powerful frontend experiences with backend systems and databases.",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
    ],
  },
  {
    id: "backend",
    number: "04",
    title: "Backend",
    subtitle: "Developer",
    icon: Server,
    description:
      "Develop secure APIs, reliable server-side applications and efficient database systems.",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
    ],
  },
  {
    id: "fullstack",
    number: "05",
    title: "Full Stack",
    subtitle: "Developer",
    icon: Code2,
    description:
      "Create end-to-end digital solutions across frontend, backend, database integration and deployment.",
    skills: [
      "Frontend Development",
      "Backend Development",
      "Database Integration",
      "Deployment",
    ],
  },
];

// ============================================
// CAREER ILLUSTRATIONS
// ============================================

function CareerIllustration({ career }) {
  const Icon = career.icon;

  return (
    <div className="relative flex h-[90px] w-full items-center justify-center">

      {/* FRONTEND DEVELOPER */}

      {career.id === "frontend" && (
        <div className="relative w-[115px]">

          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg bg-[#D9CABC]" />

          <div className="relative overflow-hidden rounded-lg border border-[#D9CABC] bg-white shadow-md">

            <div className="flex items-center gap-1 bg-[#141414] px-2 py-2">
              <span className="size-1.5 rounded-full bg-orange-500" />
              <span className="size-1.5 rounded-full bg-neutral-500" />
              <span className="size-1.5 rounded-full bg-neutral-500" />
            </div>

            <div className="space-y-2 p-2">

              <div className="rounded bg-[#F97316] p-2">
                <div className="mb-1 h-1.5 w-12 rounded bg-white" />
                <div className="h-1 w-8 rounded bg-white/60" />
              </div>

              <div className="grid grid-cols-3 gap-1">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="h-6 rounded-sm bg-[#E7DDD2]"
                  />
                ))}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* REACT DEVELOPER */}

      {career.id === "react" && (
        <div className="relative flex size-[110px] items-center justify-center rounded-full border border-[#E5D8CB] bg-[#F5F1EC]">

          <Atom
            size={76}
            strokeWidth={1.2}
            className="text-[#F97316]"
          />

          <div className="absolute right-2 top-5 size-2 rounded-full bg-[#141414]" />

          <div className="absolute bottom-3 left-4 size-2 rounded-full bg-[#F97316]" />

        </div>
      )}

      {/* MERN STACK DEVELOPER */}

      {career.id === "mern" && (
        <svg
          viewBox="0 0 150 145"
          className="h-[130px] w-full max-w-[145px]"
          aria-hidden="true"
        >
          {[
            { name: "Node.js", y: 105, color: "#F97316" },
            { name: "React.js", y: 78, color: "#404040" },
            { name: "Express.js", y: 51, color: "#F97316" },
            { name: "MongoDB", y: 24, color: "#404040" },
          ].map((item) => (
            <g key={item.name}>

              <path
                d={`M15 ${item.y}
                    L75 ${item.y - 20}
                    L135 ${item.y}
                    L75 ${item.y + 20} Z`}
                fill={item.color}
                stroke="#F97316"
                strokeWidth="0.7"
              />

              <path
                d={`M15 ${item.y}
                    V${item.y + 7}
                    L75 ${item.y + 27}
                    V${item.y + 20} Z`}
                fill="#303030"
              />

              <path
                d={`M75 ${item.y + 20}
                    L135 ${item.y}
                    V${item.y + 7}
                    L75 ${item.y + 27} Z`}
                fill="#202020"
              />

              <text
                x="75"
                y={item.y + 3}
                fontSize="10"
                fontWeight="600"
                textAnchor="middle"
                fill="white"
              >
                {item.name}
              </text>

            </g>
          ))}
        </svg>
      )}

      {/* BACKEND DEVELOPER */}

      {career.id === "backend" && (
        <div className="relative w-[110px] space-y-2">

          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg bg-[#D8C9BA]" />

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="relative flex h-8 items-center gap-2 rounded-md bg-[#141414] px-3 shadow-sm"
            >
              <span className="size-2 rounded-full bg-[#F97316]" />

              <span className="size-1.5 rounded-full bg-neutral-500" />

              <span className="ml-auto h-1 w-9 rounded-full bg-neutral-600" />
            </div>
          ))}

        </div>
      )}

      {/* FULL STACK DEVELOPER */}

      {career.id === "fullstack" && (
        <div className="flex w-[120px] flex-col items-center">

          <div className="relative flex h-[78px] w-full items-center justify-center rounded-lg border-[6px] border-[#141414] bg-[#292929] shadow-[5px_5px_0_#D8C9BA]">

            <Code2
              size={43}
              strokeWidth={1.5}
              className="text-[#F97316]"
            />

          </div>

          <div className="h-4 w-4 bg-[#404040]" />

          <div className="h-1.5 w-14 rounded-full bg-[#141414]" />

        </div>
      )}

      {![
        "frontend",
        "react",
        "mern",
        "backend",
        "fullstack",
      ].includes(career.id) && (
        <Icon size={65} className="text-orange-500" />
      )}

    </div>
  );
}

// ============================================
// INDIVIDUAL CAREER DOOR
// ============================================

function CareerDoor({ career, active, onSelect }) {
  const featured = career.id === "mern";

  return (
    <button
      type="button"
      data-career-door
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`Explore ${career.title} Developer`}
      className="group relative flex w-full min-w-0 cursor-pointer snap-center flex-col items-center text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
    >

      {/* DOOR NUMBER */}

      <div
        className={`mb-3 flex w-full items-center gap-2 text-xs font-medium ${
          active || featured
            ? "text-[#EA580C]"
            : "text-[#A18C79]"
        }`}
      >
        {career.number}

        <span className="h-px w-6 bg-current opacity-50" />
      </div>

      {/* 3D DOOR SCENE */}

      <div
        className={`relative w-full overflow-visible
          [perspective:1400px]
          [perspective-origin:50%_50%]
          [transform-style:preserve-3d]
          ${
            featured
              ? "h-[235px] xl:h-[250px]"
              : "h-[200px] xl:h-[218px]"
          }`}
      >

        {/* FLOOR SHADOW */}

        <div
          data-door-shadow
          className={`pointer-events-none absolute -bottom-3 -left-[10%] h-6 w-[120%] rounded-[50%] blur-[7px] ${
            featured
              ? "bg-orange-500/25"
              : "bg-[#80664D]/25"
          }`}
        />

        {/* FIXED DOOR FRAME */}

        <div
          className={`absolute inset-0 rounded-t-[100px] p-[8px] pb-0
            shadow-[4px_5px_0_rgba(141,116,92,0.15)]
            transition-colors duration-500
            motion-reduce:transition-none
            group-hover:bg-[#F97316]
            ${
              featured || active
                ? "bg-[#F97316]"
                : "bg-[#CDBDAD]"
            }`}
        >

          {/* INNER ARCHITECTURAL SPACE */}

          <div
            className={`relative h-full w-full overflow-hidden rounded-t-[92px] ${
              featured
                ? "bg-[#141414] shadow-[inset_8px_8px_18px_rgba(0,0,0,0.5)]"
                : "bg-white shadow-[inset_8px_7px_14px_rgba(125,98,74,0.18)]"
            }`}
          >

            {/* INTERIOR DECORATIVE ARCH */}

            <div
              className={`pointer-events-none absolute inset-3 rounded-t-[80px] border ${
                featured
                  ? "border-white/10"
                  : "border-[#E8DED4]"
              }`}
            />

            {/* INTERIOR CONTENT */}

            <div
              data-door-interior
              className="relative flex h-full flex-col items-center justify-center px-2 pb-3 pt-4 text-center"
            >

              <div
                data-featured-art={
                  featured ? "true" : undefined
                }
                className="w-full"
              >
                <div className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
                  <CareerIllustration career={career} />
                </div>
              </div>

              <span
                className={`mb-2 mt-3 text-[7px] font-semibold tracking-[0.12em] ${
                  featured
                    ? "text-[#F97316]"
                    : "text-[#A38C76]"
                }`}
              >
                {featured
                  ? "BUILD IT ALL"
                  : "YOUR NEXT CHAPTER"}
              </span>

              <span
                className={`text-[15px] font-semibold leading-tight xl:text-[18px] ${
                  featured
                    ? "text-white"
                    : "text-[#141414]"
                }`}
              >
                {career.title}
              </span>

              <span
                className={`mt-1 text-[11px] ${
                  featured
                    ? "text-neutral-300"
                    : "text-neutral-500"
                }`}
              >
                {career.subtitle}
              </span>

            </div>
          </div>
        </div>

        {/* =====================================
            ACTUAL 3D ROTATING DOOR
        ====================================== */}

        <div
          data-door-leaf
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[8px] bottom-0 top-[8px] z-10 origin-left
            [transform-style:preserve-3d]
            [will-change:transform]"
        >

          {/* FRONT FACE */}

          <div
            className={`absolute inset-0 rounded-t-[92px] border border-black/10
              [backface-visibility:hidden]
              [transform:translateZ(1px)]
              shadow-[inset_3px_0_5px_rgba(255,255,255,0.08)]
              ${
                featured
                  ? "bg-linear-to-r from-[#D65C0B] via-[#F97316] to-[#E9670D]"
                  : "bg-linear-to-r from-[#202020] via-[#353535] to-[#222222]"
              }`}
          >

            {/* DECORATIVE DOOR PANELS */}

            <div className="absolute inset-[9px] rounded-t-[85px] border border-white/20" />

            <div className="absolute inset-[15px] rounded-t-[78px] border border-white/10" />

            {/* DOOR NUMBER */}

            <div className="absolute left-1/2 top-[35%] flex -translate-x-1/2 flex-col items-center gap-2">

              <span
                className={`text-[40px] font-medium leading-none ${
                  featured
                    ? "text-[#141414]"
                    : "text-[#F97316]"
                }`}
              >
                {career.number}
              </span>

              <span
                className={`text-[7px] tracking-[0.14em] ${
                  featured
                    ? "text-[#572B0C]"
                    : "text-neutral-400"
                }`}
              >
                OPPORTUNITY
              </span>

            </div>

            {/* METALLIC HANDLE */}

            <div
              className={`absolute right-3 top-[60%] h-8 w-[5px] rounded-full
                shadow-[2px_2px_4px_rgba(0,0,0,0.35)]
                ${
                  featured
                    ? "bg-linear-to-r from-black via-neutral-600 to-black"
                    : "bg-linear-to-r from-[#8D7B69] via-[#E4D8CA] to-[#9F8A74]"
                }`}
            >
              <div className="absolute -inset-[3px] rounded-sm border border-white/15" />
            </div>

            <div className="absolute bottom-6 left-[35%] h-px w-[30%] bg-white/20" />

          </div>

          {/* BACK FACE */}

          <div
            className={`absolute inset-0 rounded-t-[92px] border border-black/10
              [backface-visibility:hidden]
              [transform:rotateY(180deg)_translateZ(1px)]
              ${
                featured
                  ? "bg-linear-to-r from-[#B94A08] to-[#E76A15]"
                  : "bg-linear-to-r from-[#202020] to-[#393939]"
              }`}
          >

            <div className="absolute inset-[9px] rounded-t-[85px] border border-white/20" />

            <div className="absolute inset-[15px] rounded-t-[78px] border border-white/10" />

            <div
              className={`absolute left-3 top-[60%] h-8 w-[5px] rounded-full shadow-md ${
                featured
                  ? "bg-[#292929]"
                  : "bg-[#C9B9A9]"
              }`}
            />

          </div>
        </div>
      </div>

      {/* CAREER LABEL */}

      <div
        data-door-label
        className={`mt-3 flex w-full items-center justify-between gap-2 border-t py-2 transition-colors duration-300 group-hover:border-orange-500 motion-reduce:transition-none ${
          active
            ? "border-[#F97316]"
            : "border-[#DCD0C3]"
        }`}
      >

        <div>

          <span
            className={`block text-[15px] font-semibold leading-tight xl:text-[18px] group-hover:text-[#EA580C] ${
              active
                ? "text-[#EA580C]"
                : "text-[#141414]"
            }`}
          >
            {career.title}
          </span>

          <span className="mt-1 block text-xs text-neutral-500">
            {career.subtitle}
          </span>

        </div>

        <ArrowUpRight
          size={18}
          strokeWidth={1.5}
          className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-orange-500 motion-reduce:transition-none ${
            active
              ? "text-[#EA580C]"
              : "text-[#A18C79]"
          }`}
        />

      </div>
    </button>
  );
}

// ============================================
// MAIN CAREER SECTION
// ============================================

export default function MERNCareer() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const detailsRef = useRef(null);

  const [activeCareer, setActiveCareer] = useState(2);

  const selectedCareer = careers[activeCareer];

  // ==========================================
  // GSAP SCROLL ANIMATION
  // ==========================================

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

        const select = gsap.utils.selector(section);

        const headings = select("[data-career-heading]");
        const doors = select("[data-career-door]");
        const leaves = select("[data-door-leaf]");
        const interiors = select("[data-door-interior]");
        const shadows = select("[data-door-shadow]");
        const labels = select("[data-door-label]");

        // REDUCED MOTION

        if (reduced) {
          gsap.set(leaves, {
            rotateY: -100,
          });

          return;
        }

        // INITIAL STATES

        gsap.set(headings, {
          opacity: 0,
          y: 25,
        });

        gsap.set(doors, {
          opacity: 0,
          y: 40,
        });

        gsap.set(leaves, {
          rotateY: 0,
          transformOrigin: "left center",
        });

        gsap.set(interiors, {
          opacity: 0,
          y: 18,
          scale: 0.92,
        });

        gsap.set(shadows, {
          scaleX: 0.65,
          opacity: 0.3,
        });

        gsap.set(labels, {
          opacity: 0,
          y: 12,
        });

        // HEADING ANIMATION

        gsap.to(headings, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",

          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });

        // MASTER REPLAYABLE DOOR TIMELINE

        const timeline = gsap.timeline({
          paused: true,
        });

        // PHASE 1: CLOSED DOORS RISE

        timeline.to(
          doors,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
          },
          0
        );

        // PHASE 2: SEQUENTIAL DOOR OPENING (1.4s per door, 0.45s stagger)

        leaves.forEach((leaf, index) => {
          const startTime = 0.25 + index * 0.45;

          // ACTUAL 3D HINGE ROTATION

          timeline.to(
            leaf,
            {
              rotateY: -100,
              duration: 1.4,
              ease: "power2.inOut",
            },
            startTime
          );

          // FLOOR SHADOW

          timeline.to(
            shadows[index],
            {
              scaleX: 1.1,
              opacity: 0.7,
              duration: 1.4,
              ease: "power2.inOut",
            },
            startTime
          );

          // INTERIOR CONTENT REVEAL

          timeline.to(
            interiors[index],
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.85,
              ease: "power3.out",
            },
            startTime + 0.45
          );

          // CAREER LABEL REVEAL

          timeline.to(
            labels[index],
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
            },
            startTime + 0.75
          );
        });

        const trigger = ScrollTrigger.create({
          trigger: stageRef.current,
          start: "top 85%",
          end: "bottom 15%",
          onEnter: () => timeline.timeScale(1).restart(),
          onEnterBack: () => timeline.timeScale(1).restart(),
          onLeave: () => timeline.timeScale(4).reverse(),
          onLeaveBack: () => timeline.timeScale(4).reverse(),
        });

        return () => {
          trigger.kill();
          timeline.kill();
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  // ==========================================
  // CAREER DETAILS ANIMATION
  // ==========================================

  useLayoutEffect(() => {
    if (!detailsRef.current) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-career-detail]",
        {
          opacity: 0,
          y: 12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: "power2.out",
          overwrite: "auto",
        }
      );
    }, detailsRef);

    return () => ctx.revert();
  }, [activeCareer]);

  return (
    <section
      ref={sectionRef}
      id="mern-career"
      className="relative overflow-hidden bg-white py-8 lg:py-10"
    >

      <div className="mx-auto w-[92%] max-w-[1600px]">

        {/* TOP EYEBROW */}

        <div
          data-career-heading
          className="flex items-center justify-between gap-4 border-b border-[#E5DED6] pb-4"
        >

          <div className="flex items-center gap-3">

            <span className="h-[2px] w-7 shrink-0 bg-[#F97316]" />

            <span className="text-[10px] font-semibold tracking-[0.16em] text-[#EA580C] sm:text-xs">
              OPEN THE NEXT CHAPTER
            </span>

          </div>

          <span className="text-right text-[10px] tracking-widest text-neutral-500 sm:text-xs">
            06 / CAREER OPPORTUNITIES
          </span>

        </div>

        {/* SECTION HEADING */}

        <div className="mx-auto mb-5 mt-5 max-w-4xl text-center">

          <h2
            data-career-heading
            className="text-[clamp(28px,3vw,46px)] font-semibold leading-[1.08] tracking-[-0.04em] text-[#141414]"
          >
            Your Skills Open Doors.

            <span className="block text-[#EA580C]">
              Step Into Your Future.
            </span>
          </h2>

          <p
            data-career-heading
            className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-neutral-500"
          >
            One powerful technology stack. Multiple
            professional possibilities. Discover where
            your MERN skills can take you.
          </p>

        </div>

        {/* CAREER GALLERY */}

        <div
          ref={stageRef}
          className="relative isolate rounded-lg border border-[#E8DED4] bg-[#F5F1EC] px-3 pb-3 pt-3.5 sm:px-5 lg:px-7"
        >

          {/* GALLERY TOP BAR */}

          <div className="relative z-20 flex items-center justify-between gap-3">

            <span className="text-[9px] font-medium tracking-[0.16em] text-[#948373] sm:text-[10px]">
              THE CAREER GALLERY
            </span>

          </div>

          {/* ARCHITECTURAL FLOOR */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[56px] -z-10 h-[95px] border-t border-[#DED2C6] bg-linear-to-b from-[#E4D9CE] via-[#EEE6DE] to-[#F5F1EC]"
          />

          {/* FIVE ARCHITECTURAL DOORS */}

          <div className="relative snap-x snap-proximity overflow-x-auto overflow-y-hidden px-6 pb-3 pt-4 [scrollbar-width:thin] [scrollbar-color:#CDBDAD_transparent] lg:overflow-visible lg:px-4 lg:pb-1">

            <div className="grid w-max grid-cols-[repeat(5,145px)] items-end gap-10 sm:grid-cols-[repeat(5,160px)] lg:w-full lg:grid-cols-5 lg:gap-[clamp(25px,3vw,55px)]">

              {careers.map((career, index) => (
                <CareerDoor
                  key={career.id}
                  career={career}
                  active={activeCareer === index}
                  onSelect={() => setActiveCareer(index)}
                />
              ))}

            </div>
          </div>

          {/* GALLERY BOTTOM STRIP */}

          <div className="relative mt-2 flex items-center justify-between gap-3 border-t border-[#DED2C6] pt-2.5 text-[9px] tracking-[0.12em] text-[#948373]">

            <span>01 — 05</span>

            <span>SELECT A DOOR TO EXPLORE</span>

          </div>
        </div>

        {/* DYNAMIC CAREER DETAILS */}

        <div
          ref={detailsRef}
          aria-live="polite"
          className="mt-5 grid items-center gap-5 border-b border-[#E5DED6] pb-5 md:grid-cols-[1.1fr_1fr] lg:gap-10"
        >

          <div>

            <span
              data-career-detail
              className="text-[10px] font-semibold tracking-[0.18em] text-[#EA580C]"
            >
              CAREER PATH / {selectedCareer.number}
            </span>

            <h3
              data-career-detail
              className="mt-2 text-2xl font-semibold tracking-tight text-[#141414] lg:text-3xl"
            >
              {selectedCareer.title}{" "}
              {selectedCareer.subtitle}
            </h3>

            <p
              data-career-detail
              className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-500"
            >
              {selectedCareer.description}
            </p>

          </div>

          {/* TECHNICAL SKILLS */}

          <div>

            <span
              data-career-detail
              className="text-[10px] font-semibold tracking-[0.18em] text-neutral-500"
            >
              CORE TECHNICAL SKILLS
            </span>

            <div className="mt-3 flex flex-wrap gap-2">

              {selectedCareer.skills.map((skill) => (
                <span
                  key={skill}
                  data-career-detail
                  className="rounded-full border border-[#E2D8CE] bg-[#F5F1EC] px-4 py-2 text-xs text-neutral-700"
                >
                  {skill}
                </span>
              ))}

            </div>
          </div>
        </div>

        {/* BOTTOM DECORATIVE STRIP */}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

          <span className="text-[10px] tracking-[0.15em] text-neutral-500">
            FIVE DIRECTIONS. ONE FOUNDATION.
          </span>

          <span className="flex items-center gap-2 text-[10px] font-medium tracking-[0.15em] text-[#EA580C]">
            YOUR NEXT CHAPTER

            <ArrowUpRight size={14} />
          </span>

        </div>
      </div>
    </section>
  );
}