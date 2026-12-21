import { useLayoutEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowDownRight,
  Clock3,
  Layers3,
  Laptop,
  CheckCircle2,
  BookOpen,
  CodeXml,
  BriefcaseBusiness,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "@fontsource-variable/plus-jakarta-sans";
import { programsData } from "../../data/programsData";

gsap.registerPlugin(ScrollTrigger);

const tabs = [
  "Overview",
  "Curriculum",
  "Projects",
  "Career Scope",
];

const formatNumber = (number) =>
  String(number).padStart(2, "0");

const orbitTechnologies = {
  "full-stack": ["HTML5", "React", "Node.js", "MongoDB"],
  "mern-stack": ["MongoDB", "Express", "React", "Node.js"],
  "web-development": ["HTML5", "CSS3", "JavaScript", "GitHub"],
  "ui-ux": ["Figma", "FigJam", "Design Systems"],
  "mobile-app": ["Flutter", "Dart", "Android", "REST APIs"],
  python: ["Python", "VS Code", "GitHub"],
  dsa: ["Data Structures", "Algorithms", "Programming"],
  internship: ["Git", "GitHub", "Development Tools"],
};

const technologyMarks = {
  HTML5: ["5", "#E44D26"], CSS3: ["3", "#1572B6"],
  JavaScript: ["JS", "#B58A00"], "Node.js": ["JS", "#539E43"],
  Express: ["ex", "#141414"], Flutter: ["F", "#027DFD"],
  Dart: ["D", "#0175C2"], Android: ["A", "#3D9B61"],
  Python: ["Py", "#3776AB"], "VS Code": ["<> ", "#007ACC"],
  Git: ["Git", "#F05032"], GitHub: ["GH", "#24292F"],
  FigJam: ["Fj", "#9747FF"],
};

const TechnologyMark = ({ name }) => {
  if (name === "React") return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
      {[0, 60, 120].map((angle) => <ellipse key={angle} cx="24" cy="24" rx="21" ry="8" stroke="#149ECA" strokeWidth="2" transform={`rotate(${angle} 24 24)`} />)}
      <circle cx="24" cy="24" r="4" fill="#149ECA" />
    </svg>
  );
  if (name === "MongoDB") return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" aria-hidden="true">
      <path d="M24 2C8 18 8 31 24 42C40 31 40 18 24 2Z" fill="#419A55" />
      <path d="M24 8V46" stroke="#236D38" strokeWidth="2" />
    </svg>
  );
  if (name === "Figma") return (
    <svg viewBox="0 0 32 48" className="h-9 w-9" aria-hidden="true">
      <path d="M8 0H16V16H8A8 8 0 0 1 8 0" fill="#F24E1E" />
      <path d="M16 0H24A8 8 0 0 1 24 16H16" fill="#FF7262" />
      <path d="M8 16H16V32H8A8 8 0 0 1 8 16" fill="#A259FF" />
      <circle cx="24" cy="24" r="8" fill="#1ABCFE" />
      <path d="M8 32H16V40A8 8 0 1 1 8 32" fill="#0ACF83" />
    </svg>
  );
  const mark = technologyMarks[name];
  return mark ? <span className="text-xl font-extrabold tracking-tight" style={{ color: mark[1] }}>{mark[0]}</span> : <CodeXml size={29} strokeWidth={1.7} className="text-[#EA580C]" />;
};

