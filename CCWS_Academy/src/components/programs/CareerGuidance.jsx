
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "@fontsource-variable/plus-jakarta-sans";

import discoverImage from "../../assets/images/dicover.jpg";
import chooseImage from "../../assets/images/choose.jpg";
import growImage from "../../assets/images/grow.jpg";

gsap.registerPlugin(ScrollTrigger);

const guidanceData = [
  {
    number: "01",
    title: "Discover.",
    description:
      "Explore your interests, understand your potential and identify the skills you want to develop.",
    label: "Understand Your Potential",
    image: discoverImage,
    alt: "Student exploring learning opportunities",
  },
  {
    number: "02",
    title: "Choose.",
    description:
      "Find a program that aligns with your interests, strengths and career aspirations.",
    label: "Find the Right Program",
    image: chooseImage,
    alt: "Mentor discussing learning programs with a student",
  },
  {
    number: "03",
    title: "Grow.",
    description:
      "Move forward with a clear direction, practical learning goals and the confidence to build your future.",
    label: "Move Forward With Confidence",
    image: growImage,
    alt: "Student developing practical coding skills",
  },
];

const CareerGuidance = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const activeItem = guidanceData[activeIndex];

  // Automatic image transition

  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let timer;

    const stopTimer = () => {
      window.clearInterval(timer);
    };

    const startTimer = () => {
      stopTimer();

      if (isPaused || isInteracting || motionQuery.matches) {
        return;
      }

      timer = window.setInterval(() => {
        setActiveIndex(
          (previous) => (previous + 1) % guidanceData.length
        );
      }, 5000);
    };

    startTimer();

    motionQuery.addEventListener("change", startTimer);

    return () => {
      stopTimer();
      motionQuery.removeEventListener("change", startTimer);
    };
  }, [isPaused, isInteracting, activeIndex]);

  // Section entrance animation

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "bottom top",
            once: true,
          },
        });

        timeline
          .from(select(".cg-eyebrow"), {
            y: 15,
            opacity: 0,
            duration: 0.5,
          })
          .from(
            select(".cg-heading"),
            {
              yPercent: 110,
              duration: 0.85,
              stagger: 0.12,
            },
            0.1
          )
          .from(
            select(".cg-header-copy"),
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
            },
            0.3
          )
          .from(
            select(".cg-image-wrapper"),
            {
              clipPath: "inset(0 100% 0 0)",
              duration: 1.1,
            },
            0.4
          )
          .from(
            select(".cg-item"),
            {
              x: 25,
              opacity: 0,
              stagger: 0.13,
              duration: 0.7,
            },
            0.6
          )
          .from(
            select(".cg-bottom"),
            {
              y: 15,
              opacity: 0,
              duration: 0.6,
            },
            1
          );
      },
      section
    );

    return () => mm.revert();
  }, []);

  // Image transition animation

  useLayoutEffect(() => {
    const image = imageRef.current;
    const content = contentRef.current;

    if (!image || !content) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          image,
          {
            clipPath: "inset(0 100% 0 0)",
            scale: 1.08,
          },
          {
            clipPath: "inset(0 0% 0 0)",
            scale: 1,
            duration: 0.8,
            ease: "power3.inOut",
          }
        );

        gsap.fromTo(
          content,
          {
            y: 10,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
          }
        );
      }
    );

    return () => mm.revert();
  }, [activeIndex]);

  const handlePrevious = () => {
    setActiveIndex(
      (previous) =>
        (previous - 1 + guidanceData.length) %
        guidanceData.length
    );
  };

  const handleNext = () => {
    setActiveIndex(
      (previous) => (previous + 1) % guidanceData.length
    );
  };

  return (
    <section
      ref={sectionRef}
      id="career-guidance"
      className="relative w-full overflow-hidden bg-white py-10 sm:py-12 lg:py-14"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      <div className="mx-auto w-[90%] max-w-[1440px]">

        {/* ================= EYEBROW ================= */}

        <div className="cg-eyebrow flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#EA580C]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#EA580C]">
              Your Future, In Focus
            </span>
          </div>

          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.15em] text-[#978777] sm:block">
            Guidance That Matters
          </span>
        </div>

        {/* ================= HEADING ================= */}

        <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">

          <h2 className="font-extrabold leading-[1.08] tracking-[-0.055em]">

            <span className="block overflow-hidden pb-1">
              <span className="cg-heading block text-[clamp(32px,4.3vw,62px)] text-[#141414]">
                The Right Direction
              </span>
            </span>

            <span className="block overflow-hidden pb-2">
              <span className="cg-heading block text-[clamp(32px,4.3vw,62px)] text-[#EA580C]">
                Changes Everything.
              </span>
            </span>

          </h2>

          <div className="cg-header-copy max-w-[380px]">

            <ArrowUpRight
              size={55}
              strokeWidth={0.8}
              className="mb-2 ml-auto hidden text-[#CDB7A2] lg:block"
            />

            <p className="text-sm leading-[1.8] text-[#77716B]">
              Not sure which program is right for you?
              Discover a learning path that aligns with
              your interests and future ambitions.
            </p>

          </div>
        </div>

        {/* ================= MAIN CONTENT ================= */}

        <div
          className="mt-7 grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12"
          onMouseEnter={() => setIsInteracting(true)}
          onMouseLeave={() => setIsInteracting(false)}
          onFocusCapture={() => setIsInteracting(true)}
          onBlurCapture={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setIsInteracting(false);
            }
          }}
        >

          {/* ================= LEFT IMAGE ================= */}

          <div className="cg-image-wrapper relative overflow-hidden rounded-[8px] bg-[#F8F4EE]">

            <div className="relative h-[250px] overflow-hidden sm:h-[300px] lg:h-[340px]">

              {/* Background image layer */}

              <img
                src={activeItem.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Animated image layer */}

              <img
                key={activeIndex}
                ref={imageRef}
                src={activeItem.image}
                alt={activeItem.alt}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              {/* Image overlay */}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

              {/* Floating top label */}

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 backdrop-blur-sm">

                <span className="h-2 w-2 rounded-full bg-[#EA580C] motion-safe:animate-pulse" />

                <span className="text-[10px] font-bold uppercase tracking-wider text-[#141414]">
                  Find Your Direction
                </span>

              </div>

              {/* Large outline number */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-5 select-none text-[90px] font-extrabold leading-none tracking-[-0.08em] sm:text-[120px]"
                style={{
                  color: "transparent",
                  WebkitTextStroke:
                    "1px rgba(255,255,255,0.65)",
                }}
              >
                {activeItem.number}
              </span>

            </div>

            {/* Image caption */}

            <div className="flex min-h-[64px] items-center justify-between gap-3 bg-[#141414] px-5 py-3">

              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white sm:text-[11px]">
                {activeItem.label}
              </span>

              <span className="shrink-0 text-xs font-semibold text-[#F97316]">
                {activeItem.number} / 03
              </span>

            </div>
          </div>

          {/* ================= RIGHT INTERACTIVE CONTENT ================= */}

          <div>

            {guidanceData.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={item.number}
                  className="cg-item border-b border-[#E5DED6]"
                >

                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`guidance-panel-${index}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className="group flex w-full cursor-pointer items-center gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#EA580C] sm:gap-6"
                  >

                    <span
                      className={`text-xs font-semibold transition-colors duration-300 ${
                        isActive
                          ? "text-[#EA580C]"
                          : "text-[#B9AA9B]"
                      }`}
                    >
                      {item.number}
                    </span>

                    <span
                      className={`flex-1 text-[clamp(30px,3.7vw,54px)] font-extrabold leading-tight tracking-[-0.055em] transition-colors duration-500 ${
                        isActive
                          ? "text-[#141414]"
                          : "text-[#B9AA9B]"
                      }`}
                    >
                      {item.title}
                    </span>

                    <ArrowUpRight
                      size={28}
                      strokeWidth={1.5}
                      className={`transition-all duration-300 ${
                        isActive
                          ? "text-[#EA580C]"
                          : "text-[#B9AA9B]"
                      } motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1`}
                    />

                  </button>

                  {/* Expanding description */}

                  <div
                    id={`guidance-panel-${index}`}
                    aria-hidden={!isActive}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >

                    <div className="overflow-hidden">

                      <div
                        ref={isActive ? contentRef : null}
                        className="pb-5 pl-8 sm:pl-10"
                      >

                        <p className="max-w-[430px] text-sm leading-[1.8] text-[#77716B]">
                          {item.description}
                        </p>

                        <div className="mt-4 h-[2px] w-14 bg-[#EA580C]" />

                      </div>
                    </div>
                  </div>

                </div>
              );
            })}

            {/* Slider controls */}

            <div className="mt-5 flex items-center justify-between gap-3">

              <div className="flex flex-1 items-center gap-2">

                {guidanceData.map((item, index) => (
                  <button
                    key={item.number}
                    type="button"
                    aria-label={`Show guidance step ${index + 1}`}
                    aria-pressed={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                    className="cursor-pointer py-2"
                  >

                    <span
                      className={`block h-[3px] rounded-full transition-all duration-500 motion-reduce:transition-none ${
                        activeIndex === index
                          ? "w-9 bg-[#EA580C]"
                          : "w-4 bg-[#D9C9B9]"
                      }`}
                    />

                  </button>
                ))}

              </div>

              <div className="flex items-center gap-2">

                <button
                  type="button"
                  onClick={handlePrevious}
                  aria-label="Previous guidance step"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DED1C4] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-white"
                >
                  <ArrowLeft size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPaused((previous) => !previous)}
                  aria-label={
                    isPaused
                      ? "Enable automatic transitions"
                      : "Pause automatic transitions"
                  }
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#DED1C4] transition-colors hover:bg-[#F8F4EE]"
                >
                  {isPaused ? (
                    <Play size={14} />
                  ) : (
                    <Pause size={14} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next guidance step"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#141414] text-white transition-colors hover:bg-[#EA580C]"
                >
                  <ArrowRight size={16} />
                </button>

              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div className="cg-bottom mt-7 flex flex-col justify-between gap-4 border-t border-[#E5DED6] pt-5 sm:flex-row sm:items-center">

          <div>

            <h3 className="text-lg font-bold tracking-tight text-[#141414]">
              Let's find what works for you.
            </h3>

            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#978777]">
              Clarity Today. Confidence Tomorrow.
            </p>

          </div>

          <Link
            to="/contact"
            className="group relative isolate inline-flex w-fit shrink-0 items-center gap-5 overflow-hidden rounded-full bg-[#141414] px-6 py-3.5 text-[13px] font-semibold text-white"
          >

            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-[#EA580C] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
            />

            Talk to Our Team

            <ArrowUpRight
              size={18}
              className="text-[#F97316] transition-all duration-300 group-hover:text-white motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />

          </Link>

        </div>
      </div>
    </section>
  );
};

export default CareerGuidance;
