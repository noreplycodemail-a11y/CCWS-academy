
import { useLayoutEffect, useRef } from "react";
import {
  Presentation,
  Layers,
  Award,
  BriefcaseBusiness,
  Monitor,
  Headset,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    id: "01",
    icon: Presentation,
    title: "Industry Expert Trainers",
    description: "Learn from Professionals",
  },
  {
    id: "02",
    icon: Layers,
    title: "Practical & Hands-on Training",
    description: "Real Projects. Real Skills.",
  },
  {
    id: "03",
    icon: Award,
    title: "Industry-Oriented Curriculum",
    description: "Job-Ready Courses",
  },
  {
    id: "04",
    icon: BriefcaseBusiness,
    title: "Placement Assistance",
    description: "We Support Your Career",
  },
  {
    id: "05",
    icon: Monitor,
    title: "Online & Offline Classes",
    description: "Learn Your Way",
  },
  {
    id: "06",
    icon: Headset,
    title: "Doubt Sessions & Extra Classes",
    description: "Personalized Attention",
  },
];

const AcademyHighlights = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const items = gsap.utils.toArray(
          ".highlight-item",
          section
        );

        gsap.set(
          section.querySelectorAll(".highlight-circle"),
          {
            scale: 0,
            autoAlpha: 0,
            transformOrigin: "center center",
          }
        );

        gsap.set(
          section.querySelectorAll(".highlight-content"),
          {
            y: 12,
            autoAlpha: 0,
          }
        );

        gsap.set(
          section.querySelectorAll(".highlight-connector"),
          {
            scaleX: 0,
            transformOrigin: "left center",
          }
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });

        items.forEach((item, index) => {
          const circle = item.querySelector(
            ".highlight-circle"
          );

          const content = item.querySelector(
            ".highlight-content"
          );

          const connector = item.querySelector(
            ".highlight-connector"
          );

          const position = index * 0.52;

          timeline.to(
            circle,
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.5,
              ease: "back.out(1.5)",
            },
            position
          );

          timeline.to(
            content,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.4,
              ease: "power2.out",
            },
            position + 0.15
          );

          if (connector) {
            timeline.to(
              connector,
              {
                scaleX: 1,
                duration: 0.3,
                ease: "power2.inOut",
              },
              position + 0.22
            );
          }
        });
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="CCWS Academy Highlights"
      className="relative w-full overflow-hidden bg-[#F8F4EE] py-8"
    >
      {/* Container - Same Width as Navbar */}
      <div className="relative mx-auto w-[90%] max-w-[1440px]">

        {/* Highlights Grid */}
        <div className="grid w-full grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-0 lg:gap-y-0">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="highlight-item group relative flex w-full min-w-0 flex-col items-center text-center"
              >
                {/* Connecting Dotted Line */}
                {index < highlights.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="highlight-connector pointer-events-none absolute left-1/2 top-[53px] z-0 hidden w-full border-t-2 border-dashed border-[#E6A16C] lg:block"
                  />
                )}

                {/* Circle Wrapper */}
                <div className="highlight-circle relative z-10">

                  {/* Outer Circle */}
                  <div className="relative flex h-[90px] w-[90px] items-center justify-center rounded-full border border-[#E9D5C4] bg-[#F8F4EE] transition-transform duration-500 ease-out group-hover:-translate-y-1 lg:h-[106px] lg:w-[106px] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">

                    {/* Orange Circular Border */}
                    <div className="flex h-[82px] w-[82px] items-center justify-center rounded-full border-[1.5px] border-[#F97316] lg:h-[96px] lg:w-[96px]">

                      {/* Black Inner Circle */}
                      <div className="relative flex h-[70px] w-[70px] items-center justify-center overflow-hidden rounded-full bg-linear-to-br from-[#303030] to-[#111111] lg:h-[84px] lg:w-[84px]">

                        {/* Hover Background */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-[#F97316] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
                        />

                        {/* Feature Icon */}
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.6}
                          className="relative z-10 h-8 w-8 text-[#FB923C] transition-colors duration-300 group-hover:text-white lg:h-[38px] lg:w-[38px] motion-reduce:transition-none"
                        />

                      </div>
                    </div>

                    {/* Number Badge */}
                    <span
                      aria-hidden="true"
                      className="absolute right-0 top-0 z-20 flex h-6 w-6 items-center justify-center rounded-full border-[3px] border-[#F8F4EE] bg-[#F97316] text-[9px] font-bold text-white lg:h-7 lg:w-7 lg:text-[10px]"
                    >
                      {item.id}
                    </span>

                  </div>
                </div>

                {/* Feature Content */}
                <div className="highlight-content mt-4 flex w-full flex-col items-center">

                  <h3 className="flex min-h-[44px] max-w-[190px] items-center justify-center text-[14px] font-bold leading-[1.4] text-[#111111] transition-colors duration-300 group-hover:text-[#EA580C] lg:text-[15px] xl:text-[16px] motion-reduce:transition-none">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#706A65] sm:text-[12px] xl:text-[13px]">
                    {item.description}
                  </p>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademyHighlights;