const TechnologyOrbit = ({ course, index }) => {
  const orbitRef = useRef(null);
  const names = orbitTechnologies[course.id] || course.technologies.slice(0, 4);
  const positions = names.length === 3
    ? [[50, 13], [18, 69], [82, 69]]
    : [[50, 12], [84, 48], [50, 84], [16, 48]];

  useLayoutEffect(() => {
    const root = orbitRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(root);
      const floating = gsap.timeline({ paused: true });
      select(".pd-orbit-float").forEach((node, i) => {
        floating.to(node, { y: i % 2 ? 7 : -7, duration: 2.5 + i * 0.25, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0);
      });
      floating.to(select(".pd-orbit-spin"), { rotation: 360, transformOrigin: "50% 50%", duration: 45, repeat: -1, ease: "none" }, 0);
      gsap.fromTo(select(".pd-orbit-entry"), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.55, stagger: 0.08, ease: "power2.out" });
      const trigger = ScrollTrigger.create({ trigger: root, start: "top bottom", end: "bottom top", onToggle: (self) => self.isActive ? floating.play() : floating.pause() });
      if (trigger.isActive) floating.play();
      return () => { trigger.kill(); floating.kill(); };
    }, root);
    return () => mm.revert();
  }, [course.id]);

  return (
    <div ref={orbitRef} className="relative mx-auto aspect-[1.15] w-full max-w-[440px] lg:mx-0" aria-label={`${course.name} technologies`}>
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.12),transparent_70%)]" />
      <svg aria-hidden="true" viewBox="0 0 440 380" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
        <circle cx="220" cy="182" r="136" stroke="#CDB9A6" strokeDasharray="3 6" />
        <circle cx="220" cy="182" r="104" stroke="#D9C8B7" />
        <g className="pd-orbit-spin">
          <ellipse cx="220" cy="182" rx="177" ry="74" transform="rotate(-30 220 182)" stroke="#EA580C" strokeOpacity=".65" />
          <ellipse cx="220" cy="182" rx="177" ry="74" transform="rotate(30 220 182)" stroke="#D9C8B7" strokeDasharray="4 6" />
          <circle cx="369" cy="92" r="4" fill="#EA580C" />
          <circle cx="71" cy="272" r="4" fill="#EA580C" />
        </g>
      </svg>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center pb-[4%]">
        <span className="pd-number select-none text-[clamp(100px,15vw,190px)] font-extrabold leading-none tracking-[-0.09em]" style={{ color: "transparent", WebkitTextStroke: "1.5px #BFA78F" }}>{formatNumber(index + 1)}</span>
      </div>
      {names.map((name, i) => (
        <div key={name} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${positions[i][0]}%`, top: `${positions[i][1]}%` }}>
          <div className="pd-orbit-entry">
            <div className="pd-orbit-float">
              <div title={name} className="group flex h-[58px] w-[58px] flex-col items-center justify-center gap-1 rounded-2xl border border-[#E5D8CA] bg-white shadow-[0_8px_25px_rgba(70,40,20,0.09)] transition-transform duration-300 hover:scale-110 motion-reduce:transition-none sm:h-[70px] sm:w-[70px]">
                <TechnologyMark name={name} />
                <span className="max-w-full px-1 text-center text-[8px] font-bold leading-tight text-[#655A50]">{name}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.2em] text-[#927D6B]">Technology Ecosystem</span>
    </div>
  );
};

const ProgramDetails = () => {
  const sectionRef = useRef(null);
  const summaryRef = useRef(null);
  const contentRef = useRef(null);
  const stageRef = useRef(null);

  const [searchParams, setSearchParams] = useSearchParams();

  const activeIndex = Math.max(
    0,
    programsData.findIndex(
      (item) => item.id === searchParams.get("course")
    )
  );

  const course = programsData[activeIndex];

  const [selection, setSelection] = useState({
    courseId: course.id,
    tab: "Overview",
    stage: 0,
  });

  const activeTab =
    selection.courseId === course.id
      ? selection.tab
      : "Overview";

  const activeStage =
    selection.courseId === course.id
      ? selection.stage
      : 0;

  const selectedStage = course.stages[activeStage];

  const handleCourseChange = (id) => {
    const params = new URLSearchParams(searchParams);

    params.set("course", id);

    setSearchParams(params, {
      replace: true,
      preventScrollReset: true,
    });

    setSelection({
      courseId: id,
      tab: "Overview",
      stage: 0,
    });
  };

  const handleTabChange = (tab) => {
    setSelection({
      courseId: course.id,
      tab,
      stage: activeStage,
    });
  };

  const handleStageChange = (stage) => {
    setSelection({
      courseId: course.id,
      tab: activeTab,
      stage,
    });
  };

  // Section entrance animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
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

      tl.from(select(".pd-eyebrow"), {
        y: 15,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          select(".pd-heading"),
          {
            yPercent: 110,
            duration: 0.8,
          },
          0.1
        )
        .from(
          select(".pd-description"),
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          0.3
        )
        .from(
          select(".pd-nav-item"),
          {
            y: 15,
            opacity: 0,
            stagger: 0.07,
            duration: 0.5,
          },
          0.4
        )
        .from(
          select(".pd-summary-wrapper"),
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          0.6
        )
        .from(
          select(".pd-info"),
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          0.8
        );
    }, section);

    return () => mm.revert();
  }, []);

  // Course change animation
  useLayoutEffect(() => {
    const summary = summaryRef.current;
    if (!summary) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(summary);

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.fromTo(
        select(".pd-course-title"),
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.7,
          stagger: 0.1,
        }
      )
        .fromTo(
          select(".pd-number"),
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          0
        )
        .fromTo(
          select(".pd-course-copy"),
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
          },
          0.2
        );
    }, summary);

    return () => mm.revert();
  }, [course.id]);

  // Tab transition
  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        content,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
        }
      );
    }, content);

    return () => mm.revert();
  }, [course.id, activeTab]);

  // Roadmap stage transition
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        stage,
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        }
      );
    }, stage);

    return () => mm.revert();
  }, [course.id, activeStage, activeTab]);

  const infoItems = [
    {
      icon: Clock3,
      value: course.duration,
      label: "Program Duration",
    },
    {
      icon: Layers3,
      value: `${formatNumber(course.stages.length)} Stages`,
      label: "Learning Roadmap",
    },
    {
      icon: Laptop,
      value: "Hands-on",
      label: "Training Approach",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="our-programs"
      className="relative w-full scroll-mt-24 overflow-hidden bg-white py-9 sm:py-11 lg:py-12"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      <div className="mx-auto w-[90%] max-w-[1440px]">

        {/* ================= HEADER ================= */}

        <div className="pd-eyebrow flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#EA580C]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#EA580C]">
              Find Your Specialization
            </span>
          </div>

          <span className="hidden text-[10px] font-medium uppercase tracking-[0.15em] text-[#A3978A] sm:block">
            The Program Collection / 08
          </span>
        </div>

        <div className="mt-4 overflow-hidden pb-2">
          <h2 className="pd-heading text-[clamp(30px,4vw,58px)] font-extrabold leading-[1.15] tracking-[-0.055em] text-[#141414]">
            Explore. Learn.{" "}
            <span className="text-[#EA580C]">
              Specialize.
            </span>
          </h2>
        </div>

        <p className="pd-description mt-2 max-w-[650px] text-sm leading-relaxed text-[#77716B] sm:text-[15px]">
          Discover the right program to turn your ambition
          into expertise. Explore what you'll learn, build
          and become.
        </p>

        {/* ================= COURSE NAVIGATION ================= */}

        <div className="mt-7 flex gap-7 overflow-x-auto border-b border-[#E5DED6] lg:justify-between [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          {programsData.map((item, index) => {
            const isActive = activeIndex === index;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCourseChange(item.id)}
                className="pd-nav-item group relative flex shrink-0 cursor-pointer flex-col items-start gap-2 pb-4 text-left"
              >
                <span
                  className={`text-[11px] font-semibold transition-colors ${
                    isActive
                      ? "text-[#EA580C]"
                      : "text-[#A99C90]"
                  }`}
                >
                  {formatNumber(index + 1)}
                </span>

                <span
                  className={`whitespace-nowrap text-[13px] font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-[#141414]"
                      : "text-[#77716B] group-hover:text-[#EA580C]"
                  }`}
                >
                  {item.name}
                </span>

                <span
                  className={`absolute bottom-0 left-0 h-[3px] w-full origin-left bg-[#EA580C] transition-transform duration-500 ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-50"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* ================= COURSE SUMMARY ================= */}

        <div className="pd-summary-wrapper mt-6">
          <div
            ref={summaryRef}
            className="relative isolate overflow-hidden rounded-[10px] border border-[#EAE1D7] bg-[#F8F4EE] px-5 py-6 sm:px-8 lg:px-10 lg:py-8"
          >

            <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
            <div className="relative z-10 min-w-0">

              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#EA580C]">
                Selected Program / {formatNumber(activeIndex + 1)}
              </p>

              <h3 className="mt-4">
                <span className="block overflow-hidden pb-1">
                  <span className="pd-course-title block text-[clamp(30px,4.5vw,76px)] font-extrabold leading-[1.1] tracking-[-0.06em] text-[#141414]">
                    {course.title}
                  </span>
                </span>

                <span className="block overflow-hidden pb-2">
                  <span className="pd-course-title block text-[clamp(30px,4.5vw,76px)] font-extrabold leading-[1.1] tracking-[-0.06em] text-[#EA580C]">
                    {course.highlight}
                  </span>
                </span>
              </h3>

              <div className="pd-course-copy">
                <p className="mt-3 max-w-[600px] text-sm leading-[1.85] text-[#6D665F] sm:text-[15px]">
                  {course.description}
                </p>

                <Link
                  to={`/apply?course=${course.id}`}
                  className="group mt-5 inline-flex items-center gap-4 rounded-full bg-[#141414] px-6 py-3 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#EA580C]"
                >
                  Enquire for Admission

                  <ArrowUpRight
                    size={17}
                    className="text-[#F97316] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </Link>
              </div>
            </div>

            <TechnologyOrbit course={course} index={activeIndex} />
            </div>

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DED1C4] pt-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#927D6B]">
                Practical Knowledge.
              </span>

              <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#EA580C]">
                Real-World Skills.
                <ArrowUpRight size={13} />
              </span>
            </div>
          </div>
        </div>

        {/* ================= BLACK INFORMATION STRIP ================= */}

        <div className="pd-info mt-4 grid grid-cols-1 rounded-[10px] bg-[#141414] px-5 py-4 sm:grid-cols-3 sm:px-7 lg:px-10">

          {infoItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`flex items-center gap-4 py-4 sm:py-2 ${
                  index !== 0
                    ? "border-t border-[#383838] sm:border-l sm:border-t-0 sm:pl-6 lg:pl-10"
                    : ""
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#62432E] bg-[#29221D]">
                  <Icon
                    size={21}
                    strokeWidth={1.6}
                    className="text-[#F97316]"
                  />
                </div>

                <div>
                  <h4 className="text-lg font-bold tracking-tight text-white lg:text-[23px]">
                    {item.value}
                  </h4>

                  <p className="mt-1 text-[11px] text-[#AFAFAF] sm:text-xs">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ================= INFORMATION TABS ================= */}

        <div className="mt-7 flex gap-8 overflow-x-auto border-b border-[#E5DED6] sm:gap-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              aria-pressed={activeTab === tab}
              onClick={() => handleTabChange(tab)}
              className={`relative shrink-0 cursor-pointer pb-4 text-[13px] font-semibold transition-colors sm:text-sm ${
                activeTab === tab
                  ? "text-[#EA580C]"
                  : "text-[#77716B] hover:text-[#141414]"
              }`}
            >
              {tab}

              <span
                className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#EA580C] transition-transform duration-300 ${
                  activeTab === tab
                    ? "scale-x-100"
                    : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* ================= DYNAMIC CONTENT ================= */}

        <div ref={contentRef} className="min-h-[220px] pt-7">

          {(activeTab === "Overview" ||
            activeTab === "Curriculum") && (
            <>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#EA580C]">
                    Your Learning Journey
                  </p>

                  <h3 className="mt-2 text-[clamp(23px,2.8vw,38px)] font-extrabold tracking-[-0.045em] text-[#141414]">
                    From Learning to{" "}
                    <span className="text-[#EA580C]">
                      Building.
                    </span>
                  </h3>
                </div>

                <ArrowDownRight
                  size={34}
                  strokeWidth={1.4}
                  className="hidden text-[#EA580C] sm:block"
                />
              </div>

              {/* ================= CONNECTED ROADMAP ================= */}

              <div className="relative mt-8 grid grid-cols-1 gap-y-5 md:grid-cols-4">

                {/* Desktop connecting line */}

                <div className="absolute left-[12.5%] right-[12.5%] top-[44px] hidden border-t-2 border-dashed border-[#DDCDBE] md:block">
                  <div
                    className="absolute -top-[2px] left-0 h-[2px] bg-[#EA580C] transition-[width] duration-700 ease-out motion-reduce:transition-none"
                    style={{
                      width: `${
                        (activeStage /
                          Math.max(course.stages.length - 1, 1)) *
                        100
                      }%`,
                    }}
                  />
                </div>

                {/* Mobile connecting line */}

                <div className="absolute bottom-10 left-[34px] top-10 border-l-2 border-dashed border-[#DDCDBE] md:hidden" />

                {course.stages.map((stage, index) => {
                  const isActive = activeStage === index;

                  return (
                    <button
                      key={`${course.id}-${index}`}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleStageChange(index)}
                      className="group relative z-10 flex cursor-pointer items-center gap-4 text-left md:flex-col md:gap-0 md:px-2 md:text-center"
                    >
                      {/* Outer circle */}

                      <div
                        className={`flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border border-dashed bg-white transition-colors duration-500 md:h-[88px] md:w-[88px] ${
                          isActive
                            ? "border-[#EA580C]"
                            : "border-[#D9C9B9]"
                        }`}
                      >
                        {/* Middle circle */}

                        <div className="flex h-[57px] w-[57px] items-center justify-center rounded-full border border-[#EA580C] bg-[#F8F4EE] md:h-[73px] md:w-[73px]">

                          {/* Inner circle */}

                          <div
                            className={`flex h-[46px] w-[46px] items-center justify-center rounded-full text-sm font-bold text-white transition-all duration-500 group-hover:scale-105 md:h-[60px] md:w-[60px] md:text-lg ${
                              isActive
                                ? "bg-[#EA580C] shadow-[0_5px_20px_rgba(234,88,12,0.22)]"
                                : "bg-[#141414] group-hover:bg-[#EA580C]"
                            }`}
                          >
                            {formatNumber(index + 1)}
                          </div>
                        </div>
                      </div>

                      <div className="md:mt-4">
                        <h4
                          className={`text-sm font-bold transition-colors lg:text-base ${
                            isActive
                              ? "text-[#EA580C]"
                              : "text-[#141414]"
                          }`}
                        >
                          {stage.title}
                        </h4>

                        <p className="mt-2 text-xs leading-relaxed text-[#77716B] lg:text-[13px]">
                          {stage.subtitle}
                        </p>

                        <ArrowDownRight
                          size={17}
                          className={`mt-2 transition-colors md:mx-auto ${
                            isActive
                              ? "text-[#EA580C]"
                              : "text-[#C6B8AC]"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* ================= SELECTED STAGE ================= */}

              <div className="mt-6 rounded-[10px] border border-[#E9DED2] bg-[#F8F4EE] p-5 sm:p-6">

                <div ref={stageRef}>
                  <div className="flex items-center gap-4">

                    <span className="text-[45px] font-extrabold leading-none tracking-[-0.06em] text-[#EA580C] sm:text-[55px]">
                      {formatNumber(activeStage + 1)}
                    </span>

                    <div className="h-12 w-px bg-[#D9C9B9]" />

                    <div className="flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#EA580C]">
                        Learning Stage
                      </p>

                      <h4 className="mt-1 text-lg font-bold text-[#141414] sm:text-xl">
                        {selectedStage.title}
                      </h4>
                    </div>

                    <BookOpen
                      size={26}
                      strokeWidth={1.5}
                      className="hidden text-[#EA580C] sm:block"
                    />
                  </div>

                  <div className="mt-5 grid gap-3 border-t border-[#E1D4C7] pt-4 sm:grid-cols-2 lg:grid-cols-3">

                    {selectedStage.topics.map((topic) => (
                      <div
                        key={topic}
                        className="flex items-center gap-2.5"
                      >
                        <CheckCircle2
                          size={16}
                          className="shrink-0 text-[#EA580C]"
                        />

                        <span className="text-[13px] font-medium leading-relaxed text-[#5E5852]">
                          {topic}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ================= OVERVIEW ================= */}

              {activeTab === "Overview" && (
                <div className="mt-7">
                  <h4 className="text-lg font-bold text-[#141414]">
                    Key Learning Outcomes
                  </h4>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {course.outcomes.map((outcome) => (
                      <div
                        key={outcome}
                        className="flex items-start gap-2"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-[#EA580C]"
                        />

                        <span className="text-[13px] leading-relaxed text-[#65615C]">
                          {outcome}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ================= COMPLETE CURRICULUM ================= */}

              {activeTab === "Curriculum" && (
                <div className="mt-7">
                  <h4 className="text-xl font-bold text-[#141414]">
                    Complete Course Curriculum
                  </h4>

                  <div className="mt-4 grid gap-5 md:grid-cols-2">
                    {course.stages.map((stage, index) => (
                      <div
                        key={stage.title}
                        className="border-t border-[#DED1C4] py-5"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-extrabold text-[#EA580C]">
                            {formatNumber(index + 1)}
                          </span>

                          <h5 className="font-bold text-[#141414]">
                            {stage.title}
                          </h5>
                        </div>

                        <div className="mt-4 space-y-3">
                          {stage.topics.map((topic) => (
                            <p
                              key={topic}
                              className="flex items-center gap-2 text-[13px] text-[#77716B]"
                            >
                              <CheckCircle2
                                size={15}
                                className="shrink-0 text-[#EA580C]"
                              />

                              {topic}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {/* ================= PROJECTS & CAREER SCOPE ================= */}

          {(activeTab === "Projects" ||
            activeTab === "Career Scope") && (
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EA580C]">
                {activeTab === "Projects"
                  ? "Learning Into Action"
                  : "Your Future Direction"}
              </p>

              <h3 className="mt-2 text-[clamp(25px,3vw,40px)] font-extrabold tracking-[-0.04em] text-[#141414]">
                {activeTab === "Projects"
                  ? "Turn Ideas Into "
                  : "Skills for Today. "}

                <span className="text-[#EA580C]">
                  {activeTab === "Projects"
                    ? "Applications."
                    : "Careers for Tomorrow."}
                </span>
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#77716B]">
                {activeTab === "Projects"
                  ? "Explore practical project examples related to your selected program."
                  : "Discover potential career paths related to the skills developed in this program."}
              </p>

              <div className="mt-5">

                {(activeTab === "Projects"
                  ? course.projects
                  : course.careers
                ).map((item, index) => {
                  const Icon =
                    activeTab === "Projects"
                      ? CodeXml
                      : BriefcaseBusiness;

                  return (
                    <div
                      key={item}
                      className="group flex items-center gap-4 border-b border-[#E5DED6] py-5"
                    >
                      <span className="text-3xl font-extrabold text-[#D4C2B1] transition-colors group-hover:text-[#EA580C]">
                        {formatNumber(index + 1)}
                      </span>

                      <Icon
                        size={23}
                        className="shrink-0 text-[#EA580C]"
                      />

                      <h4 className="flex-1 text-base font-semibold text-[#141414] sm:text-lg">
                        {item}
                      </h4>

                      <ArrowUpRight
                        size={20}
                        className="text-[#EA580C] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ================= TECHNOLOGIES ================= */}

        <div className="mt-7 border-y border-[#E5DED6] py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">

            <h4 className="shrink-0 text-sm font-bold text-[#141414]">
              Tools & Technologies
            </h4>

            <div className="flex flex-wrap gap-2">
              {course.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[#E5DED6] bg-[#F8F4EE] px-4 py-2 text-xs font-semibold text-[#65615C] transition-all duration-300 hover:border-[#EA580C] hover:bg-[#EA580C] hover:text-white"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ================= BOTTOM CTA ================= */}

        <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#EA580C]">
              Take Your Next Step
            </p>

            <h3 className="mt-2 text-[clamp(22px,2.5vw,34px)] font-extrabold tracking-[-0.04em] text-[#141414]">
              Learn with Purpose.{" "}
              <span className="text-[#EA580C]">
                Build with Confidence.
              </span>
            </h3>
          </div>

          <Link
            to={`/apply?course=${course.id}`}
            className="group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#141414] px-6 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#EA580C]"
          >
            Apply for this Program

            <ArrowUpRight
              size={17}
              className="text-[#F97316] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
            />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default ProgramDetails;
