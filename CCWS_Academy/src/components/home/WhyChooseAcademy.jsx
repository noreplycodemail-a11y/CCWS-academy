
import { useLayoutEffect, useRef, useId } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const benefits = [
  {
    id: 1,
    icon: "code",
    title: "Industry-Focused Training",
    description: "Learn skills aligned with industry needs.",
  },
  {
    id: 2,
    icon: "layers",
    title: "Real-World Projects",
    description: "Build practical experience with live projects.",
  },
  {
    id: 3,
    icon: "graduation",
    title: "Expert Mentorship",
    description: "Get guidance from experienced professionals.",
  },
  {
    id: 4,
    icon: "growth",
    title: "Career Support",
    description: "Prepare confidently for your next opportunity.",
  },
];

const positions = [
  { x: 65, y: 55 },
  { x: 120, y: 165 },
  { x: 120, y: 275 },
  { x: 65, y: 385 },
];

// Black and orange custom icons
const BenefitIcon = ({ type, className = "" }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#171717"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {type === "code" && (
        <>
          <path d="M7 6 1.5 12 7 18" />
          <path d="m17 6 5.5 6-5.5 6" />
          <path d="m14 3-4 18" stroke="#FF7900" />
        </>
      )}

      {type === "layers" && (
        <>
          <path d="m12 2 10 5-10 5L2 7 12 2Z" />
          <path d="m2 12 10 5 10-5" stroke="#FF7900" />
          <path d="m2 17 10 5 10-5" />
        </>
      )}

      {type === "graduation" && (
        <>
          <path d="m12 3 11 6-11 6L1 9l11-6Z" />
          <path d="M5 11v6c4 4 10 4 14 0v-6" />
          <path d="M23 9v9" stroke="#FF7900" />
        </>
      )}

      {type === "growth" && (
        <>
          <path d="m2 20 7-8 5 5 8-12" />
          <path d="M15 5h7v7" stroke="#FF7900" />
          <path d="m14 17 8-12" stroke="#FF7900" />
        </>
      )}
    </svg>
  );
};

