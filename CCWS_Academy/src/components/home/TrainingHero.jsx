
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";

import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  Code2,
  Compass,
  FolderGit2,
  GraduationCap,
  Layers,
  Terminal,
} from "lucide-react";

// import whiteLogo from "../../assets/logo/white-logo.png";
import classroomTrainingImg from "../../assets/images/image.png";

const benefits = [
  {
    label: "Industry-Led Training",
    icon: GraduationCap,
  },
  {
    label: "Live Projects",
    icon: Layers,
  },
  {
    label: "Career Guidance",
    icon: Compass,
  },
];

const floatingBadges = [
  {
    label: "Web Development",
    icon: Code2,
    position: "-top-3.5 left-0 sm:-top-4",
  },
  {
    label: "DSA",
    icon: Binary,
    position: "-top-3.5 right-0 sm:-top-4",
  },
  {
    label: "Python",
    icon: Terminal,
    position: "-bottom-3.5 left-0 sm:-bottom-4",
  },
  {
    label: "Real Projects",
    icon: FolderGit2,
    position: "-bottom-3.5 right-0 sm:-bottom-4",
  },
];

export default function TrainingHero() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        // Left Content Animation
        tl.from(".training-content", {
          y: 16,
          opacity: 0,
          duration: 0.48,
          stagger: 0.06,
          clearProps: "transform,opacity",
        })

          // Brush Animation
          .from(
            ".training-brush",
            {
              scaleX: 0,
              opacity: 0,
              transformOrigin: "left center",
              duration: 0.5,
              clearProps: "transform,opacity",
            },
            0.22
          )

          // Image Reveal Animation
          .fromTo(
            ".training-image",
            {
              clipPath: "inset(100% 0 0 0)",
              opacity: 0,
            },
            {
              clipPath: "inset(0% 0 0 0)",
              opacity: 1,
              duration: 0.72,
              clearProps: "clipPath,opacity",
            },
            0.1
          )

          // Floating Badge Reveal
          .from(
            ".training-badge",
            {
              y: 14,
              opacity: 0,
              scale: 0.96,
              duration: 0.42,
              stagger: 0.07,
              clearProps: "transform,opacity",
            },
            0.32
          );

        // Continuous Floating Animation
        gsap.utils.toArray(".training-float").forEach((element, index) => {
          gsap.to(element, {
            y: index % 2 === 0 ? -4 : 4,
            duration: 2.6 + index * 0.3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });

        // Circular Orbit Animation
        gsap.to(".training-orbit", {
          rotation: 360,
          duration: 50,
          ease: "none",
          repeat: -1,
          svgOrigin: "300 300",
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#FFF5EB]"
    >
<div className="relative grid min-h-[calc(100svh-68px)] lg:min-h-[max(560px,calc(100svh-84px))] grid-cols-1 lg:grid-cols-[53%_47%]">
        {/* ================= LEFT PANEL ================= */}

        <div
          className="relative flex items-center overflow-hidden bg-[#141414] px-[5%] py-10 text-white sm:py-12 lg:py-10 lg:pr-10 lg:pl-[max(5vw,calc((100vw-1440px)/2))]"
        >
          {/* Curved Orange Divider */}

          <svg
            viewBox="0 0 44 600"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 z-20 hidden h-full w-10 lg:block"
          >
            <path
              d="M44 0 L44 600 L8 600
              C32 450 -6 290 22 140
              C32 75 28 32 14 0 Z"
              fill="#FFF5EB"
            />

            <path
              d="M14 0 C28 32 32 75 22 140
              C-6 290 32 450 8 600"
              fill="none"
              stroke="#F97316"
              strokeWidth="2.5"
            />
          </svg>

          {/* Left Content Container */}

          <div className="relative z-10 w-full max-w-none">

            {/* Eyebrow */}

            <p className="training-content text-xs font-bold uppercase tracking-[0.18em] text-[#F97316] sm:text-[13px]">
              INTRODUCING THE FUTURE OF TECH LEARNING
            </p>

            {/* CCWS Academy Logo */}

            {/* <div className="training-content mt-3">
              <div className="relative inline-block select-none">

                <img
                  src={whiteLogo}
                  alt="CCWS Academy"
                  className="block h-10 w-auto opacity-0 sm:h-12"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    maskImage: `url("${whiteLogo}")`,
                    WebkitMaskImage: `url("${whiteLogo}")`,
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskSize: "100% 100%",
                    WebkitMaskSize: "100% 100%",
                    maskPosition: "left center",
                    WebkitMaskPosition: "left center",
                  }}
                >
                  <div className="h-[48.5%] w-full bg-white" />

                  <div className="h-[51.5%] w-full bg-[#E5E7EB]" />

                  <div className="absolute inset-y-0 left-0 w-[26.5%] bg-[#F97316]" />

                  <div className="absolute top-0 left-[49.7%] h-[48.5%] w-[16.2%] bg-[#F97316]" />
                </div>
              </div>
            </div> */}

            {/* Main Heading */}

            <div className="training-content mt-4">

              <h2 className="text-[clamp(32px,3.8vw,60px)] font-extrabold leading-[1.12] tracking-[-0.04em] text-white">

                <span className="block">
                  Don&apos;t Just Learn Code.
                </span>

                <span className="mt-1 block text-[#F97316]">
                  Build Your Future.
                </span>

              </h2>

              {/* Orange Brush Underline */}

              <svg
                viewBox="0 0 220 14"
                fill="none"
                aria-hidden="true"
                className="training-brush mt-1.5 h-3 w-[180px] sm:w-[220px]"
              >
                <path
                  d="M3 10.5C48 3.2 132 1.8 216 6.2"
                  stroke="#F97316"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                <path
                  d="M28 12.2C84 7.6 146 6.8 194 8.6"
                  stroke="#FB923C"
                  strokeOpacity="0.65"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Description */}

            <p className="training-content mt-4 max-w-[620px] text-[15px] leading-[1.65] text-white/75 sm:text-[17px]">
              Learn from industry professionals, build real projects, and gain
              the practical experience to launch your career.
            </p>

            {/* Benefit Cards */}

            <div className="training-content mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:gap-3">

              {benefits.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="group flex min-h-[58px] items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5 transition-[border-color,background-color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#F97316]/60 hover:bg-white/[0.07]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/14 text-[#F97316]">
                    <Icon size={17} aria-hidden="true" />
                  </span>

                  <span className="text-[13px] font-semibold leading-snug text-white xl:text-[14px]">
                    {label}
                  </span>
                </div>
              ))}

            </div>

            {/* CTA Buttons */}

            <div className="training-content mt-5 flex flex-wrap items-center gap-3 sm:gap-3.5">

              <Link
                to="/about"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#F97316] bg-[#F97316] px-6 py-3 text-sm leading-5 font-semibold text-white transition-[background-color,border-color,box-shadow,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#EA580C] hover:bg-[#EA580C] hover:shadow-[0_10px_24px_-8px_rgba(249,115,22,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore CCWS Academy

                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <Link
                to="/offline-program/full-stack-development"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/80 bg-transparent px-6 py-3 text-sm leading-5 font-semibold text-white transition-[background-color,border-color,color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View Programs

                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>

            </div>
          </div>
        </div>

        {/* ================= RIGHT PANEL ================= */}

        <div className="relative flex items-center justify-center lg:justify-end overflow-visible bg-[#FFF5EB] px-[5%] pt-12 pb-16 lg:py-10 lg:pl-8 lg:pr-[max(5vw,calc((100vw-1440px)/2))]">

          {/* Subtle Background Glow */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[72%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-400/10 blur-[72px]"
          />

          {/* Main Illustration Container */}

          <div className="relative z-10 w-full max-w-[440px] sm:max-w-[490px] lg:max-w-[470px] xl:max-w-[540px] 2xl:max-w-[580px]">

            {/* ================= CIRCULAR ORBITAL RINGS ================= */}

            <svg
              viewBox="0 0 600 600"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-0 aspect-square w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 overflow-visible lg:w-[120%]"
            >

              <g className="training-orbit">

                {/* Outer Dotted Circle */}

                <circle
                  cx="300"
                  cy="300"
                  r="285"
                  stroke="#F97316"
                  strokeOpacity="0.65"
                  strokeWidth="1.8"
                  strokeDasharray="7 10"
                />

                {/* Inner Solid Circle */}

                <circle
                  cx="300"
                  cy="300"
                  r="268"
                  stroke="#F97316"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                {/* Orange Orbit Dots */}

                <circle
                  cx="300"
                  cy="15"
                  r="6"
                  fill="#F97316"
                />

                <circle
                  cx="585"
                  cy="300"
                  r="5"
                  fill="#FB923C"
                />

                <circle
                  cx="300"
                  cy="585"
                  r="6"
                  fill="#F97316"
                />

                <circle
                  cx="15"
                  cy="300"
                  r="5"
                  fill="#FB923C"
                />

              </g>
            </svg>

            {/* Classroom Training Image */}

            <div className="training-image relative z-10 overflow-hidden rounded-[22px] border border-orange-200/60 shadow-[0_22px_50px_-18px_rgba(0,0,0,0.22)]">

              <img
                src={classroomTrainingImg}
                alt="Students working on live coding projects"
                className="block aspect-[4/3] w-full object-cover object-center"
                loading="eager"
                decoding="async"
              />

            </div>

            {/* Floating Technology Badges */}

            {floatingBadges.map(({ label, icon: Icon, position }) => (
              <div
                key={label}
                className={`training-badge absolute z-20 ${position}`}
              >
                <div className="training-float flex items-center gap-2 rounded-xl border border-orange-100 bg-white px-2.5 py-2 shadow-md sm:px-3.5 sm:py-2.5">

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#F97316]">
                    <Icon size={15} aria-hidden="true" />
                  </span>

                  <span className="whitespace-nowrap text-[11px] font-bold text-[#111111] sm:text-[13px]">
                    {label}
                  </span>

                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
