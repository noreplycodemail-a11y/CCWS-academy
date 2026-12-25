import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import logo from "../../assets/logo/Logo-02.png";
import { useEnquiryModal } from "../../context/EnquiryModalContext";
import {
  getCourseDisplayName,
  getCoursePath,
  getCoursesForCategory,
  offlineCourseCategories,
  primaryNavLinks,
} from "../../data/navigationData";
import OfflineCoursesMegaMenu from "./navigation/OfflineCoursesMegaMenu";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState("all");

  const { openEnquiry } = useEnquiryModal();
  const headerRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const clearCloseTimeout = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const openMegaMenu = useCallback(() => {
    clearCloseTimeout();
    setMegaMenuOpen(true);
  }, [clearCloseTimeout]);

  const scheduleCloseMegaMenu = useCallback(() => {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  }, [clearCloseTimeout]);

  const closeMegaMenuImmediately = useCallback(() => {
    clearCloseTimeout();
    setMegaMenuOpen(false);
  }, [clearCloseTimeout]);

  // Close mega menu on outside click or Escape key
  useEffect(() => {
    if (!megaMenuOpen) return;

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeMegaMenuImmediately();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMegaMenuImmediately();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [megaMenuOpen, closeMegaMenuImmediately]);

  useEffect(() => {
    return () => clearCloseTimeout();
  }, [clearCloseTimeout]);

  const navLinkClass = ({ isActive }) =>
    `relative py-2.5 text-[14px] 2xl:text-[15.5px] whitespace-nowrap
    font-medium transition-colors duration-300
    after:absolute after:bottom-0 after:left-0
    after:h-[2px] after:bg-[#F97316]
    after:transition-all after:duration-300
    ${
      isActive
        ? "text-[#EA580C] after:w-full"
        : "text-[#111111] after:w-0 hover:after:w-full hover:text-[#EA580C]"
    }`;

  return (
    <>
      {/* Subtle Dark Backdrop Overlay */}
      {megaMenuOpen && (
        <div
          aria-hidden="true"
          onClick={closeMegaMenuImmediately}
          className="hidden xl:block fixed inset-0 z-40 bg-black/25 backdrop-blur-[1px] transition-opacity duration-200"
        />
      )}

      <header
        ref={headerRef}
        className="
          sticky top-0 z-50 w-full
          bg-white
          border-b border-gray-100
          shadow-[0_4px_20px_rgba(0,0,0,0.04)]
        "
      >
        <nav
          className="
            relative
            w-[92%] max-w-[1440px] mx-auto
            flex items-center justify-between gap-4
            h-[64px] lg:h-[72px]
          "
        >
          {/* Logo */}
          <div className="flex items-center gap-5 2xl:gap-8 shrink-0">
            <Link
              to="/"
              onClick={() => {
                setMenuOpen(false);
                closeMegaMenuImmediately();
              }}
              className="shrink-0"
            >
              <img
                src={logo}
                alt="CCWS Academy"
                className="w-[120px] lg:w-[136px] 2xl:w-[150px] h-auto object-contain"
              />
            </Link>

            {/* Vertical Divider */}
            <div className="hidden xl:block w-px h-7 bg-gray-200" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-5 2xl:gap-7">
            {primaryNavLinks.map((item) => {
              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={openMegaMenu}
                    onMouseLeave={scheduleCloseMegaMenu}
                  >
                    <button
                      type="button"
                      aria-expanded={megaMenuOpen}
                      aria-controls="offline-courses-mega-menu"
                      onClick={() =>
                        megaMenuOpen
                          ? closeMegaMenuImmediately()
                          : openMegaMenu()
                      }
                      className={`
                        relative py-2.5 text-[14px] 2xl:text-[15.5px] whitespace-nowrap
                        font-medium transition-colors duration-300
                        inline-flex items-center gap-1 cursor-pointer
                        after:absolute after:bottom-0 after:left-0
                        after:h-[2px] after:bg-[#F97316]
                        after:transition-all after:duration-300
                        ${
                          megaMenuOpen
                            ? "text-[#EA580C] after:w-full"
                            : "text-[#111111] after:w-0 hover:after:w-full hover:text-[#EA580C]"
                        }
                      `}
                    >
                      <span>{item.name}</span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-200 ${
                          megaMenuOpen ? "rotate-180 text-[#EA580C]" : ""
                        }`}
                      />
                    </button>

                    {/* Small Orange Triangular Indicator */}
                    {megaMenuOpen && (
                      <span
                        aria-hidden="true"
                        className="
                          absolute left-1/2 -translate-x-1/2 -bottom-[10px] z-[60]
                          w-0 h-0
                          border-l-[7px] border-l-transparent
                          border-r-[7px] border-r-transparent
                          border-b-[7px] border-b-[#F97316]
                        "
                      />
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMegaMenuImmediately}
                  className={navLinkClass}
                >
                  {item.name}
                </NavLink>
              );
            })}
          </div>

          {/* Apply Now Button */}
          <button
            type="button"
            onClick={() => {
              closeMegaMenuImmediately();
              openEnquiry();
            }}
            className="
              hidden xl:flex items-center justify-center gap-1.5
              bg-[#080808] text-white
              px-5 2xl:px-7 py-2.5
              rounded-full
              text-[14px] 2xl:text-[15px] font-medium whitespace-nowrap
              hover:bg-[#F97316]
              transition-all duration-300
              group shrink-0 cursor-pointer
            "
          >
            Apply Now
            <ArrowUpRight
              size={17}
              className="
                transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
            />
          </button>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="
              xl:hidden flex items-center justify-center
              w-10 h-10 rounded-full bg-black text-white
              cursor-pointer
            "
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Desktop Offline Courses Mega Menu */}
          <OfflineCoursesMegaMenu
            isOpen={megaMenuOpen}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onClose={closeMegaMenuImmediately}
            onOpenEnquiry={openEnquiry}
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
          />

          {/* Mobile / Tablet Navigation */}
          {menuOpen && (
            <div
              className="
                xl:hidden absolute top-full left-0 right-0
                bg-white
                border-t border-gray-100
                shadow-xl p-4 sm:p-5
                flex flex-col gap-1.5
                rounded-b-[20px]
                max-h-[calc(100vh-80px)] overflow-y-auto
              "
            >
              {primaryNavLinks.map((item) => {
                if (item.hasMegaMenu) {
                  return (
                    <div
                      key={item.name}
                      className="rounded-xl border border-[#E5D9CB] bg-[#FFFDFA] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={mobileCoursesOpen}
                        onClick={() => setMobileCoursesOpen((prev) => !prev)}
                        className="
                          w-full flex items-center justify-between
                          px-4 py-3 font-medium text-[#111111]
                          hover:bg-[#F4EEE5]/60 transition-colors cursor-pointer
                        "
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          size={18}
                          className={`text-[#EA580C] transition-transform duration-200 ${
                            mobileCoursesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {mobileCoursesOpen && (
                        <div className="px-3 pb-3 pt-1 space-y-2 border-t border-[#E5D9CB] bg-[#F4EEE5]/40">
                          {offlineCourseCategories.map((category) => {
                            const isCatOpen = mobileCategoryOpen === category.id;
                            const courses = getCoursesForCategory(category.id);

                            return (
                              <div
                                key={category.id}
                                className="rounded-lg bg-white border border-[#E5D9CB] overflow-hidden"
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMobileCategoryOpen(
                                      isCatOpen ? "" : category.id
                                    )
                                  }
                                  className="
                                    w-full flex items-center justify-between
                                    px-3 py-2.5 text-left text-[14px] font-semibold text-[#141414]
                                    cursor-pointer
                                  "
                                >
                                  <span>{category.label}</span>
                                  <ChevronDown
                                    size={15}
                                    className={`text-[#655F59] transition-transform duration-200 ${
                                      isCatOpen ? "rotate-180 text-[#EA580C]" : ""
                                    }`}
                                  />
                                </button>

                                {isCatOpen && (
                                  <div className="px-2.5 pb-2.5 space-y-1.5 border-t border-[#F4EEE5]">
                                    {courses.map((course) => (
                                      <Link
                                        key={course.id}
                                        to={getCoursePath(course.id)}
                                        onClick={() => setMenuOpen(false)}
                                        className="
                                          flex items-center justify-between gap-2
                                          px-2.5 py-2 rounded-lg
                                          text-[13.5px] text-[#141414]
                                          hover:bg-[#FFF3E8] hover:text-[#EA580C]
                                          transition-colors
                                        "
                                      >
                                        <span className="font-medium">
                                          {getCourseDisplayName(course)}
                                        </span>
                                        <span className="text-[11.5px] text-[#655F59] shrink-0">
                                          {course.duration}
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-xl font-medium transition-colors
                      ${
                        isActive
                          ? "bg-orange-50 text-orange-600"
                          : "text-black hover:bg-gray-50"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openEnquiry();
                }}
                className="
                  mt-2 w-full flex items-center justify-center gap-2
                  bg-[#080808] text-white
                  px-6 py-3 rounded-full
                  text-[15px] font-medium
                  hover:bg-[#F97316] transition-colors cursor-pointer
                "
              >
                Apply Now
                <ArrowUpRight size={17} />
              </button>
            </div>
          )}
        </nav>
      </header>
    </>
  );
};

export default Navbar;
