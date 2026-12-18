
import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectPreview from "./ProjectPreview";

// Project Images
import abhikram from "../../assets/images/Abhikarm Architect.webp";
import united from "../../assets/images/United Infracity Pvt. Ltd..webp";
import perfectAir from "../../assets/images/Perfect Air Solution.webp";
import gcaaa from "../../assets/images/academy-project-gcaaa-sanitized.webp";
import python from "../../assets/images/academy-project-python-sanitized.webp";
import itpi from "../../assets/images/ITPI_Sports.webp";
// Full Website Screenshots
import abhikramFull from "../../assets/images/full-projects/abhikarm-frontend.onrender.com_.png";

import unitedFull from "../../assets/images/full-projects/united-infracity.vercel.app_.png";

import itpiFull from "../../assets/images/full-projects/itpi-sports-frontend-fodq.vercel.app_.png";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: "Abhikram Architect",
    category: "Architecture Website",
    image: abhikram,
    fullImage: abhikramFull,
  },
  {
    id: 2,
    name: "United Infracity Pvt. Ltd.",
    category: "Real Estate Website",
    image: united,
    fullImage: unitedFull,
  },
  {
    id: 3,
    name: "Perfect Air Solution",
    category: "Corporate Website",
    image: perfectAir,
    fullImage: null,
  },
  {
    id: 4,
    name: "GCAAA Admin Panel",
    category: "Full Stack Development",
    image: gcaaa,
    fullImage: null,
  },
  {
    id: 5,
    name: "Python Application",
    category: "Software Development",
    image: python,
    fullImage: null,
  },
  {
    id: 6,
    name: "ITPI Sports",
    category: "Sports Website",
    image: itpi,
    fullImage: itpiFull,
  },
];

const totalProjects = projects.length;

const getOffset = (index, activeIndex) => {
  let offset =
    (index - activeIndex + totalProjects) %
    totalProjects;

  if (offset > totalProjects / 2) {
    offset -= totalProjects;
  }

  return offset;
};

