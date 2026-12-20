import { useLayoutEffect, useRef } from "react";
import { GraduationCap, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "@fontsource-variable/plus-jakarta-sans";

import mentor1 from "../../assets/images/Suresh Kumar.webp";
import mentor2 from "../../assets/images/Abhay Vishwakarma.webp";
import mentor3 from "../../assets/images/Irshad Ali.webp";

gsap.registerPlugin(ScrollTrigger);

const mentors = [
  {
    id: "01",
    name: "Development",
    designation: "Industry Mentor",
    image: mentor1,
    shape: "rounded-t-[150px] rounded-b-lg",
    background: "bg-[#EAE2D8]",
    position: "",
  },
  {
    id: "02",
    name: "Full Stack Development",
    designation: "Design Mentor",
    image: mentor2,
    shape: "rounded-b-[150px] rounded-t-lg",
    background: "bg-[#F5D6BD]",
    position: "sm:mt-9",
  },
  {
    id: "03",
    name: "Mern Stack Development",
    designation: "Technical Mentor",
    image: mentor3,
    shape: "rounded-t-[150px] rounded-b-lg",
    background: "bg-[#EAE2D8]",
    position: "",
  },
];

const OurMentors = () => {
  const sectionRef = useRef(null);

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

        // Eyebrow reveal
        tl.from(select(".mentor-eyebrow"), {
          y: 15,
          autoAlpha: 0,
          duration: 0.5,
        });

        // Heading animation
        tl.from(
          select(".mentor-heading-line"),
          {
            yPercent: 110,
            duration: 0.8,
            stagger: 0.12,
          },
          0.15
        );

        // Brush stroke animation
        tl.from(
          select(".mentor-brush"),
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
          },
          0.5
        );

        // Description and highlight
        tl.from(
          select(".mentor-description, .mentor-highlight"),
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.15,
          },
          0.45
        );

        // Outlined MENTORS text
        tl.from(
          select(".mentor-outline-text"),
          {
            clipPath: "inset(0% 100% 0% 0%)",
            duration: 1,
            ease: "power2.inOut",
          },
          0.25
        );

        // Alternating image reveal
        select(".mentor-image-mask").forEach(
          (image, index) => {
            tl.from(
              image,
              {
                clipPath:
                  index === 1
                    ? "inset(0% 0% 100% 0%)"
                    : "inset(100% 0% 0% 0%)",
                duration: 1,
                ease: "power3.inOut",
              },
              0.45 + index * 0.15
            );
          }
        );

        // Image zoom-out reveal
        tl.from(
          select(".mentor-photo"),
          {
            scale: 1.12,
            duration: 1.2,
            stagger: 0.15,
          },
          0.45
        );

        // Mentor details reveal
        tl.from(
          select(".mentor-information"),
          {
            y: 18,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.15,
          },
          1.1
        );

        // Bottom strip animation
        tl.from(
          select(".mentor-bottom-strip"),
          {
            y: 25,
            autoAlpha: 0,
            duration: 0.7,
          },
          1.4
        );
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="mentors-heading"
      className="relative w-full overflow-hidden bg-white py-9 sm:py-11 lg:py-12"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      {/* Main Container */}
      <div className="relative mx-auto w-[90%] max-w-[1440px]">

        {/* ================= EYEBROW ================= */}

        <div className="mentor-eyebrow flex items-center gap-3">

          <span className="h-[2px] w-8 shrink-0 bg-[#EA580C]" />

          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#EA580C] sm:text-[12px]">
            Meet the Minds Behind Your Growth
          </span>

        </div>

        {/* ================= MAIN GRID ================= */}

        <div className="mt-5 grid items-center gap-9 lg:mt-6 lg:grid-cols-[0.85fr_1.65fr] lg:gap-12 xl:gap-16">

          {/* ================= LEFT CONTENT ================= */}

          <div className="relative min-w-0">

            {/* Heading */}
            <h2
              id="mentors-heading"
              className="text-[clamp(34px,3.8vw,60px)] font-extrabold leading-[1.14] tracking-[-0.055em] text-[#141414]"
            >

              <span className="block overflow-hidden pb-1">
                <span className="mentor-heading-line block">
                  Learn from
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="mentor-heading-line block">
                  the Minds
                </span>
              </span>

              <span className="block overflow-hidden pb-1">
                <span className="mentor-heading-line block text-[#EA580C]">
                  That Build.
                </span>
              </span>

            </h2>

            {/* Orange Brush Stroke */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 18"
              fill="none"
              className="mentor-brush mt-1 h-[14px] w-[190px] sm:w-[230px]"
            >
              <path
                d="M2 13C65 1 177 -2 278 8C185 5 88 9 12 17L2 13Z"
                fill="#F97316"
              />
            </svg>

            {/* Description */}
            <p className="mentor-description mt-5 max-w-[390px] text-[14px] font-medium leading-[1.85] text-[#65615C] sm:text-[15px] lg:text-[16px]">
              Real industry professionals. Practical insights.
              Meaningful guidance for your journey in technology.
            </p>

            {/* Mentorship Highlight */}
            <div className="mentor-highlight mt-6 flex items-center gap-4 border-t border-[#E5DED6] pt-5">

              <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#FFF1E6]">

                <GraduationCap
                  aria-hidden="true"
                  size={29}
                  strokeWidth={1.6}
                  className="text-[#EA580C]"
                />

              </div>

              <div>

                <h3 className="text-[17px] font-extrabold tracking-[-0.025em] text-[#141414]">
                  Beyond Teaching.
                </h3>

                <p className="mt-1 text-[13px] font-medium text-[#777777]">
                  Mentoring future professionals.
                </p>

              </div>

            </div>

          </div>

          {/* ================= RIGHT MENTOR GALLERY ================= */}

          <div className="relative min-w-0">

            {/* Large Outline Text */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative flex justify-center"
            >

              <svg
                viewBox="0 0 720 120"
                className="mentor-outline-text w-full select-none"
              >
                <text
                  x="360"
                  y="102"
                  textAnchor="middle"
                  fontSize="126"
                  fontWeight="800"
                  letterSpacing="4"
                  fill="none"
                  stroke="#DED3C8"
                  strokeWidth="1"
                >
                  MENTORS
                </text>
              </svg>

            </div>

            {/* Mentor Images */}
            <div className="relative z-10 -mt-3 grid grid-cols-1 items-start gap-6 min-[480px]:grid-cols-2 sm:-mt-5 sm:grid-cols-3 sm:gap-4 xl:gap-6">

              {mentors.map((mentor) => (
                <article
                  key={mentor.id}
                  className={`group mx-auto w-full min-w-0 max-w-[280px] sm:max-w-none ${mentor.position}`}
                >

                  {/* Portrait Container */}
                  <div
                    className={`relative isolate aspect-[3/4] overflow-hidden ${mentor.shape} ${mentor.background}`}
                  >

                    {/* Image Reveal Mask */}
                    <div className="mentor-image-mask absolute inset-0 overflow-hidden">

                      {/* Hover Zoom */}
                      <div className="h-full w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06]">

                        <img
                          src={mentor.image}
                          alt={`${mentor.name} mentor`}
                          loading="lazy"
                          decoding="async"
                          className="mentor-photo h-full w-full object-cover object-top"
                        />

                      </div>

                    </div>

                    {/* Orange Hover Border */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 z-20 border-2 border-transparent transition-colors duration-500 group-hover:border-[#EA580C] ${mentor.shape}`}
                    />

                    {/* Image Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                  </div>

                  {/* ================= MENTOR DETAILS ================= */}

                  <div className="mentor-information mt-3">

                    <div className="flex items-center justify-between gap-2">

                      <div className="flex items-center gap-2">

                        <span className="text-[11px] font-bold tracking-wider text-[#EA580C]">
                          {mentor.id}
                        </span>

                        <span className="h-[1.5px] w-6 bg-[#EA580C] transition-all duration-500 group-hover:w-10" />

                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        size={19}
                        strokeWidth={1.7}
                        className="text-[#EA580C] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                      />

                    </div>

                    {/* Mentor Name */}
                    <h3 className="mt-2 break-words text-[16px] font-extrabold leading-tight tracking-[-0.035em] text-[#141414] transition-colors duration-300 group-hover:text-[#EA580C] xl:text-[20px]">
                      {mentor.name}
                    </h3>

                    {/* Designation */}
                    <p className="mt-1 text-[12px] font-medium leading-relaxed text-[#777777] sm:text-[13px]">
                      {mentor.designation}
                    </p>

                  </div>

                </article>
              ))}

            </div>

          </div>

        </div>

        {/* ================= BOTTOM BLACK STRIP ================= */}

        <div className="mentor-bottom-strip relative mt-8 overflow-hidden rounded-[10px] bg-[#141414] px-5 py-5 sm:px-7 lg:mt-9 lg:px-8">

          {/* Decorative Circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-20 h-[240px] w-[240px] rounded-full border border-white/[0.07]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-12 h-[170px] w-[170px] rounded-full border border-white/[0.07]"
          />

          {/* Strip Content */}
          <div className="relative flex items-center justify-between gap-5">

            <div>

              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#F97316]">
                The CCWS Mentorship Experience
              </p>

              <h3 className="mt-2 text-[clamp(20px,2.4vw,32px)] font-extrabold leading-tight tracking-[-0.04em] text-white">
                Learn from those who do.
              </h3>

            </div>

            {/* Decorative Arrow */}
            <div className="flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full border border-[#F97316]/50 sm:h-[52px] sm:w-[52px]">

              <ArrowUpRight
                aria-hidden="true"
                size={27}
                strokeWidth={1.5}
                className="text-[#F97316]"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default OurMentors;