import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import {
  deviceViewportSpecs,
  webDevProjectsData,
} from "../../../data/webDevProjectsData";

gsap.registerPlugin(ScrollTrigger);

const DEVICE_ICONS = {
  desktop: Monitor,
  tablet: Tablet,
  mobile: Smartphone,
};

const DEVICE_FRAME_STYLES = {
  desktop: {
    width: "100%",
    maxWidth: "430px",
    borderRadius: "12px",
  },
  tablet: {
    width: "260px",
    maxWidth: "260px",
    borderRadius: "18px",
  },
  mobile: {
    width: "168px",
    maxWidth: "168px",
    borderRadius: "24px",
  },
};

const MiniatureWebsite = ({ projectId, device }) => {
  const isDesktop = device === "desktop";
  const isTablet = device === "tablet";
  const isMobile = device === "mobile";

  if (projectId === "creative-portfolio") {
    return (
      <div className="h-full w-full bg-[#FAF7F2] p-3 flex flex-col justify-between text-[#141414]">
        {/* Navbar */}
        <div className="flex items-center justify-between border-b border-[#141414]/10 pb-1.5">
          <span className="text-[10px] font-extrabold tracking-tight">
            studio<span className="text-[#F97316]">.</span>
          </span>
          {isMobile ? (
            <span className="text-[8px] font-bold uppercase tracking-wider text-[#F97316]">
              Menu
            </span>
          ) : (
            <div className="flex items-center gap-2.5 text-[8px] font-medium text-[#57524C]">
              <span>Work</span>
              <span>About</span>
              <span>Contact</span>
            </div>
          )}
        </div>

        {/* Hero */}
        <div
          className={`my-auto py-1.5 ${
            isDesktop
              ? "grid grid-cols-12 items-center gap-3"
              : "flex flex-col gap-2"
          }`}
        >
          <div className={isDesktop ? "col-span-7 space-y-1" : "space-y-1"}>
            <span className="text-[7px] font-bold uppercase tracking-[0.16em] text-[#F97316]">
              Creative Portfolio
            </span>
            <h4
              className={`font-extrabold leading-[1.08] tracking-tight ${
                isMobile ? "text-[11px]" : "text-[13px]"
              }`}
            >
              Crafting Digital
              <span className="block text-[#F97316]">Experiences.</span>
            </h4>
            <span className="inline-block rounded-full bg-[#141414] px-2 py-0.5 text-[7px] font-semibold text-white">
              View Work
            </span>
          </div>

          {/* Geometric SVG */}
          <div
            className={`${
              isDesktop ? "col-span-5 flex justify-end" : "flex justify-start"
            }`}
          >
            <svg
              viewBox="0 0 64 64"
              className={isMobile ? "w-9 h-9" : "w-12 h-12"}
              aria-hidden="true"
            >
              <circle cx="32" cy="32" r="24" fill="#F97316" />
              <circle
                cx="32"
                cy="32"
                r="14"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeOpacity="0.65"
              />
              <rect
                x="26"
                y="26"
                width="12"
                height="12"
                rx="2"
                fill="#141414"
              />
            </svg>
          </div>
        </div>

        {/* Content Blocks */}
        <div
          className={`grid gap-1.5 pt-1.5 border-t border-[#141414]/10 ${
            isDesktop
              ? "grid-cols-3"
              : isTablet
              ? "grid-cols-2"
              : "grid-cols-1"
          }`}
        >
          {(isMobile ? ["Brand UI", "Web App"] : ["Brand UI", "Web App", "Motion"]).map(
            (item) => (
              <div
                key={item}
                className="rounded bg-white px-2 py-1 border border-[#141414]/8"
              >
                <p className="text-[7.5px] font-bold">{item}</p>
                <p className="text-[6.5px] text-[#655F59]">Case Study</p>
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (projectId === "business-website") {
    return (
      <div className="h-full w-full bg-white p-3 flex flex-col justify-between text-[#141414]">
        {/* Navbar */}
        <div className="flex items-center justify-between border-b border-[#141414]/10 pb-1.5">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-xs bg-[#F97316]" />
            <span className="text-[9.5px] font-extrabold tracking-tight">
              ApexCorp
            </span>
          </div>
          {isMobile ? (
            <span className="rounded bg-[#141414] px-1.5 py-0.5 text-[7px] font-semibold text-white">
              Menu
            </span>
          ) : (
            <div className="flex items-center gap-2 text-[7.5px] font-medium text-[#57524C]">
              <span>Services</span>
              <span>Solutions</span>
              <span className="rounded bg-[#F97316] px-1.5 py-0.5 text-white font-semibold">
                Contact
              </span>
            </div>
          )}
        </div>

        {/* Corporate Hero */}
        <div
          className={`my-auto rounded-lg bg-[#141414] text-white p-2.5 ${
            isDesktop
              ? "grid grid-cols-12 items-center gap-2"
              : "flex flex-col gap-1.5"
          }`}
        >
          <div className={isDesktop ? "col-span-8 space-y-1" : "space-y-1"}>
            <span className="text-[6.5px] font-bold uppercase tracking-wider text-[#F97316]">
              Enterprise Solutions
            </span>
            <h4
              className={`font-extrabold leading-tight ${
                isMobile ? "text-[10px]" : "text-[12px]"
              }`}
            >
              Scale Your Business Online.
            </h4>
          </div>
          <div className={isDesktop ? "col-span-4 flex justify-end" : ""}>
            <span className="inline-block rounded bg-[#F97316] px-2 py-1 text-[7px] font-semibold text-white">
              Get Quote
            </span>
          </div>
        </div>

        {/* Service Cards */}
        <div
          className={`grid gap-1.5 ${
            isDesktop
              ? "grid-cols-3"
              : isTablet
              ? "grid-cols-2"
              : "grid-cols-1"
          }`}
        >
          {(isMobile
            ? ["Strategy", "Cloud Setup"]
            : ["Strategy", "Cloud Setup", "Analytics"]
          ).map((service) => (
            <div
              key={service}
              className="rounded-md bg-[#F5F1EC] px-2 py-1.5 border border-[#141414]/8"
            >
              <p className="text-[7.5px] font-bold text-[#141414]">{service}</p>
              <p className="text-[6.5px] text-[#57524C]">24/7 Support</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Product Landing Page
  return (
    <div className="h-full w-full bg-[#141414] p-3 flex flex-col justify-between text-white">
      {/* Navbar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="text-[9.5px] font-extrabold tracking-tight">
          NOVA<span className="text-[#F97316]">.</span>X
        </span>
        {isMobile ? (
          <span className="text-[7.5px] font-semibold text-[#F97316]">
            Buy
          </span>
        ) : (
          <div className="flex items-center gap-2.5 text-[7.5px] text-white/70">
            <span>Specs</span>
            <span>Gallery</span>
            <span className="rounded-full bg-[#F97316] px-2 py-0.5 text-white font-semibold">
              Pre-order
            </span>
          </div>
        )}
      </div>

      {/* Product Hero */}
      <div
        className={`my-auto py-1.5 ${
          isDesktop
            ? "grid grid-cols-12 items-center gap-2"
            : "flex flex-col gap-2"
        }`}
      >
        <div className={isDesktop ? "col-span-7 space-y-1" : "space-y-1"}>
          <span className="text-[6.5px] font-bold uppercase tracking-widest text-[#F97316]">
            Next-Gen Audio
          </span>
          <h4
            className={`font-extrabold leading-tight ${
              isMobile ? "text-[10.5px]" : "text-[12.5px]"
            }`}
          >
            Pure Sound. Zero Limits.
          </h4>
          <span className="inline-block rounded-full bg-white text-[#141414] px-2.5 py-0.5 text-[7px] font-bold">
            Explore Specs
          </span>
        </div>

        {/* Geometric Product Illustration */}
        <div
          className={`${
            isDesktop ? "col-span-5 flex justify-end" : "flex justify-start"
          }`}
        >
          <svg
            viewBox="0 0 64 64"
            className={isMobile ? "w-9 h-9" : "w-12 h-12"}
            aria-hidden="true"
          >
            <rect
              x="14"
              y="12"
              width="36"
              height="40"
              rx="10"
              fill="#222226"
              stroke="#F97316"
              strokeWidth="2"
            />
            <circle cx="32" cy="32" r="9" fill="#F97316" />
            <circle cx="32" cy="32" r="3.5" fill="#141414" />
          </svg>
        </div>
      </div>

      {/* Product Highlights */}
      <div
        className={`grid gap-1.5 pt-1.5 border-t border-white/10 ${
          isDesktop
            ? "grid-cols-3"
            : isTablet
            ? "grid-cols-2"
            : "grid-cols-1"
        }`}
      >
        {(isMobile
          ? ["40h Battery", "Spatial Audio"]
          : ["40h Battery", "Spatial Audio", "USB-C Fast"]
        ).map((highlight) => (
          <div
            key={highlight}
            className="rounded bg-white/8 px-2 py-1 text-[7px] font-semibold text-white/90"
          >
            {highlight}
          </div>
        ))}
      </div>
    </div>
  );
};

const WebDevProjects = () => {
  const sectionRef = useRef(null);
  const deviceFrameRef = useRef(null);
  const standRef = useRef(null);
  const previewContentRef = useRef(null);
  const projectInfoRef = useRef(null);
  const deviceTweenRef = useRef(null);

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeDevice, setActiveDevice] = useState("desktop");

  const activeProject = webDevProjectsData[activeProjectIndex];
  const activeViewport =
    deviceViewportSpecs.find((d) => d.id === activeDevice)?.viewport ||
    "1440px";

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.from(".wd-proj-header", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
      })
        .from(
          ".wd-proj-studio",
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.3"
        )
        .from(
          ".wd-proj-info-item",
          {
            y: 12,
            opacity: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.35"
        )
        .from(
          ".wd-proj-device-wrap",
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.4"
        )
        .from(
          ".wd-proj-selector",
          {
            y: 14,
            opacity: 0,
            duration: 0.45,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!deviceFrameRef.current) return;

    const target = DEVICE_FRAME_STYLES[activeDevice];
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (deviceTweenRef.current) {
      deviceTweenRef.current.kill();
    }

    if (prefersReducedMotion) {
      gsap.set(deviceFrameRef.current, {
        width: target.width,
        maxWidth: target.maxWidth,
        borderRadius: target.borderRadius,
      });
      if (standRef.current) {
        gsap.set(standRef.current, {
          opacity: activeDevice === "desktop" ? 1 : 0,
          scaleY: activeDevice === "desktop" ? 1 : 0,
        });
      }
      return;
    }

    const tl = gsap.timeline();
    deviceTweenRef.current = tl;

    tl.to(deviceFrameRef.current, {
      width: target.width,
      maxWidth: target.maxWidth,
      borderRadius: target.borderRadius,
      duration: 0.85,
      ease: "power3.inOut",
    });

    if (standRef.current) {
      tl.to(
        standRef.current,
        {
          opacity: activeDevice === "desktop" ? 1 : 0,
          scaleY: activeDevice === "desktop" ? 1 : 0,
          duration: 0.45,
          ease: "power2.inOut",
        },
        0
      );
    }

    if (previewContentRef.current) {
      tl.fromTo(
        previewContentRef.current,
        { opacity: 0.45 },
        { opacity: 1, duration: 0.45, ease: "power2.out" },
        0.25
      );
    }
  }, [activeDevice]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    if (projectInfoRef.current) {
      gsap.fromTo(
        projectInfoRef.current.children,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }

    if (previewContentRef.current) {
      gsap.fromTo(
        previewContentRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [activeProjectIndex]);

  const handlePrevProject = () => {
    setActiveProjectIndex((prev) =>
      prev === 0 ? webDevProjectsData.length - 1 : prev - 1
    );
  };

  const handleNextProject = () => {
    setActiveProjectIndex((prev) =>
      prev === webDevProjectsData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      ref={sectionRef}
      className="bg-white text-[#141414] py-10 lg:py-12 overflow-x-hidden"
    >
      <div className="w-[92%] max-w-[1440px] mx-auto">
        {/* Compact Editorial Header */}
        <div className="wd-proj-header flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[#57524C] pb-3 border-b border-[#141414]/12">
          <span>THE RESPONSIVE STUDIO</span>
          <span>05 / PRACTICAL PROJECTS</span>
        </div>

        {/* Two-Column Heading Layout */}
        <div className="wd-proj-header mt-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="text-[1.9rem] sm:text-[2.35rem] lg:text-[2.6rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141414]">
            Build for Every Screen.
            <span className="block text-[#F97316]">
              Create Without Limits.
            </span>
          </h2>
          <p className="text-[14.5px] sm:text-[15px] leading-[1.6] text-[#4A4540] max-w-md md:text-right">
            Transform your coding skills into responsive, interactive and
            meaningful digital experiences.
          </p>
        </div>

        {/* Main Responsive Studio Panel */}
        <div className="wd-proj-studio mt-6 rounded-2xl bg-[#F5F1EC] p-5 lg:p-7 border border-[#141414]/8">
          {/* Top Studio Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#141414]/10">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-[#57524C]">
              PROJECT {activeProject.number} / 0{webDevProjectsData.length}
            </span>

            {/* Device Selection Buttons */}
            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Preview device viewport"
            >
              {deviceViewportSpecs.map((device) => {
                const Icon = DEVICE_ICONS[device.id];
                const isSelected = activeDevice === device.id;
                return (
                  <button
                    key={device.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveDevice(device.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] ${
                      isSelected
                        ? "bg-[#141414] text-white"
                        : "bg-white/60 text-[#4A4540] hover:bg-white hover:text-[#141414]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{device.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Balanced 40% Left / 60% Right Studio Content */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
            {/* Left Project Information (40%) */}
            <div
              ref={projectInfoRef}
              className="w-full lg:w-[40%] flex flex-col justify-center space-y-3.5"
            >
              <div className="wd-proj-info-item space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
                  {activeProject.category}
                </p>
                <h3 className="text-[1.45rem] sm:text-[1.65rem] font-extrabold leading-tight tracking-tight text-[#141414]">
                  {activeProject.title}
                </h3>
                <p className="text-[13.5px] leading-[1.55] text-[#4A4540]">
                  {activeProject.description}
                </p>
              </div>

              <ul className="wd-proj-info-item divide-y divide-[#141414]/10 border-y border-[#141414]/10">
                {activeProject.features.map((feature, idx) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 py-2 text-[13px] font-medium text-[#141414]"
                  >
                    <span className="text-[11px] font-bold text-[#F97316] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="wd-proj-info-item flex items-center justify-between gap-3 pt-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#3F3A36] border border-[#141414]/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevProject}
                    aria-label="Previous project"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#141414]/15 bg-white/80 text-[#141414] transition-colors hover:border-[#F97316] hover:text-[#F97316] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextProject}
                    aria-label="Next project"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#141414]/15 bg-white/80 text-[#141414] transition-colors hover:border-[#F97316] hover:text-[#F97316] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Device Preview (60%) */}
            <div className="wd-proj-device-wrap w-full lg:w-[60%] relative flex flex-col items-center justify-center h-[270px] sm:h-[290px] rounded-xl bg-white/60 border border-[#141414]/8 p-4 overflow-hidden">
              {/* Subtle Architectural Grid & Circular Outlines */}
              <div
                className="pointer-events-none absolute inset-0 opacity-45"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(20,20,20,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.04) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <div
                className="pointer-events-none absolute w-52 h-52 rounded-full border border-[#F97316]/15"
                aria-hidden="true"
              />

              {/* Viewport Indicator */}
              <div className="absolute top-2.5 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#57524C] border border-[#141414]/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                <span>Simulated: {activeViewport}</span>
              </div>

              {/* Animated Device Frame */}
              <div className="relative z-10 flex flex-col items-center w-full">
                <div
                  ref={deviceFrameRef}
                  className="border-[4px] border-[#1C1C1E] bg-white shadow-[0_18px_36px_-12px_rgba(20,20,20,0.28)] overflow-hidden h-[205px] sm:h-[218px]"
                  style={DEVICE_FRAME_STYLES.desktop}
                >
                  <div ref={previewContentRef} className="h-full w-full">
                    <MiniatureWebsite
                      projectId={activeProject.id}
                      device={activeDevice}
                    />
                  </div>
                </div>

                {/* Compact Monitor Stand */}
                <div
                  ref={standRef}
                  className="flex flex-col items-center origin-top"
                  aria-hidden="true"
                >
                  <div className="w-8 h-3 bg-[#2C2C2E]" />
                  <div className="w-20 h-1.5 rounded-full bg-[#1C1C1E]" />
                </div>

                {/* Soft Floor Shadow */}
                <div
                  className="mt-1 h-2 w-36 rounded-full bg-[#141414]/12 blur-[3px]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Three Horizontal Editorial Project Selectors */}
        <div
          className="mt-5 flex md:grid md:grid-cols-3 gap-4 overflow-x-auto pb-1 md:pb-0"
          role="tablist"
          aria-label="Practice projects"
        >
          {webDevProjectsData.map((project, index) => {
            const isSelected = index === activeProjectIndex;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveProjectIndex(index)}
                className="wd-proj-selector group min-w-[200px] md:min-w-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-lg"
              >
                <div
                  className={`h-[2px] w-full transition-colors duration-300 ${
                    isSelected
                      ? "bg-[#F97316]"
                      : "bg-[#141414]/12 group-hover:bg-[#141414]/35"
                  }`}
                />
                <div className="pt-2.5 flex items-center justify-between gap-2">
                  <div>
                    <span
                      className={`text-[10.5px] font-bold tracking-[0.16em] ${
                        isSelected ? "text-[#F97316]" : "text-[#78716C]"
                      }`}
                    >
                      {project.number}
                    </span>
                    <p
                      className={`text-[14px] font-bold transition-colors ${
                        isSelected
                          ? "text-[#141414]"
                          : "text-[#57524C] group-hover:text-[#141414]"
                      }`}
                    >
                      {project.title}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isSelected ? "text-[#F97316]" : "text-[#78716C]"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Editorial Strip */}
        <div className="mt-6 pt-3.5 border-t border-[#141414]/12 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#57524C] uppercase">
          <span>DESIGN · DEVELOP · ADAPT · LAUNCH</span>
          <span>BUILT FOR EVERY DEVICE</span>
        </div>
      </div>
    </section>
  );
};

export default WebDevProjects;