const ProjectsShowcase = () => {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const infoRef = useRef(null);
  const touchStartRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] =
    useState(false);

  const activeProject = projects[activeIndex];

  // Next Project
  const nextProject = useCallback(() => {
    setActiveIndex(
      (prev) => (prev + 1) % totalProjects
    );
  }, []);

  // Previous Project
  const previousProject = useCallback(() => {
    setActiveIndex(
      (prev) =>
        (prev - 1 + totalProjects) % totalProjects
    );
  }, []);

  // Reduced Motion Preference
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setReducedMotion(media.matches);
    };

    updatePreference();

    media.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      media.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  // Section Visibility
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Automatic Slider
  useEffect(() => {
    if (
      !isVisible ||
      isHovered ||
      hasFocus ||
      isPaused ||
      reducedMotion
    ) {
      return;
    }

    const timer = window.setInterval(
      nextProject,
      4500
    );

    return () => window.clearInterval(timer);
  }, [
    activeIndex,
    isVisible,
    isHovered,
    hasFocus,
    isPaused,
    reducedMotion,
    nextProject,
  ]);

  // Section Entrance Animation
  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        tl.from(".project-heading", {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
        });

        tl.from(
          ".project-screen-inner",
          {
            y: 55,
            scale: 0.88,
            opacity: 0,
            duration: 0.85,
            stagger: {
              each: 0.08,
              from: "center",
            },
            clearProps: "transform,opacity",
          },
          "-=0.35"
        );

        tl.from(
          ".project-controls",
          {
            y: 15,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.3"
        );
      },
      section
    );

    return () => mm.revert();
  }, []);

  // Project Name Animation
  useLayoutEffect(() => {
    if (!infoRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-info-text",
        {
          y: 14,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, infoRef.current);

    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  // 3D Project Positions
  const getProjectStyle = (index) => {
    const offset = getOffset(index, activeIndex);
    const distance = Math.abs(offset);

    const positions = {
      0: {
        x: "0%",
        scale: 1,
        rotate: 0,
        opacity: 1,
        brightness: 1,
      },
      1: {
        x: `${offset * 47}%`,
        scale: 0.76,
        rotate: offset * -18,
        opacity: 0.9,
        brightness: 0.82,
      },
      2: {
        x: `${offset * 38}%`,
        scale: 0.58,
        rotate: offset * -12,
        opacity: 0.75,
        brightness: 0.72,
      },
      3: {
        x: `${offset * 28}%`,
        scale: 0.4,
        rotate: 0,
        opacity: 0,
        brightness: 0.4,
      },
    };
    const position = positions[distance];

    return {
      transform: `
        translate(-50%, -50%)
        translateX(${position.x})
        rotateY(${position.rotate}deg)
        scale(${position.scale})
      `,
      opacity: position.opacity,
      zIndex: 20 - distance * 5,
      filter: `brightness(${position.brightness})`,
      pointerEvents:
        distance > 2 ? "none" : "auto",
      visibility:
        distance > 2 ? "hidden" : "visible",
    };
  };

  // Mobile Swipe
  const handleTouchStart = (event) => {
    touchStartRef.current =
      event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartRef.current === null) return;

    const touchEnd =
      event.changedTouches[0].clientX;

    const difference =
      touchStartRef.current - touchEnd;

    if (difference > 45) {
      nextProject();
    } else if (difference < -45) {
      previousProject();
    }

    touchStartRef.current = null;
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative isolate w-full overflow-hidden bg-[#141414] px-4 py-12 text-white md:px-8 md:py-14 lg:py-16"
    >
      {/* Subtle Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[55%] -z-10 h-[380px] w-[90%] max-w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316]/[0.055] blur-[100px]"
      />

      <div className="relative mx-auto w-full max-w-[1280px]">

        {/* Section Heading */}
        <div className="relative z-30 text-center">

          <div className="project-heading mb-4 flex items-center justify-center gap-3">

            <span className="h-px w-7 bg-[#F97316]/70 md:w-10" />

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316] md:text-[13px]">
              From Learning to Building
            </span>

            <span className="h-px w-7 bg-[#F97316]/70 md:w-10" />

          </div>

          <h2 className="project-heading text-[clamp(32px,4vw,56px)] font-extrabold leading-[1.2] tracking-[-0.045em]">

            Real Skills.{" "}

            <span className="text-[#F97316]">
              Real Projects.
            </span>

          </h2>

          <p className="project-heading mx-auto mt-4 max-w-[680px] text-[15px] leading-relaxed text-[#B5B5B5] md:text-[18px]">

            Transform your knowledge into real-world
            digital experiences through practical
            development.

          </p>
        </div>

        {/* Project Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setHasFocus(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(
                event.relatedTarget
              )
            ) {
              setHasFocus(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              previousProject();
            }

            if (event.key === "ArrowRight") {
              event.preventDefault();
              nextProject();
            }
          }}
          className="relative mt-5"
        >

          {/* 3D Stage */}
          <div
            ref={stageRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative h-[240px] touch-pan-y sm:h-[320px] md:h-[370px] lg:h-[390px]"
            style={{
              perspective: "1400px",
            }}
          >

            {/* Decorative Orbit Line */}
            <svg
              viewBox="0 0 1280 380"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <ellipse
                cx="640"
                cy="190"
                rx="600"
                ry="120"
                fill="none"
                stroke="#F97316"
                strokeWidth="1"
                strokeOpacity="0.25"
                strokeDasharray="5 9"
              />
            </svg>

            {/* Project Screens */}
            {projects.map((project, index) => {
              const isActive =
                index === activeIndex;

              const distance = Math.abs(
                getOffset(index, activeIndex)
              );

              return (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Show ${project.name}`}
                  aria-current={
                    isActive ? "true" : undefined
                  }
                  aria-hidden={
                    distance > 2 ? true : undefined
                  }
                  tabIndex={distance > 2 ? -1 : 0}
                  onClick={() =>
                    setActiveIndex(index)
                  }
                  style={getProjectStyle(index)}
                  className="absolute left-1/2 top-1/2 w-[48%] max-w-[610px] cursor-pointer rounded-xl text-left transition-[transform,opacity,filter] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316] motion-reduce:transition-none sm:w-[48%] lg:w-[48%]"
                >

                  <div
                    className={`project-screen-inner overflow-hidden rounded-xl border bg-[#222222] p-[5px] transition-colors duration-500 ${isActive
                        ? "border-[#F97316]/80 shadow-[0_20px_65px_rgba(0,0,0,0.45)]"
                        : "border-white/15"
                      }`}
                  >

                    {/* Browser Frame */}
                    <div className="flex h-7 items-center justify-between rounded-t-lg bg-[#202020] px-3 md:h-8">

                      <div className="flex items-center gap-[5px]">

                        <span className="h-[6px] w-[6px] rounded-full bg-[#F97316]" />

                        <span className="h-[6px] w-[6px] rounded-full bg-white/25" />

                        <span className="h-[6px] w-[6px] rounded-full bg-white/25" />

                      </div>

                      <div className="h-[5px] w-[28%] rounded-full bg-white/10" />

                      <span className="w-7" />

                    </div>

                    {/* Project Screenshot */}
                    {/* Project Screenshot with Hover Preview */}
                    <ProjectPreview
                      project={project}
                      isActive={isActive}
                      reducedMotion={reducedMotion}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Project Details and Navigation */}
          <div className="project-controls relative z-30 mx-auto flex max-w-[760px] items-center justify-between gap-3">

            {/* Previous Button */}
            <button
              type="button"
              onClick={previousProject}
              aria-label="Previous project"
              className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316] md:h-14 md:w-14"
            >
              <ArrowLeft
                size={22}
                strokeWidth={1.7}
                className="transition-transform group-hover:-translate-x-1"
              />
            </button>

            {/* Active Project Information */}
            <div
              ref={infoRef}
              aria-live={
                isPaused || hasFocus
                  ? "polite"
                  : "off"
              }
              className="min-w-0 flex-1 text-center"
            >

              <h3 className="project-info-text text-[19px] font-extrabold leading-tight tracking-[-0.025em] text-white md:text-[28px]">

                {activeProject.name}

              </h3>

              <div className="project-info-text mt-2 flex flex-wrap items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F97316] md:text-[12px]">

                <span>
                  {String(activeIndex + 1).padStart(
                    2,
                    "0"
                  )}
                  {" / "}
                  {String(totalProjects).padStart(
                    2,
                    "0"
                  )}
                </span>

                <span className="h-px w-4 bg-[#F97316]/60" />

                <span>
                  {activeProject.category}
                </span>

              </div>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={nextProject}
              aria-label="Next project"
              className="group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316] md:h-14 md:w-14"
            >
              <ArrowRight
                size={22}
                strokeWidth={1.7}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

          </div>

          {/* Slider Progress */}
          <div className="project-controls mt-5 flex items-center justify-center gap-3">

            <div className="flex items-center gap-2">

              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() =>
                    setActiveIndex(index)
                  }
                  aria-label={`Go to project ${index + 1}`}
                  aria-current={
                    activeIndex === index
                      ? "true"
                      : undefined
                  }
                  className="flex h-6 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                >

                  <span
                    className={`block h-[3px] rounded-full transition-all duration-500 ${activeIndex === index
                        ? "w-9 bg-[#F97316]"
                        : "w-4 bg-white/20 hover:bg-white/50"
                      }`}
                  />

                </button>
              ))}

            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() =>
                  setIsPaused((prev) => !prev)
                }
                aria-label={
                  isPaused
                    ? "Play automatic slideshow"
                    : "Pause automatic slideshow"
                }
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/60 transition-colors hover:text-[#F97316]"
              >
                {isPaused ? (
                  <Play size={13} />
                ) : (
                  <Pause size={13} />
                )}
              </button>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsShowcase;
