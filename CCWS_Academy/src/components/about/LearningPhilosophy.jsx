import { useLayoutEffect, useRef } from "react";
import {
  Lightbulb,
  CodeXml,
  Layers,
  TrendingUp,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "@fontsource-variable/plus-jakarta-sans";

gsap.registerPlugin(ScrollTrigger);

const principles = [
  {
    id: "01",
    title: "Explore Ideas.",
    description:
      "Encourage curiosity and independent thinking.",
    icon: Lightbulb,
    position: "lg:col-start-1 lg:row-start-1",
  },
  {
    id: "02",
    title: "Learn by Doing.",
    description:
      "Turn concepts into skills through hands-on practice.",
    icon: CodeXml,
    position: "lg:col-start-3 lg:row-start-1",
  },
  {
    id: "03",
    title: "Create Solutions.",
    description:
      "Solve meaningful problems with real-world projects.",
    icon: Layers,
    position: "lg:col-start-1 lg:row-start-2",
  },
  {
    id: "04",
    title: "Evolve Together.",
    description:
      "Grow through mentorship, feedback and collaboration.",
    icon: TrendingUp,
    position: "lg:col-start-3 lg:row-start-2",
  },
];

const connections = principles.map(({ id }) => ({ id }));

const LearningPhilosophy = () => {
  const sectionRef = useRef(null);
  const frameworkRef = useRef(null);

  // Measure layout positions without including GSAP transforms.
  useLayoutEffect(() => {
    const framework = frameworkRef.current;
    if (!framework) return;
    const windowEl = framework.querySelector(".lp-window");
    const svg = framework.querySelector(".lp-connectors");
    const articles = [...framework.querySelectorAll(".lp-principle")];
    const position = (el) => {
      let x = 0, y = 0;
      for (let node = el; node && node !== framework; node = node.offsetParent) {
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };
    const measure = () => {
      if (!framework.clientWidth || !svg.getClientRects().length) return;
      svg.setAttribute("viewBox", `0 0 ${framework.clientWidth} ${framework.clientHeight}`);
      const center = position(windowEl);
      articles.forEach((article, i) => {
        const id = article.dataset.id;
        const box = position(article);
        const left = i % 2 === 0;
        const top = i < 2;
        const x1 = left ? center.x : center.x + center.w;
        const y1 = center.y + center.h * (top ? 0.35 : 0.65);
        const x2 = left ? box.x + box.w + 12 : box.x - 12;
        const y2 = box.y + box.h * 0.5;
        const mid = (x1 + x2) / 2;
        const d = `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`;
        svg.querySelectorAll(`[data-path="${id}"]`).forEach(path => path.setAttribute("d", d));
        const dot = svg.querySelector(`[data-dot="${id}"]`);
        dot.setAttribute("cx", x2);
        dot.setAttribute("cy", y2);
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    [framework, windowEl, ...articles].forEach(el => observer.observe(el));
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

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

        // Header animation
        tl.from(select(".lp-eyebrow"), {
          y: 15,
          autoAlpha: 0,
          duration: 0.5,
        });

        tl.from(
          select(".lp-heading"),
          {
            yPercent: 110,
            duration: 0.8,
          },
          0.15
        );

        tl.from(
          select(".lp-description"),
          {
            y: 15,
            autoAlpha: 0,
            duration: 0.6,
          },
          0.35
        );

        // Center coding window
        tl.from(
          select(".lp-center"),
          {
            scale: 0.65,
            autoAlpha: 0,
            duration: 0.9,
          },
          0.45
        );

        // Connecting lines animation
        select(".lp-draw-line").forEach((path, index) => {
          const length = 1;

          tl.fromTo(
            path,
            {
              strokeDasharray: length,
              strokeDashoffset: length,
            },
            {
              strokeDashoffset: 0,
              duration: 0.8,
              ease: "power2.inOut",
            },
            0.8 + index * 0.12
          );
        });

        // Principles reveal
        tl.from(
          select(".lp-principle"),
          {
            y: 25,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.15,
          },
          1.1
        );

        // Connection dots
        tl.from(
          select(".lp-dot"),
          {
            scale: 0,
            transformOrigin: "50% 50%",
            duration: 0.4,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          1.2
        );

        // Orange underline
        tl.from(
          select(".lp-accent"),
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.5,
            stagger: 0.1,
          },
          1.4
        );

        // Bottom tagline
        tl.from(
          select(".lp-bottom"),
          {
            y: 15,
            autoAlpha: 0,
            duration: 0.5,
          },
          1.7
        );

        // Continuous floating animation
        const floating = gsap.to(select(".lp-floating"), {
          y: -3,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          paused: true,
        });

        const visibilityTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => {
            if (isActive) {
              floating.play();
            } else {
              floating.pause();
            }
          },
        });

        if (visibilityTrigger.isActive) {
          floating.play();
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  const handleMouseEnter = (id) => {
    frameworkRef.current?.setAttribute("data-active", id);
  };

  const handleMouseLeave = () => {
    frameworkRef.current?.removeAttribute("data-active");
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="learning-philosophy-heading"
      className="relative w-full overflow-hidden bg-[#F8F4EE] py-9 sm:py-11 lg:py-12"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      {/* Connecting line hover effect */}
      <style>{`
        .lp-connection {
          transition: stroke 0.35s ease,
                      stroke-width 0.35s ease,
                      opacity 0.35s ease;
        }

        .lp-framework[data-active="01"] .lp-connection-01,
        .lp-framework[data-active="02"] .lp-connection-02,
        .lp-framework[data-active="03"] .lp-connection-03,
        .lp-framework[data-active="04"] .lp-connection-04 {
          stroke: #EA580C;
          stroke-width: 2.5;
          opacity: 1;
        }
      `}</style>

      {/* Background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F97316]/5 blur-[110px]"
      />

      {/* Main Container */}
      <div className="relative mx-auto w-[90%] max-w-[1440px]">

        {/* =============== SECTION HEADER =============== */}

        <div className="text-center">

          {/* Eyebrow */}
          <div className="lp-eyebrow flex items-center justify-center gap-3">
            <span className="h-[2px] w-7 bg-[#EA580C]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EA580C] sm:text-[12px]">
              Our Learning Philosophy
            </span>

            <span className="h-[2px] w-7 bg-[#EA580C]" />
          </div>

          {/* Heading */}
          <h2
            id="learning-philosophy-heading"
            className="mt-4 overflow-hidden pb-2 text-[clamp(30px,3.7vw,54px)] font-extrabold leading-[1.2] tracking-[-0.05em] text-[#141414]"
          >
            <span className="lp-heading block">
              Think. Create.{" "}
              <span className="text-[#EA580C]">
                Transform.
              </span>
            </span>
          </h2>

          {/* Description */}
          <p className="lp-description mx-auto mt-2 max-w-[700px] text-[14px] font-medium leading-relaxed text-[#65615C] sm:text-[15px] lg:text-[16px]">
            Where curiosity meets creativity and learning
            becomes experience.
          </p>
        </div>

        {/* =============== LEARNING FRAMEWORK =============== */}

        <div
          ref={frameworkRef}
          className="lp-framework relative mt-8 grid items-center gap-7 sm:grid-cols-2 lg:mt-7 lg:grid-cols-[minmax(0,1fr)_minmax(200px,0.8fr)_minmax(0,1fr)] lg:grid-rows-2 lg:gap-x-16 lg:gap-y-5 xl:gap-x-24"
        >

          {/* =============== SVG CONNECTING LINES =============== */}

          <svg
            aria-hidden="true"
            viewBox="0 0 1200 340"
            preserveAspectRatio="none"
            fill="none"
            className="pointer-events-none lp-connectors absolute inset-0 hidden h-full w-full lg:block"
          >
            {connections.map((connection) => (
              <g key={connection.id}>

                {/* Dotted Base Line */}
                <path
                  data-path={connection.id}
                  stroke="#CBB39F"
                  strokeWidth="1.5"
                  strokeDasharray="5 6"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Animated Orange Line */}
                <path
                  data-path={connection.id}
                  pathLength={1}
                  className={`lp-draw-line lp-connection lp-connection-${connection.id}`}
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.35"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Endpoint Dot */}
                <circle
                  className="lp-dot"
                  data-dot={connection.id}
                  cx="0"
                  cy="0"
                  r="4"
                  fill="#EA580C"
                />
              </g>
            ))}
          </svg>

          {/* =============== CENTER CODING WINDOW =============== */}

          <div className="lp-center relative z-20 mx-auto flex w-full max-w-[310px] flex-col items-center justify-center sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">

            <div className="lp-floating relative w-full max-w-[220px]">

              {/* Back Layer 1 */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-[8deg] rounded-[20px] border border-[#DCC5B1] bg-[#E8D9CA]"
              />

              {/* Back Layer 2 */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-[5deg] rounded-[20px] border border-[#E5CBB6] bg-[#F0E3D7]"
              />

              {/* Main Coding Window */}
              <div className="lp-window relative overflow-hidden rounded-[20px] border border-[#363636] bg-linear-to-br from-[#282828] to-[#111111] p-3 shadow-[0_15px_35px_rgba(0,0,0,0.12)]">

                {/* Window Top Bar */}
                <div className="flex items-center justify-between rounded-lg bg-[#343434] px-3 py-3">

                  <div className="flex items-center gap-[5px]">
                    <span className="h-[7px] w-[7px] rounded-full bg-[#F97316]" />
                    <span className="h-[7px] w-[7px] rounded-full bg-[#777777]" />
                    <span className="h-[7px] w-[7px] rounded-full bg-[#555555]" />
                  </div>

                  <span className="font-mono text-[10px] text-[#B0B0B0]">
                    future.js
                  </span>
                </div>

                {/* Center Icon and Content */}
                <div className="flex flex-col items-center justify-center px-3 pb-5 pt-5">

                  <CodeXml
                    aria-hidden="true"
                    size={64}
                    strokeWidth={1.6}
                    className="text-[#F97316]"
                  />

                  <div className="mt-3 text-center">

                    <p className="text-[23px] font-extrabold leading-tight tracking-[-0.04em] text-white">
                      Build Your
                    </p>

                    <p className="mt-1 text-[25px] font-extrabold leading-tight tracking-[-0.04em] text-[#F97316]">
                      Potential.
                    </p>

                  </div>
                </div>

                {/* Bottom Decoration */}
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center gap-1.5 pb-2"
                >
                  <span className="h-[3px] w-5 rounded-full bg-[#F97316]" />
                  <span className="h-[3px] w-3 rounded-full bg-[#666666]" />
                  <span className="h-[3px] w-7 rounded-full bg-[#444444]" />
                </div>

              </div>
            </div>

            {/* Center Caption */}
            <p className="mt-5 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#927B69] sm:text-[11px]">
              Knowledge into Action
            </p>

          </div>

          {/* =============== FOUR LEARNING PRINCIPLES =============== */}

          {principles.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                data-id={item.id}
                onMouseEnter={() => handleMouseEnter(item.id)}
                onMouseLeave={handleMouseLeave}
                className={`lp-principle group relative z-10 w-full max-w-[310px] min-w-0 py-1 ${item.position} ${Number(item.id) % 2 === 0 ? "lg:justify-self-end" : "lg:justify-self-start"}`}
              >

                {/* Number and Icon */}
                <div className="flex items-center gap-5">

                  <span
                    aria-hidden="true"
                    className="select-none text-[44px] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_#CDB6A3] transition-all duration-500 group-hover:[-webkit-text-stroke:1px_#EA580C] sm:text-[52px]"
                  >
                    {item.id}
                  </span>

                  <Icon
                    aria-hidden="true"
                    size={34}
                    strokeWidth={1.5}
                    className="shrink-0 text-[#EA580C] transition-transform duration-500 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-110"
                  />

                </div>

                {/* Title */}
                <h3 className="mt-3 text-[clamp(21px,2vw,29px)] font-extrabold leading-tight tracking-[-0.035em] text-[#141414] transition-colors duration-300 group-hover:text-[#EA580C]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-2 max-w-[290px] text-[14px] font-medium leading-[1.8] text-[#65615C] sm:text-[15px]">
                  {item.description}
                </p>

                {/* Orange Underline */}
                <div className="lp-accent mt-4 h-[2px] w-9 bg-[#EA580C] transition-all duration-500 group-hover:w-16" />

              </article>
            );
          })}

        </div>

        {/* =============== BOTTOM TAGLINE =============== */}

        <div className="lp-bottom mt-6 border-t border-[#D9D0C7] pt-4 text-center lg:mt-7">

          <p className="text-[14px] font-bold tracking-[-0.02em] text-[#141414] sm:text-[16px] lg:text-[17px]">
            Learning is not just a process.{" "}
            <span className="text-[#EA580C]">
              It&apos;s a transformation.
            </span>
          </p>

        </div>
      </div>
    </section>
  );
};

export default LearningPhilosophy;