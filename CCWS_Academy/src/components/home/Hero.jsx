import { useId, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Pencil, Send, CodeXml, Sparkles, Laptop, Plus } from "lucide-react";
import students from "../../assets/images/image (16).webp";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const heroRef = useRef(null);
  const topCircleRef = useRef(null);
  const bgCircleRef = useRef(null);
  const studentsImgRef = useRef(null);

  const leftArrowMaskPathRef = useRef(null);
  const leftArrowHeadRef = useRef(null);

  const eyebrowRef = useRef(null);
  const headingLinesRef = useRef([]);
  const descriptionRef = useRef(null);
  const ctaRef = useRef(null);

  const planeWrapRef = useRef(null);
  const planeIconRef = useRef(null);
  const planeTrailMaskPathRef = useRef(null);
  const pencilRef = useRef(null);

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const leftArrowMaskId = `hero-left-arrow-mask-${uid}`;
  const planeTrailMaskId = `hero-plane-trail-mask-${uid}`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia(heroRef.current);

      mm.add(
        {
          reduceMotion: "(prefers-reduced-motion: reduce)",
          allowMotion: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduceMotion } = context.conditions;

          const headingLines = headingLinesRef.current.filter(Boolean);
          const leftPathMask = leftArrowMaskPathRef.current;
          const leftArrowHead = leftArrowHeadRef.current;
          const planeTrailMask = planeTrailMaskPathRef.current;

          if (reduceMotion) {
            return;
          }

          let leftPathLen = 0;
          if (leftPathMask) {
            leftPathLen = leftPathMask.getTotalLength();
            if (leftPathLen > 0) {
              gsap.set(leftPathMask, {
                strokeDasharray: `${leftPathLen + 8} ${leftPathLen + 24}`,
                strokeDashoffset: leftPathLen + 8,
              });
            }
          }

          let leftHeadLen = 0;
          if (leftArrowHead) {
            leftHeadLen = leftArrowHead.getTotalLength();
            if (leftHeadLen > 0) {
              gsap.set(leftArrowHead, {
                strokeDasharray: `${leftHeadLen + 4} ${leftHeadLen + 12}`,
                strokeDashoffset: leftHeadLen + 4,
                opacity: 0,
              });
            }
          }

          let planeTrailLen = 0;
          if (planeTrailMask) {
            planeTrailLen = planeTrailMask.getTotalLength();
            if (planeTrailLen > 0) {
              gsap.set(planeTrailMask, {
                strokeDasharray: `${planeTrailLen + 8} ${planeTrailLen + 24}`,
                strokeDashoffset: planeTrailLen + 8,
              });
            }
          }

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          // Subtle scale entrance on decorative orange gradient circles
          if (bgCircleRef.current) {
            tl.from(
              bgCircleRef.current,
              {
                scale: 0.85,
                opacity: 0,
                duration: 0.9,
                transformOrigin: "center center",
                clearProps: "transform,opacity",
              },
              0
            );
          }

          if (topCircleRef.current) {
            tl.from(
              topCircleRef.current,
              {
                scale: 0.86,
                opacity: 0,
                duration: 0.8,
                clearProps: "transform,opacity",
              },
              0.05
            );
          }

          // Smooth bottom-to-top masked reveal for the students image
          if (studentsImgRef.current) {
            tl.fromTo(
              studentsImgRef.current,
              {
                clipPath: "inset(100% 0% 0% 0%)",
                y: 22,
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                y: 0,
                duration: 0.95,
                ease: "power3.out",
                clearProps: "clipPath,transform",
              },
              0.08
            );
          }

          // Staggered right-side content reveal: eyebrow -> 3 heading lines -> description -> CTA
          if (eyebrowRef.current) {
            tl.from(
              eyebrowRef.current,
              {
                yPercent: 100,
                opacity: 0,
                duration: 0.65,
                clearProps: "transform,opacity",
              },
              0.12
            );
          }

          if (headingLines.length > 0) {
            tl.from(
              headingLines,
              {
                yPercent: 100,
                duration: 0.78,
                stagger: 0.11,
                clearProps: "transform",
              },
              0.24
            );
          }

          if (descriptionRef.current) {
            tl.from(
              descriptionRef.current,
              {
                y: 20,
                opacity: 0,
                duration: 0.7,
                clearProps: "transform,opacity",
              },
              0.56
            );
          }

          if (ctaRef.current) {
            tl.from(
              ctaRef.current,
              {
                y: 18,
                opacity: 0,
                duration: 0.65,
                clearProps: "transform,opacity",
              },
              0.7
            );
          }

          // Smooth SVG drawing reveal for dotted arrow paths (preserving dashed look via mask)
          if (leftPathMask && leftPathLen > 0) {
            tl.to(
              leftPathMask,
              {
                strokeDashoffset: 0,
                duration: 0.95,
                ease: "power2.inOut",
              },
              0.42
            );
          }

          if (leftArrowHead && leftHeadLen > 0) {
            tl.to(
              leftArrowHead,
              {
                strokeDashoffset: 0,
                opacity: 1,
                duration: 0.28,
                ease: "power2.out",
                clearProps: "strokeDasharray,strokeDashoffset,opacity",
              },
              1.24
            );
          }

          // Right paper plane entrance + dotted trail draw + lightweight continuous float
          if (planeWrapRef.current) {
            tl.from(
              planeWrapRef.current,
              {
                opacity: 0,
                x: -10,
                y: 10,
                duration: 0.65,
                clearProps: "transform,opacity",
              },
              0.52
            );
          }

          if (planeTrailMask && planeTrailLen > 0) {
            tl.to(
              planeTrailMask,
              {
                strokeDashoffset: 0,
                duration: 0.85,
                ease: "power2.out",
              },
              0.58
            );
          }

          if (pencilRef.current) {
            tl.from(
              pencilRef.current,
              {
                opacity: 0,
                y: 10,
                duration: 0.6,
                clearProps: "transform,opacity",
              },
              0.72
            );
          }

          const doodles = heroRef.current.querySelectorAll("[data-hero-doodle]");
          doodles.forEach((doodle, index) => {
            tl.from(doodle, {
              opacity: 0,
              scale: 0.85,
              duration: 0.6,
              clearProps: "opacity,transform",
            }, 0.85 + index * 0.08);
            const icon = doodle.firstElementChild;
            if (icon) {
              gsap.to(icon, {
                y: -5,
                rotation: index % 2 ? -5 : 5,
                duration: 2.4 + index * 0.2,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                delay: 1.5 + index * 0.1,
              });
            }
          });

          if (pencilRef.current?.firstElementChild) {
            gsap.to(pencilRef.current.firstElementChild, {
              rotation: 98,
              duration: 2.8,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              delay: 1.5,
            });
          }

          if (planeIconRef.current) {
            gsap.to(planeIconRef.current, {
              y: -7,
              rotation: 4,
              duration: 2.6,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              delay: 1.15,
            });
          }
        }
      );
      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="
    relative w-full overflow-hidden
    bg-[#F6F3EE]
    min-h-[calc(100svh-68px)]
    lg:min-h-0 lg:h-full
  "
    >
      {/* Top Right Orange Circle */}
      <div
        ref={topCircleRef}
        aria-hidden="true"
        className="absolute -top-[100px] -right-[100px]
        w-[220px] h-[220px]
        lg:w-[250px] lg:h-[250px]
        rounded-full bg-gradient-to-r
        from-[#FFA500] to-[#FF6500] pointer-events-none"
      />

      {/* Main Hero Layout */}
      <div
        className="
        relative mx-auto w-[90%] max-w-[1440px]
        grid grid-cols-1 items-center
        lg:grid-cols-[48%_52%]
        lg:h-full
        py-8 sm:py-10 lg:py-0
        "
      >
        {/* Left Image Section */}
        <div
          className="
  relative order-2 lg:order-1
  w-full min-h-[340px] sm:min-h-[420px]
  lg:min-h-0 lg:h-full
  lg:self-center overflow-hidden
"
        >
          {/* Orange Background Circle */}
          <div
            ref={bgCircleRef}
            aria-hidden="true"
            className="
  absolute left-0 right-0 mx-auto
  bottom-[-10%]
  w-[92%] max-w-[380px]
  sm:max-w-[460px]
  md:max-w-[520px]
  lg:right-auto lg:mx-0 lg:left-0
  lg:w-[98%] lg:max-w-[690px]
  lg:bottom-[-10%]
  aspect-square rounded-full
  bg-gradient-to-r
  from-[#FFA500] to-[#FF6500]
  pointer-events-none
"
          />

          {/* Left Dotted Arrow */}
          <svg
            className="absolute top-[10%] left-[2%]
            w-[100px] h-[132px]
            z-10 hidden lg:block pointer-events-none"
            viewBox="0 0 150 200"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <mask
                id={leftArrowMaskId}
                maskUnits="userSpaceOnUse"
                x="-35"
                y="-15"
                width="200"
                height="230"
              >
                <path
                  ref={leftArrowMaskPathRef}
                  d="M20 190 C-10 100 100 65 85 110
                  C70 155 -30 90 40 30
                  C65 5 105 10 135 25"
                  stroke="white"
                  strokeWidth="8"
                  strokeLinecap="butt"
                  fill="none"
                />
              </mask>
            </defs>

            <path
              d="M20 190 C-10 100 100 65 85 110
              C70 155 -30 90 40 30
              C65 5 105 10 135 25"
              stroke="#333333"
              strokeWidth="3"
              strokeDasharray="9 7"
              strokeLinecap="round"
              mask={`url(#${leftArrowMaskId})`}
            />

            <path
              ref={leftArrowHeadRef}
              d="M127 10 L136 26 L118 32"
              stroke="#333333"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Coding doodle — above the circle */}
          <div data-hero-doodle aria-hidden="true"
            className="absolute right-[5%] top-[8%] z-10 hidden xl:block pointer-events-none text-[#77716B]/70">
            <CodeXml size={34} strokeWidth={1.3} />
          </div>

          {/* Small sparkle beside the circle */}
          <div data-hero-doodle aria-hidden="true"
            className="absolute left-[1%] bottom-[15%] z-30 hidden xl:block pointer-events-none text-[#EA580C]">
            <Sparkles size={25} strokeWidth={1.3} />
          </div>

          {/* Students Image */}
          <img
            ref={studentsImgRef}
            src={students}
            alt="CCWS Academy students learning together"
            className="
            absolute bottom-0 left-0 right-0 mx-auto
            z-20 w-[92%] sm:w-[80%] h-full
            lg:right-auto lg:mx-0 lg:left-[3%]
            lg:h-[98%] lg:w-[93%]
            lg:bottom-[-3%]
            object-contain object-bottom
            lg:object-left-bottom
            "
            fetchPriority="high"
          />
        </div>

        {/* Right Content Section */}
        <div
                   className="
  relative z-30 order-1 lg:order-2
  min-w-0 flex flex-col justify-center
  items-center lg:items-start
  px-2 sm:px-4
  lg:pl-[4%] lg:pr-0
  py-8 sm:py-10 lg:py-0
  text-center lg:text-left
"
        >
          {/* Eyebrow Tagline */}
          <div className="overflow-hidden mb-3 sm:mb-4">
            <p
              ref={eyebrowRef}
              className="inline-flex items-center gap-2.5
              text-[12px] sm:text-[13px] lg:text-[14px]
              font-medium tracking-[0.16em] uppercase
              text-[#F97316]"
            >
              <span
                className="w-2 h-2 rounded-full bg-[#F97316] shrink-0"
                aria-hidden="true"
              />
              <span>LEARN. BUILD. GROW.</span>
            </p>
          </div>

          {/* Main Heading */}
          <h1
            className="font-extrabold
            tracking-[-0.045em]
            leading-[1.06]
            text-[#111111]
            text-[clamp(34px,4.5vw,74px)]"
          >
            <span className="block overflow-hidden pt-[0.04em] pb-[0.06em] -mb-[0.06em]">
              <span
                ref={(el) => {
                  headingLinesRef.current[0] = el;
                }}
                className="block"
              >
                Don’t Just
              </span>
            </span>

            <span className="block overflow-hidden pt-[0.04em] pb-[0.06em] -mb-[0.06em]">
              <span
                ref={(el) => {
                  headingLinesRef.current[1] = el;
                }}
                className="block"
              >
                Learn Code.
              </span>
            </span>

            <span className="block overflow-hidden mt-2 sm:mt-3 pt-[0.04em] pb-[0.08em] -mb-[0.08em]">
              <span
                ref={(el) => {
                  headingLinesRef.current[2] = el;
                }}
                className="block text-[#F97316]
                text-[clamp(28px,3.9vw,64px)]"
              >
                Build Your Future.
              </span>
            </span>
          </h1>

          {/* Short Description */}
          <p
            ref={descriptionRef}
            className="mt-4 sm:mt-5 lg:mt-6
            max-w-[540px] lg:max-w-[570px]
            text-[16px] lg:text-[17px] xl:text-[18px]
            leading-[1.6] font-normal
            text-[#4A4A4A]"
          >
            Turn your passion for technology into real-world skills with
            industry-oriented training and expert mentorship.
          </p>

          {/* CTA Button */}
          <div ref={ctaRef} className="mt-6 sm:mt-7 lg:mt-8">
            <Link
              to="/offline-program/full-stack-development"
              className="group inline-flex items-center justify-center gap-2
              bg-[#F97316] hover:bg-[#EA580C]
              text-white font-medium
              text-[15px] sm:text-[16px]
              px-7 sm:px-8 py-3.5 sm:py-4
              rounded-full
              shadow-[0_10px_25px_-5px_rgba(249,115,22,0.35)]
              hover:shadow-[0_14px_30px_-5px_rgba(249,115,22,0.45)]
              hover:-translate-y-0.5 active:translate-y-0
              focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]
              transition-all duration-300"
            >
              <span>Explore Programs</span>
              <ArrowUpRight
                size={19}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Right Paper Plane */}
      <div
        ref={planeWrapRef}
        aria-hidden="true"
        className="absolute right-5 top-[27%]
        hidden xl:block
        text-[#333333] pointer-events-none"
      >
        <div ref={planeIconRef} className="inline-block">
          <Send
            size={32}
            strokeWidth={1.2}
            className="rotate-[-12deg]"
          />
        </div>

        <svg
          className="absolute right-7 top-8
          w-24 h-16"
          viewBox="0 0 130 80"
          fill="none"
        >
          <defs>
            <mask
              id={planeTrailMaskId}
              maskUnits="userSpaceOnUse"
              x="-10"
              y="-10"
              width="150"
              height="100"
            >
              <path
                ref={planeTrailMaskPathRef}
                d="M5 75 C30 35 75 80 125 5"
                stroke="white"
                strokeWidth="6"
                strokeLinecap="butt"
                fill="none"
              />
            </mask>
          </defs>

          <path
            d="M5 75 C30 35 75 80 125 5"
            stroke="#333333"
            strokeWidth="1.8"
            strokeDasharray="5 5"
            mask={`url(#${planeTrailMaskId})`}
          />
        </svg>
      </div>

      {/* Small orange accents in the upper-right empty space */}
      <div data-hero-doodle aria-hidden="true"
        className="absolute right-[16%] top-[12%] hidden xl:block pointer-events-none text-[#EA580C]/70">
        <div className="relative">
          <Plus size={21} strokeWidth={1.4} />
          <Plus size={12} strokeWidth={1.4} className="absolute -right-5 top-5" />
        </div>
      </div>

      {/* Laptop outline below the content */}
      <div data-hero-doodle aria-hidden="true"
        className="absolute bottom-[5%] right-[25%] hidden xl:block pointer-events-none text-[#77716B]/55">
        <Laptop size={34} strokeWidth={1.2} />
      </div>

      {/* Bottom Right Pencil */}
      <div
        ref={pencilRef}
        aria-hidden="true"
        className="absolute bottom-[7%] right-[5%]
        text-[#77716B]/75
        hidden lg:block pointer-events-none"
      >
        <Pencil
          size={32}
          strokeWidth={1.2}
          className="rotate-90"
        />
      </div>
    </section>
  );
};

export default Hero;