const WhyChooseAcademy = () => {
  const sectionRef = useRef(null);
  const gradientId = useId();

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        // Left content animation
        tl.from(".why-content", {
          x: -24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          clearProps: "transform,opacity",
        });

        // Brush underline animation
        tl.from(
          ".why-underline",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.65,
            clearProps: "transform",
          },
          "-=0.4"
        );

        // Curved connector animation
        const curve =
          sectionRef.current?.querySelector(".why-curve");

        if (curve) {
          const length = curve.getTotalLength();

          tl.fromTo(
            curve,
            {
              strokeDasharray: length,
              strokeDashoffset: length,
            },
            {
              strokeDashoffset: 0,
              duration: 1.1,
              ease: "power2.inOut",
            },
            "-=0.5"
          );
        }

        // Curve endpoints
        tl.from(
          ".why-curve-dot",
          {
            scale: 0,
            transformOrigin: "center center",
            duration: 0.3,
            stagger: 0.1,
          },
          "-=0.7"
        );

        // Benefits stagger animation
        tl.from(
          ".why-benefit",
          {
            x: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          "-=0.7"
        );

        // Floating graduation cap
        gsap.to(".why-cap", {
          y: -6,
          rotation: 4,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-choose"
      className="
        relative w-full overflow-hidden
        bg-[#FFF8F2]
        px-4 md:px-8
        py-12 md:py-14 lg:py-16
      "
    >
      {/* Same container width as Navbar */}
      <div className="relative mx-auto w-full max-w-[1280px]">
        <div
          className="
            grid grid-cols-1 items-center
            gap-10 md:gap-12
            lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)]
            lg:gap-0
          "
        >
          {/* ============= LEFT CONTENT ============= */}

          <div className="relative lg:pr-8">

            {/* Eyebrow */}
            <div className="why-content mb-4 flex items-center gap-3">
              <span
                className="h-[2px] w-10 rounded-full bg-[#FF7900]"
                aria-hidden="true"
              />

              <span
                className="
                  text-xs md:text-[15px]
                  font-bold uppercase
                  tracking-[0.16em]
                  text-[#E86C00]
                "
              >
                Why Choose
              </span>
            </div>

            {/* Main Heading */}
            <div className="why-content relative w-fit max-w-full">

              {/* Floating Graduation Cap */}
              <div
                aria-hidden="true"
                className="
                  why-cap pointer-events-none
                  absolute -top-[70px] -right-[50px]
                  hidden xl:flex
                  h-[62px] w-[62px]
                  items-center justify-center
                  rounded-full bg-[#FFEAD7]
                  shadow-[0_8px_25px_rgba(255,121,0,0.10)]
                "
              >
                <BenefitIcon
                  type="graduation"
                  className="h-9 w-9 rotate-[18deg]"
                />

                <span
                  className="
                    absolute -left-2 top-1
                    h-2.5 w-[3px] -rotate-45
                    rounded-full bg-[#FF7900]
                  "
                />

                <span
                  className="
                    absolute -top-2 left-3
                    h-2.5 w-[3px] -rotate-12
                    rounded-full bg-[#FF7900]
                  "
                />
              </div>

              <h2
                className="
                  text-[clamp(34px,4vw,60px)]
                  font-extrabold
                  leading-[1.15]
                  tracking-[-0.04em]
                  text-[#111111]
                "
              >
                CCWS{" "}
                <span className="text-[#FF7900]">
                  Academy
                </span>
              </h2>

              {/* Brush Underline */}
              <svg
                viewBox="0 0 250 18"
                fill="none"
                aria-hidden="true"
                className="
                  why-underline
                  ml-5 mt-2
                  h-4 w-[180px]
                  md:w-[230px]
                "
              >
                <defs>
                  <linearGradient id={gradientId}>
                    <stop
                      offset="0%"
                      stopColor="#FF7900"
                    />

                    <stop
                      offset="100%"
                      stopColor="#FF7900"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                <path
                  d="M4 12 Q120 -5 246 9 Q120 2 4 17 Z"
                  fill={`url(#${gradientId})`}
                />
              </svg>
            </div>

            {/* Description */}
            <p
              className="
                why-content
                mt-5 max-w-[520px]
                text-[16px] md:text-[18px] xl:text-[19px]
                leading-[1.7]
                text-[#525252]
              "
            >
              A practical, industry-focused learning
              experience designed for real career growth.
            </p>

            {/* Know More Button */}
            <div className="why-content mt-7">
              <a
                href="#programs"
                className="
                  group inline-flex
                  items-center justify-center gap-3
                  rounded-full
                  bg-[#FF7900] text-white
                  px-8 py-3.5
                  text-base font-bold
                  shadow-[0_8px_22px_rgba(255,121,0,0.18)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:bg-[#111111]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-orange-500
                "
              >
                Know More

                <ArrowUpRight
                  size={19}
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                  "
                />
              </a>
            </div>
          </div>

          {/* ============= RIGHT BENEFITS ============= */}

          <div className="relative lg:h-[440px]">

            {/* Desktop Curved Connector */}
            <svg
              viewBox="0 0 170 440"
              fill="none"
              aria-hidden="true"
              className="
                pointer-events-none
                absolute left-0 top-0
                hidden lg:block
                h-[440px] w-[170px]
                overflow-visible
              "
            >
              <path
                className="why-curve"
                d="
                  M 8 6
                  C 36 12, 52 35, 65 55
                  Q 120 110, 120 165
                  L 120 275
                  Q 120 330, 65 385
                  C 52 405, 36 428, 8 434
                "
                stroke="#EDB47D"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Top Orange Dot */}
              <circle
                className="why-curve-dot"
                cx="8"
                cy="6"
                r="4"
                fill="#FF7900"
              />

              {/* Bottom Orange Dot */}
              <circle
                className="why-curve-dot"
                cx="8"
                cy="434"
                r="4"
                fill="#FF7900"
              />
            </svg>

            {/* Mobile and Tablet Connector */}
            <div
              aria-hidden="true"
              className="
                absolute bottom-8 top-8
                left-[28px] w-px
                bg-[#EDB47D]
                lg:hidden
              "
            />

            {/* Benefits List */}
            <div className="relative flex flex-col gap-7 lg:block">

              {benefits.map((benefit, index) => {
                const position = positions[index];

                return (
                  <div
                    key={benefit.id}
                    style={{
                      "--item-left": `${position.x - 38}px`,
                      "--item-top": `${position.y - 38}px`,
                    }}
                    className="
                      why-benefit group
                      relative flex items-center
                      gap-4
                      lg:absolute
                      lg:left-[var(--item-left)]
                      lg:top-[var(--item-top)]
                      lg:right-0
                      xl:gap-5
                    "
                  >
                    {/* Circular Icon */}
                    <div
                      className="
                        relative z-10
                        flex h-14 w-14
                        lg:h-[76px] lg:w-[76px]
                        shrink-0
                        items-center justify-center
                        rounded-full
                        border border-[#EBC8A8]
                        bg-[#FFFCF8]
                        shadow-[0_6px_20px_rgba(255,121,0,0.09)]
                        transition-all duration-300
                        group-hover:scale-105
                        group-hover:border-[#FF7900]
                        group-hover:bg-[#FFF0E1]
                        group-hover:shadow-[0_8px_25px_rgba(255,121,0,0.18)]
                      "
                    >
                      <BenefitIcon
                        type={benefit.icon}
                        className="
                          h-7 w-7
                          lg:h-[34px] lg:w-[34px]
                          transition-transform duration-300
                          group-hover:scale-110
                        "
                      />
                    </div>

                    {/* Orange Vertical Divider */}
                    <span
                      aria-hidden="true"
                      className="
                        hidden sm:block
                        h-10 w-[1.5px]
                        shrink-0 rounded-full
                        bg-[#FF7900]
                        transition-all duration-300
                        group-hover:h-12
                      "
                    />

                    {/* Benefit Content */}
                    <div
                      className="
                        min-w-0
                        transition-transform duration-300
                        group-hover:translate-x-1
                      "
                    >
                      <h3
                        className="
                          text-[19px]
                          lg:text-[22px]
                          xl:text-[25px]
                          font-extrabold
                          leading-[1.3]
                          tracking-[-0.025em]
                          text-[#111111]
                          transition-colors duration-300
                          group-hover:text-[#E86C00]
                        "
                      >
                        {benefit.title}
                      </h3>

                      <p
                        className="
                          mt-1.5
                          text-[14px]
                          lg:text-[15px]
                          xl:text-[17px]
                          leading-[1.6]
                          text-[#525252]
                        "
                      >
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseAcademy;
