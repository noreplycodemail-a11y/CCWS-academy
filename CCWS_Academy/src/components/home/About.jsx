
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  CodeXml,
  Layers,
  Layers3,
  GraduationCap,
  Users,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import studentsImage from "../../assets/images/about-student.jpg";
import mentorshipImage from "../../assets/images/about-mentor.png";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: CodeXml,
    title: "Practical Learning",
    description:
      "Gain real skills through hands-on training and live projects.",
  },
  {
    icon: Layers3,
    title: "Live Projects",
    description:
      "Work on industry-relevant projects and build your portfolio.",
  },
  {
    icon: GraduationCap,
    title: "Expert Mentorship",
    description:
      "Learn from industry professionals and get career guidance.",
  },
];

const highlights = [
  {
    icon: CodeXml,
    title: "Industry-Focused Training",
  },
  {
    icon: Layers,
    title: "Real-World Projects",
  },
  {
    icon: Users,
    title: "Career Support",
  },
];

const About = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
          defaults: {
            duration: 0.9,
            ease: "power3.out",
          },
        });

        timeline
          .from(".about-reveal", {
            y: 35,
            opacity: 0,
            stagger: 0.12,
          })
          .from(
            ".about-circle",
            {
              scale: 0.75,
              opacity: 0,
            },
            0.2
          )
          .from(
            ".about-main-image",
            {
              x: 45,
              opacity: 0,
              clipPath: "inset(0 0 0 100%)",
            },
            0.3
          )
          .from(
            ".about-small-image",
            {
              y: 40,
              opacity: 0,
              clipPath: "inset(100% 0 0 0)",
            },
            0.6
          )
          .from(
            ".about-decoration",
            {
              opacity: 0,
              scale: 0.8,
              stagger: 0.1,
            },
            0.8
          );

        const highlightsTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".about-highlights-strip",
            start: "top bottom-=12",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        highlightsTimeline
          .from(".about-highlights-strip", {
            y: 32,
            opacity: 0,
            duration: 0.75,
            clearProps: "transform,opacity",
          })
          .from(
            ".about-highlight-item",
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              stagger: 0.12,
              clearProps: "transform,opacity",
            },
            0.18
          );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden
      bg-[#FFF5EE] pt-16 sm:pt-20 lg:pt-24 pb-8 sm:pb-10"
    >
      <div
        className="mx-auto w-[90%] max-w-[1440px]
        grid grid-cols-1 lg:grid-cols-[52%_48%]
        items-center gap-y-12"
      >
        {/* ================= LEFT CONTENT ================= */}

        <div className="relative z-20 lg:pr-10">

          {/* Eyebrow */}
          <div
            className="about-reveal flex items-center
            gap-3 mb-5"
          >
            <span
              className="w-2.5 h-2.5 rounded-full
              bg-primary shrink-0"
            />

            <span
              className="text-primary text-xs sm:text-sm
              font-bold tracking-[0.12em] uppercase"
            >
              About CCWS Academy
            </span>

            <span
              className="hidden sm:block w-20 h-px
              bg-primary/60"
            />
          </div>

          {/* Main Heading */}
          <h2
            className="about-reveal font-extrabold
            text-[clamp(30px,3.1vw,52px)]
            leading-[1.15] tracking-[-0.045em]
            text-[#111111]"
          >
            <span className="block">
              Beyond Learning.
            </span>

            <span className="block text-primary mt-1">
              Towards Real-World Development.
            </span>
          </h2>

          {/* Description */}
          <p
            className="about-reveal mt-6
            text-[15px] sm:text-base lg:text-[17px]
            leading-[1.85] text-[#626262]
            max-w-[650px]"
          >
            CCWS Academy aims to bridge the gap between
            academic knowledge and practical software
            development. Our approach focuses on building
            strong technical foundations, exploring modern
            technologies, and transforming ideas into
            real-world digital solutions.
          </p>

          {/* Learning Features */}
          <div className="mt-7 space-y-5">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="about-reveal group
                  flex items-center gap-4 sm:gap-5"
                >
                  {/* Feature Icon */}
                  <div
                    className="w-[58px] h-[58px]
                    sm:w-[64px] sm:h-[64px]
                    shrink-0 rounded-2xl
                    bg-[#FCE7D5] text-primary
                    flex items-center justify-center
                    transition-all duration-300
                    group-hover:bg-primary
                    group-hover:text-white
                    group-hover:-translate-y-1"
                  >
                    <Icon size={30} strokeWidth={1.8} />
                  </div>

                  {/* Feature Content */}
                  <div
                    className="border-l border-primary/30
                    pl-4 sm:pl-5"
                  >
                    <h3
                      className="text-[#111111]
                      text-lg sm:text-xl
                      font-extrabold tracking-tight"
                    >
                      {feature.title}
                    </h3>

                    <p
                      className="text-[#666666]
                      text-sm sm:text-[15px]
                      leading-relaxed mt-1"
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>

          {/* Explore Button */}
          <div className="about-reveal mt-8">
            <Link
              to="/offline-program/full-stack-development"
              className="group inline-flex items-center
              justify-center gap-3 rounded-full
              bg-white text-[#111111]
              border border-[#111111]/12
              px-7 py-4 text-sm sm:text-base
              font-bold transition-all duration-300
              hover:bg-primary hover:text-white hover:border-primary"
            >
              Explore Our Programs

              <ArrowUpRight
                size={20}
                className="transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>

        {/* ================= RIGHT IMAGE COMPOSITION ================= */}

        <div
          className="relative w-full max-w-[590px]
          mx-auto lg:ml-auto lg:mr-0 aspect-[1/1] sm:aspect-[1.05/1]
          lg:aspect-[1/1]"
        >
          {/* Orange Outline Circle */}
          <div
            className="about-circle absolute
            top-[5%] left-[6%]
            w-[87%] aspect-square
            rounded-full border-2 border-primary"
          />

          {/* Solid Orange Circle */}
          <div
            className="about-decoration absolute
            bottom-[12%] left-[0%]
            w-[31%] aspect-square
            rounded-full bg-gradient-to-br
            from-[#FFA500] to-[#FF6500]"
          />

          {/* Main Students Image */}
          <div
            className="absolute top-[13%] left-[12%]
            w-[72%] h-[73%] z-10 rotate-[4deg]"
          >
            <div
              className="about-main-image w-full h-full
              overflow-hidden rounded-[32px]
              border-[7px] border-white
              shadow-[0_15px_40px_rgba(0,0,0,0.10)]
              group"
            >
              <img
                src={studentsImage}
                alt="Students learning software development together"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover
                transition-transform duration-700
                group-hover:scale-105"
              />
            </div>
          </div>

          {/* Small Mentorship Image */}
          <div
            className="absolute bottom-[4%] right-[1%]
            w-[55%] h-[43%] z-20 -rotate-[5deg]"
          >
            <div
              className="about-small-image w-full h-full
              overflow-hidden rounded-[26px]
              border-[6px] border-white
              shadow-[0_12px_30px_rgba(0,0,0,0.13)]
              group"
            >
              <img
                src={mentorshipImage}
                alt="Expert mentor guiding students during practical training"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover
                transition-transform duration-700
                group-hover:scale-105"
              />
            </div>
          </div>

          {/* Dotted Curved Arrow */}
          <svg
            className="about-decoration absolute
            top-[2%] right-[0%] w-[24%]
            z-30 pointer-events-none"
            viewBox="0 0 160 150"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 25 C105 -35 180 65 100 125"
              stroke="#111111"
              strokeWidth="3"
              strokeDasharray="9 7"
              strokeLinecap="round"
            />

            <path
              d="M105 105 L98 128 L120 122"
              stroke="#111111"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Orange Decorative Strokes */}
          <svg
            className="about-decoration absolute
            right-0 top-[40%] w-[10%]
            z-30 pointer-events-none"
            viewBox="0 0 65 75"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 28 L23 5 M23 43 L47 25 M30 60 L60 51"
              stroke="#F97316"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </svg>

          {/* Orange Dot Pattern */}
          <div
            className="about-decoration absolute
            bottom-[0%] left-[17%]
            w-[100px] h-[65px]
            opacity-80 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(#F97316 1.8px, transparent 1.8px)",
              backgroundSize: "17px 17px",
            }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* ================= HIGHLIGHTS STRIP ================= */}
      <div
        className="about-highlights-strip relative mx-auto w-[90%] max-w-[1440px]
        mt-12 sm:mt-14 lg:mt-16 overflow-hidden rounded-[20px]
        bg-gradient-to-r from-[#111111] to-[#262626]
        px-6 py-4 sm:px-8 md:px-6 md:py-5 lg:px-10
        shadow-[0_14px_35px_rgba(17,17,17,0.12)]"
      >
        {/* Subtle Abstract Background Pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 50%, rgba(249,115,22,0.08), transparent 42%), radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 22px 22px",
          }}
          aria-hidden="true"
        />

        <div
          className="relative z-10 grid grid-cols-1 md:grid-cols-3
          md:min-h-[64px] items-center
          divide-y divide-white/12 md:divide-y-0 md:divide-x"
        >
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="about-highlight-item group flex items-center
                md:justify-center gap-3.5 sm:gap-4
                py-4 first:pt-1 last:pb-1
                md:py-2 md:first:pt-2 md:last:pb-2 md:px-5 lg:px-6 md:first:pl-2 md:last:pr-2"
              >
                <Icon
                  size={28}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="shrink-0 text-[#F97316]
                  transition-transform duration-300 ease-out
                  group-hover:-translate-y-0.5 group-hover:translate-x-0.5
                  motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                />

                <span
                  className="text-white font-semibold
                  text-[15px] lg:text-[16px] xl:text-[17px]
                  leading-snug tracking-[-0.01em]"
                >
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
