
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  ChevronRight,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import logo from "../../assets/logo/white-logo.png";

gsap.registerPlugin(ScrollTrigger);

// Contact Details
const contactDetails = {
  address: "Lucknow, Uttar Pradesh, India",
  phone: "",
  email: "",
};

// Social Media Links
const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    href: "",
  },
];

// Quick Links
const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Programs", path: "/programs" },
  { name: "Contact Us", path: "/contact" },
  { name: "Apply Now", path: "/apply" },
];

// Programs
const programs = [
  "Full Stack Development",
  "Web Development",
  "MERN Stack Development",
  "Mobile App Development",
  "UI/UX Design",
  "Internship Program",
];

const Footer = () => {
  const footerRef = useRef(null);

  // GSAP Footer Animation
  useLayoutEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footer,
            start: "top 90%",
            once: true,
          },
          defaults: {
            ease: "power3.out",
          },
        });

        // Orange Top Line Animation
        tl.from(".footer-top-line", {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.8,
          ease: "power2.inOut",
        });

        // Footer Columns Animation
        tl.from(
          ".footer-column",
          {
            y: 28,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );

        // Divider Animation
        tl.from(
          ".footer-divider",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.6,
          },
          "-=0.3"
        );

        // Bottom Section Animation
        tl.from(
          ".footer-bottom",
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            clearProps: "transform,opacity",
          },
          "-=0.3"
        );
      },
      footer
    );

    return () => mm.revert();
  }, []);

  // Back To Top
  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden bg-[#141414] text-white"
    >
      {/* Animated Orange Top Border */}
      <div className="footer-top-line absolute left-0 top-0 h-[3px] w-full bg-[#F97316]" />

      {/* Main Container */}
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 min-[1344px]:px-0">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-9 pb-9 pt-10 sm:grid-cols-2 md:pt-12 lg:grid-cols-[1.35fr_0.8fr_1.1fr_1.1fr] lg:gap-8 lg:pb-10">

          {/* ============================= */}
          {/* Column 1 - Logo & Description */}
          {/* ============================= */}

          <div className="footer-column">

            <Link
              to="/"
              aria-label="CCWS Academy Home"
              className="inline-block"
            >
              <img
                src={logo}
                alt="CCWS Academy"
                className="h-auto w-[185px] object-contain md:w-[210px]"
              />
            </Link>

            <p className="mt-5 max-w-[310px] text-[14px] leading-[1.8] text-[#B5B5B5] md:text-[15px]">
              Empowering aspiring developers with practical
              learning, real-world projects and industry-focused
              technology training.
            </p>

            {/* Social Media Icons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                const iconClass =
                  "group flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-transparent text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316] hover:bg-[#F97316]";

                return social.href ? (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={iconClass}
                  >
                    <Icon
                      size={17}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
                ) : (
                  <span
                    key={social.name}
                    title={`${social.name} — link coming soon`}
                    aria-label={`${social.name} — link coming soon`}
                    className={`${iconClass} cursor-default`}
                  >
                    <Icon
                      size={17}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </span>
                );
              })}

            </div>
          </div>

          {/* ============================= */}
          {/* Column 2 - Quick Links        */}
          {/* ============================= */}

          <div className="footer-column">

            <h3 className="text-[18px] font-bold tracking-[-0.02em] text-white">
              Quick Links
            </h3>

            <div className="mb-5 mt-3 h-[2px] w-8 rounded-full bg-[#F97316]" />

            <ul className="space-y-3.5">

              {quickLinks.map((link) => (
                <li key={link.name}>

                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-[14px] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316] md:text-[15px]"
                  >
                    <ChevronRight
                      size={14}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#F97316] transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {link.name}
                    </span>

                  </Link>

                </li>
              ))}

            </ul>
          </div>

          {/* ============================= */}
          {/* Column 3 - Our Programs       */}
          {/* ============================= */}

          <div className="footer-column">

            <h3 className="text-[18px] font-bold tracking-[-0.02em] text-white">
              Our Programs
            </h3>

            <div className="mb-5 mt-3 h-[2px] w-8 rounded-full bg-[#F97316]" />

            <ul className="space-y-3.5">

              {programs.map((program) => (
                <li key={program}>

                  <Link
                    to="/programs"
                    className="group inline-flex items-center gap-2 text-[14px] leading-relaxed text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316] md:text-[15px]"
                  >
                    <ChevronRight
                      size={14}
                      strokeWidth={1.8}
                      className="shrink-0 text-[#F97316] transition-transform duration-300 group-hover:translate-x-1"
                    />

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      {program}
                    </span>

                  </Link>

                </li>
              ))}

            </ul>
          </div>

          {/* ============================= */}
          {/* Column 4 - Get in Touch       */}
          {/* ============================= */}

          <div className="footer-column">

            <h3 className="text-[18px] font-bold tracking-[-0.02em] text-white">
              Get in Touch
            </h3>

            <div className="mb-5 mt-3 h-[2px] w-8 rounded-full bg-[#F97316]" />

            <div className="space-y-5">

              {/* Address */}
              <div className="flex items-start gap-3">

                <MapPin
                  size={19}
                  strokeWidth={1.7}
                  className="mt-0.5 shrink-0 text-[#F97316]"
                />

                <div>

                  <span className="block text-[13px] font-semibold text-white">
                    Our Location
                  </span>

                  <p className="mt-1 text-[14px] leading-relaxed text-[#B5B5B5]">
                    {contactDetails.address}
                  </p>

                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">

                <Phone
                  size={18}
                  strokeWidth={1.7}
                  className="mt-0.5 shrink-0 text-[#F97316]"
                />

                <div>

                  <span className="block text-[13px] font-semibold text-white">
                    Admission Helpline
                  </span>

                  {contactDetails.phone ? (
                    <a
                      href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                      className="mt-1 block text-[14px] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                    >
                      {contactDetails.phone}
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="mt-1 block text-[14px] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                    >
                      Contact Us
                    </Link>
                  )}

                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">

                <Mail
                  size={19}
                  strokeWidth={1.7}
                  className="mt-0.5 shrink-0 text-[#F97316]"
                />

                <div className="min-w-0">

                  <span className="block text-[13px] font-semibold text-white">
                    Email Us
                  </span>

                  {contactDetails.email ? (
                    <a
                      href={`mailto:${contactDetails.email}`}
                      className="mt-1 block break-all text-[14px] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                    >
                      {contactDetails.email}
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      className="mt-1 block text-[14px] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                    >
                      Send an Enquiry
                    </Link>
                  )}

                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Footer Divider */}
        <div className="footer-divider h-px w-full bg-white/15" />

        {/* ============================= */}
        {/* Footer Bottom Section         */}
        {/* ============================= */}

        <div className="footer-bottom flex flex-col items-center justify-between gap-4 py-5 text-center sm:flex-row sm:text-left">

          {/* Copyright */}
          <p className="text-[12px] leading-relaxed text-[#999999] md:text-[13px]">

            © {new Date().getFullYear()}{" "}

            <span className="font-semibold text-[#DDDDDD]">
              CCWS Academy.
            </span>{" "}

            All rights reserved.

          </p>

          {/* Bottom Right */}
          <div className="flex flex-wrap items-center justify-center gap-5 md:gap-7">

            <Link
              to="/contact"
              className="text-[12px] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316] md:text-[13px]"
            >
              Contact Us
            </Link>

            {/* Back To Top Button */}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F97316] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#E86C00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
            >
              <ArrowUp
                size={19}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
