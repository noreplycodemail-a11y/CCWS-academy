import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../../assets/logo/Logo-02.png";
import { useEnquiryModal } from "../../context/EnquiryModalContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Programs", path: "/programs" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openEnquiry } = useEnquiryModal();

  return (
    <header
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
          w-[90%] max-w-[1440px] mx-auto
          flex items-center justify-between
          h-[64px] lg:h-[72px]
        "
      >
        {/* Logo */}
        <div className="flex items-center gap-8 lg:gap-12">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="shrink-0"
          >
            <img
              src={logo}
              alt="CCWS Academy"
              className="w-[130px] lg:w-[160px] h-auto object-contain"
            />
          </Link>

          {/* Vertical Divider */}
          <div className="hidden lg:block w-px h-8 bg-gray-200" />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7 lg:gap-12">
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative py-2.5 text-[15px] lg:text-[17px]
                font-medium transition-colors duration-300
                after:absolute after:bottom-0 after:left-0
                after:h-[2px] after:bg-[#F97316]
                after:transition-all after:duration-300
                ${
                  isActive
                    ? "text-[#EA580C] after:w-full"
                    : "text-[#111111] after:w-0 hover:after:w-full hover:text-[#EA580C]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Apply Now Button */}
        <button
          type="button"
          onClick={openEnquiry}
          className="
            hidden md:flex items-center justify-center gap-2
            bg-[#080808] text-white
            px-6 lg:px-8 py-2.5
            rounded-full
            text-[15px] lg:text-[16px] font-medium
            hover:bg-[#F97316]
            transition-all duration-300
            group shrink-0 cursor-pointer
          "
        >
          Apply Now

          <ArrowUpRight
            size={18}
            className="
              transition-transform duration-300
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5
            "
          />
        </button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="
            md:hidden flex items-center justify-center
            w-10 h-10 rounded-full bg-black text-white
          "
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div
            className="
              md:hidden absolute top-full
              left-0 right-0
              bg-white
              border-t border-gray-100
              shadow-lg p-5
              flex flex-col gap-2
              rounded-b-[20px]
            "
          >
            {navLinks.map((item) => (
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
            ))}

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openEnquiry();
              }}
              className="
                flex items-center justify-center gap-2
                bg-black text-white rounded-full
                py-3 mt-3 hover:bg-orange-500
                transition-colors cursor-pointer
              "
            >
              Apply Now
              <ArrowUpRight size={18} />
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;