import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@fontsource-variable/plus-jakarta-sans";

import discoverImage from "../../assets/images/p2.png";
import connectImage from "../../assets/images/dsa.jpg";
import createImage from "../../assets/images/web.jpg";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: "01",
    word: "Discover",
    title: "Explore Your Potential.",
    description:
      "Discover new technologies and develop the confidence to explore beyond conventional learning.",
    image: discoverImage,
  },
  {
    id: "02",
    word: "Connect",
    title: "Learn Better Together.",
    description:
      "Share ideas, collaborate with peers and grow through meaningful interactions.",
    image: connectImage,
  },
  {
    id: "03",
    word: "Create",
    title: "Bring Ideas to Life.",
    description:
      "Transform your knowledge into practical skills and real-world solutions.",
    image: createImage,
  },
];

const LearningEnvironment = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const captionRef = useRef(null);
  const progressRef = useRef(null);

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const current = experiences[active];

  const autoplay =
    visible && !hovered && !focused && !paused && !reducedMotion;

  // Previous and Next
  const nextSlide = () => {
    setActive((prev) => (prev + 1) % experiences.length);
  };

  const prevSlide = () => {
    setActive(
      (prev) =>
        (prev - 1 + experiences.length) % experiences.length
    );
  };

  // Reduced motion
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  // Section visibility
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Automatic slider
  useEffect(() => {
    if (!autoplay) return;

    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % experiences.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [active, autoplay]);

  // Scroll animation
  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const tl = gsap.timeline({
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

        tl.from(select(".le-eyebrow"), {
          y: 15,
          opacity: 0,
          duration: 0.5,
        })
          .from(
            select(".le-heading"),
            {
              yPercent: 110,
              duration: 0.8,
              stagger: 0.12,
            },
            0.1
          )
          .from(
            select(".le-description"),
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
            },
            0.3
          )
          .from(
            select(".le-item"),
            {
              x: -25,
              opacity: 0,
              duration: 0.6,
              stagger: 0.12,
            },
            0.4
          )
          .from(
            select(".le-image-container"),
            {
              clipPath: "inset(0% 0% 0% 100%)",
              duration: 1,
              ease: "power3.inOut",
            },
            0.2
          )
          .from(
            select(".le-controls"),
            {
              y: 15,
              opacity: 0,
              duration: 0.5,
            },
            0.9
          );
      },
      section
    );

    return () => mm.revert();
  }, []);

  // Image and caption transition
  useLayoutEffect(() => {
    if (reducedMotion || !imageRef.current || !captionRef.current)
      return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        {
          clipPath: "inset(0% 100% 0% 0%)",
          scale: 1.08,
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 0.85,
          ease: "power3.inOut",
        }
      );

      gsap.fromTo(
        captionRef.current,
        {
          y: 15,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          delay: 0.25,
        }
      );
    });

    return () => ctx.revert();
  }, [active, reducedMotion]);

  // Progress animation
  useLayoutEffect(() => {
    if (!progressRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        {
          scaleX: autoplay ? 0 : 1,
        },
        {
          scaleX: 1,
          transformOrigin: "left center",
          duration: autoplay ? 5 : 0,
          ease: "none",
        }
      );
    });

    return () => ctx.revert();
  }, [active, autoplay]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F8F4EE] py-9 sm:py-11 lg:py-12"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      <div className="mx-auto w-[90%] max-w-[1440px]">

        {/* Eyebrow */}

        <div className="le-eyebrow flex items-center justify-between gap-3">

          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#EA580C]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#EA580C]">
              Our Learning Environment
            </span>
          </div>

          <span className="hidden text-[11px] font-semibold uppercase tracking-widest text-[#94877A] sm:block">
            Learn. Build. Evolve.
          </span>

        </div>

        {/* Main Grid */}

        <div
          className="mt-6 grid items-center gap-8 lg:grid-cols-[0.85fr_1.25fr] lg:gap-12 xl:gap-16"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocused(false);
            }
          }}
        >

          {/* Left Content */}

          <div className="min-w-0">

            <h2 className="text-[clamp(30px,3.4vw,52px)] font-extrabold leading-[1.15] tracking-[-0.05em] text-[#141414]">

              <span className="block overflow-hidden pb-1">
                <span className="le-heading block">
                  Beyond Learning.
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="le-heading block text-[#EA580C]">
                  Beyond Limits.
                </span>
              </span>

            </h2>

            <p className="le-description mt-3 max-w-[430px] text-[14px] leading-[1.8] text-[#65615C] sm:text-[15px]">
              A space that inspires you to think differently
              and create confidently.
            </p>

            {/* Interactive Typography */}

            <div className="mt-6 border-b border-[#D9CFC4]">

              {experiences.map((item, index) => {
                const isActive = active === index;

                return (
                  <div
                    key={item.id}
                    className="le-item border-t border-[#D9CFC4]"
                  >

                    <button
                      type="button"
                      onClick={() => setActive(index)}
                      aria-expanded={isActive}
                      aria-controls={`learning-${item.id}`}
                      className="group flex w-full cursor-pointer items-center gap-4 py-3 text-left"
                    >

                      {/* Number */}

                      <span
                        className={`w-6 shrink-0 text-[11px] font-bold ${
                          isActive
                            ? "text-[#EA580C]"
                            : "text-[#9B9188]"
                        }`}
                      >
                        {item.id}
                      </span>

                      {/* Large Word */}

                      <span
                        className={`flex-1 text-[clamp(30px,3.5vw,52px)] font-extrabold leading-[1.1] tracking-[-0.055em] transition-colors duration-500 ${
                          isActive
                            ? "text-[#141414]"
                            : "text-[#A79D93] group-hover:text-[#65615C]"
                        }`}
                      >
                        {item.word}

                        <span
                          className={
                            isActive
                              ? "text-[#EA580C]"
                              : "text-[#A79D93]"
                          }
                        >
                          .
                        </span>
                      </span>

                      {/* Arrow */}

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                          isActive
                            ? "bg-[#EA580C] text-white"
                            : "text-[#9B9188] group-hover:text-[#EA580C]"
                        }`}
                      >
                        <ArrowUpRight
                          size={22}
                          strokeWidth={1.7}
                        />
                      </span>

                    </button>

                    {/* Description */}

                    <div
                      id={`learning-${item.id}`}
                      aria-hidden={!isActive}
                      className={`grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none ${
                        isActive
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >

                      <div className="overflow-hidden">

                        <p className="max-w-[420px] pb-4 pl-10 pr-3 text-[13px] leading-[1.8] text-[#65615C]">
                          {item.description}
                        </p>

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

          {/* Right Side */}

          <div className="min-w-0">

            <div className="le-image-container overflow-hidden rounded-[8px] bg-[#141414]">

              {/* Image */}

              <div className="relative h-[250px] overflow-hidden bg-[#E6DDD3] sm:h-[300px] lg:h-[330px] xl:h-[350px]">

                <img
                  key={current.id}
                  ref={imageRef}
                  src={current.image}
                  alt={current.title}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

                {/* Image Counter */}

                <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3 py-2 backdrop-blur-sm">

                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />

                  <span className="text-[10px] font-semibold tracking-widest text-white">
                    {current.id} / 03
                  </span>

                </div>

              </div>

              {/* Black Caption Strip */}

              <div className="relative flex items-center justify-between gap-4 overflow-hidden px-5 py-4 sm:px-6 sm:py-5">

                <div className="pointer-events-none absolute -right-10 -top-16 h-[180px] w-[180px] rounded-full border border-white/10" />

                <div
                  key={`caption-${current.id}`}
                  ref={captionRef}
                  className="relative"
                  aria-live={autoplay ? "off" : "polite"}
                >

                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#F97316]">
                    {current.id} / The Experience
                  </p>

                  <h3 className="mt-1.5 text-[clamp(18px,2.1vw,28px)] font-extrabold tracking-[-0.035em] text-white">
                    {current.title}
                  </h3>

                </div>

                <ArrowUpRight
                  size={30}
                  strokeWidth={1.5}
                  className="relative shrink-0 text-[#F97316]"
                />

              </div>

            </div>

            {/* Slider Controls */}

            <div className="le-controls mt-4 flex items-center gap-3">

              <span className="text-[13px] font-extrabold text-[#EA580C]">
                {current.id}
              </span>

              {/* Progress Bars */}

              <div className="flex flex-1 items-center gap-2">

                {experiences.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show ${item.word}`}
                    aria-pressed={active === index}
                    className="flex flex-1 cursor-pointer items-center py-3"
                  >

                    <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-[#D9CFC4]">

                      {active === index && (
                        <span
                          ref={progressRef}
                          className="absolute inset-0 bg-[#EA580C]"
                        />
                      )}

                    </span>

                  </button>
                ))}

              </div>

              <span className="text-[12px] font-semibold text-[#94877A]">
                03
              </span>

              {/* Previous Button */}

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D0C5BA] text-[#141414] transition-all duration-300 hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
              >
                <ArrowLeft size={18} />
              </button>

              {/* Next Button */}

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#141414] text-white transition-colors duration-300 hover:bg-[#EA580C]"
              >
                <ArrowRight size={18} />
              </button>

              {/* Pause Button */}

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D0C5BA] text-[#141414] hover:text-[#EA580C]"
                >
                  {paused ? <Play size={15} /> : <Pause size={15} />}
                </button>
              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default LearningEnvironment;