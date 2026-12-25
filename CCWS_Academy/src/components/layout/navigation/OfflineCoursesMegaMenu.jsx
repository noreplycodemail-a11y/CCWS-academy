import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  Palette,
  Smartphone,
  Terminal,
} from "lucide-react";
import {
  getCourseDisplayName,
  getCoursePath,
  getCoursesForCategory,
  offlineCourseCategories,
} from "../../../data/navigationData";

const categoryIconMap = {
  LayoutGrid,
  Code2,
  Smartphone,
  Terminal,
  Briefcase,
};

const courseIconMap = {
  "full-stack": Layers,
  "mern-stack": Code2,
  "web-development": Globe,
  "ui-ux": Palette,
  "mobile-app": Smartphone,
  python: Terminal,
  dsa: Cpu,
  internship: Briefcase,
};

const OfflineCoursesMegaMenu = ({
  isOpen,
  activeCategory,
  onCategoryChange,
  onClose,
  onOpenEnquiry,
  onMouseEnter,
  onMouseLeave,
}) => {
  const menuRef = useRef(null);
  const gridRef = useRef(null);

  const courses = getCoursesForCategory(activeCategory);
  const currentCategory =
    offlineCourseCategories.find((item) => item.id === activeCategory) ||
    offlineCourseCategories[0];

  useEffect(() => {
    if (!isOpen || !menuRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(menuRef.current, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        menuRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
      );
    }, menuRef);

    return () => ctx.revert();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !gridRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cards = gridRef.current.querySelectorAll(".mega-course-card");
    if (!cards.length) return;

    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          stagger: 0.03,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      ref={menuRef}
      id="offline-courses-mega-menu"
      role="region"
      aria-label="Offline Courses Mega Menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="
        hidden xl:block
        absolute left-0 right-0 top-full z-50
        pt-2
      "
    >
      <div
        className="
          w-full max-w-[1440px] mx-auto
          bg-[#FFFDFA]
          rounded-[12px]
          border border-[#E5D9CB]
          border-t-2 border-t-[#F97316]
          shadow-[0_24px_60px_-15px_rgba(20,20,20,0.16)]
          overflow-hidden
          flex
          max-h-[min(460px,calc(100vh-88px))]
        "
      >
        {/* Left Sidebar - 25% */}
        <aside
          className="
            w-1/4 shrink-0
            bg-[#F4EEE5]
            border-r border-[#E5D9CB]
            p-4
            flex flex-col justify-between
          "
        >
          <div className="space-y-1.5" role="tablist" aria-label="Course Categories">
            {offlineCourseCategories.map((category) => {
              const Icon = categoryIconMap[category.iconName] || BookOpen;
              const isActive = category.id === activeCategory;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => onCategoryChange(category.id)}
                  onFocus={() => onCategoryChange(category.id)}
                  onClick={() => onCategoryChange(category.id)}
                  className={`
                    w-full flex items-center justify-between gap-2.5
                    px-3.5 py-2.5 rounded-[10px]
                    text-left text-[14px] font-medium
                    transition-all duration-200 cursor-pointer
                    ${
                      isActive
                        ? "bg-[#141414] text-white shadow-sm"
                        : "text-[#141414] hover:bg-[#EAE1D3]"
                    }
                  `}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      size={17}
                      strokeWidth={1.9}
                      className={`shrink-0 transition-colors duration-200 ${
                        isActive ? "text-[#F97316]" : "text-[#141414]"
                      }`}
                    />
                    <span className="truncate">{category.label}</span>
                  </span>
                  <ChevronRight
                    size={15}
                    className={`shrink-0 transition-transform duration-200 ${
                      isActive ? "text-[#F97316] translate-x-0.5" : "text-[#655F59]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Minimal Branding Area */}
          <div className="pt-4 mt-4 border-t border-[#E5D9CB]">
            <p className="text-[14px] font-bold text-[#141414] leading-snug">
              Build Your Future.
            </p>
            <p className="text-[12.5px] font-medium text-[#655F59] mt-0.5">
              Learn with CCWS Academy.
            </p>
          </div>
        </aside>

        {/* Right Content Area - 75% */}
        <div className="w-3/4 flex flex-col justify-between p-4 overflow-y-auto">
          <div>
            {/* Header */}
            <div className="flex items-baseline justify-between mb-2.5">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#EA580C]">
                  EXPLORE OUR PROGRAMS
                </p>
                <h3 className="text-[17px] font-bold text-[#141414] leading-tight mt-0.5">
                  {currentCategory.label}
                </h3>
              </div>
              <span className="text-[12px] font-medium text-[#655F59]">
                {courses.length} {courses.length === 1 ? "Course" : "Courses"} Available
              </span>
            </div>

            {/* 3-Column Course Grid */}
            <div
              ref={gridRef}
              className="grid grid-cols-3 gap-2.5"
            >
              {courses.map((course) => {
                const CourseIcon = courseIconMap[course.id] || BookOpen;
                const displayName = getCourseDisplayName(course);

                return (
                  <Link
                    key={course.id}
                    to={getCoursePath(course.id)}
                    onClick={onClose}
                    className="
                      mega-course-card group
                      bg-white
                      border border-[#E5D9CB]
                      rounded-[10px]
                      p-2.5
                      shadow-[0_2px_8px_rgba(20,20,20,0.03)]
                      hover:border-[#F97316]
                      hover:bg-[#FFF9F2]
                      transition-all duration-200
                      flex flex-col justify-between
                      min-h-[104px]
                    "
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="
                              w-6 h-6 rounded-[6px]
                              bg-[#FFF3E8] text-[#EA580C]
                              flex items-center justify-center shrink-0
                            "
                          >
                            <CourseIcon size={14} strokeWidth={2} />
                          </span>
                          <h4 className="text-[14px] font-semibold text-[#141414] leading-snug truncate group-hover:text-[#EA580C] transition-colors">
                            {displayName}
                          </h4>
                        </div>
                        <ArrowUpRight
                          size={14}
                          className="
                            text-[#655F59] shrink-0
                            transition-transform duration-200
                            group-hover:text-[#EA580C]
                            group-hover:translate-x-0.5
                            group-hover:-translate-y-0.5
                          "
                        />
                      </div>

                      <p className="text-[12px] text-[#655F59] leading-[1.35] line-clamp-2 mt-1">
                        {course.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 mt-1.5 text-[11px] font-semibold text-[#141414]">
                      <Clock size={12} className="text-[#F97316] shrink-0" />
                      <span>{course.duration}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Bottom Compact CTA Row */}
          <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-[#E5D9CB]">
            <span className="text-[13.5px] font-medium text-[#655F59]">
              Need help choosing a course?
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEnquiry();
              }}
              className="
                inline-flex items-center gap-1.5
                text-[13.5px] font-semibold text-[#EA580C]
                hover:text-[#141414]
                transition-colors cursor-pointer group
              "
            >
              <span>Talk to Our Experts</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfflineCoursesMegaMenu;
