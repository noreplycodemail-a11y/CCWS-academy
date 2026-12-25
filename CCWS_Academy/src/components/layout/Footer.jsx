
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowUp,
  ChevronRight,
} from "lucide-react";

import {
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import logo from "../../assets/logo/white-logo.png";

gsap.registerPlugin(ScrollTrigger);

// Contact Details
const contactDetails = {
  address:
    "Liberty Pant Colony, D20, Avadhpuri, Liberty Colony Park, Sarvodaya Nagar, Indira Nagar, Lucknow, Uttar Pradesh 226016",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Code+Crafter+Web+Solutions+Liberty+Pant+Colony+D20+Avadhpuri+Liberty+Colony+Park+Sarvodaya+Nagar+Indira+Nagar+Lucknow+Uttar+Pradesh+226016",
  phones: ["+91 95111 93573", "+91 95111 93574"],
  email: "info@codecrafter.co.in",
  website: "https://www.codecrafter.co.in/",
  websiteLabel: "www.codecrafter.co.in",
};

// Social Media Links (verified official company profiles)
const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/codecrafterwebsolutions/",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/company/code-crafter-web-solutions",
  },
  {
    name: "Twitter (X)",
    icon: FaXTwitter,
    href: "https://x.com/CodeCrafterWeb",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    href: "https://www.youtube.com/@CodeCrafterWebSolutions",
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
  "Python Programming",
  "Data Structures & Algorithms",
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
      <div className="mx-auto w-[90%] max-w-[1440px]">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-8 pb-5 pt-6 sm:grid-cols-2 md:pt-7 lg:grid-cols-[1.3fr_0.75fr_1.05fr_1.2fr] lg:gap-7 lg:pb-6">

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
                className="h-auto w-[185px] object-contain md:w-[205px]"
              />
            </Link>

            <p className="mt-4 max-w-[305px] text-[14px] leading-[1.7] text-[#B5B5B5] md:text-[15px]">
              Empowering aspiring developers with practical
              learning, real-world projects and industry-focused
              technology training.
            </p>

            {/* Social Media Icons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-transparent text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#F97316] hover:bg-[#F97316]"
                  >
                    <Icon
                      size={17}
                      className="transition-transform duration-300 group-hover:scale-110"
                    />
                  </a>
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

            <div className="mb-4 mt-2.5 h-[2px] w-8 rounded-full bg-[#F97316]" />

            <ul className="space-y-2.5">

              {quickLinks.map((link) => (
                <li key={link.name}>

                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-[14px] leading-snug text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316] md:text-[15px]"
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

            <div className="mb-4 mt-2.5 h-[2px] w-8 rounded-full bg-[#F97316]" />

            <ul className="space-y-2">

              {programs.map((program) => (
                <li key={program}>

                  <Link
                    to="/programs"
                    className="group inline-flex items-center gap-2 text-[14px] leading-snug text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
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

            <div className="mb-4 mt-2.5 h-[2px] w-8 rounded-full bg-[#F97316]" />

            <div className="space-y-3">

              {/* Office Address */}
              <div className="flex items-start gap-3">

                <MapPin
                  size={18}
                  strokeWidth={1.7}
                  className="mt-0.5 shrink-0 text-[#F97316]"
                />

                <div>

                  <span className="block text-[13px] font-semibold text-white">
                    Office Address
                  </span>

                  <a
                    href={contactDetails.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-[13.5px] leading-[1.55] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                  >
                    {contactDetails.address}
                  </a>

                </div>
              </div>

              {/* Contact Numbers */}
              <div className="flex items-start gap-3">

                <Phone
                  size={18}
                  strokeWidth={1.7}
                  className="mt-0.5 shrink-0 text-[#F97316]"
                />

                <div>

                  <span className="block text-[13px] font-semibold text-white">
                    Contact Numbers
                  </span>

                  <div className="mt-0.5 flex flex-col gap-0.5">
                    {contactDetails.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, "")}`}
                        className="block text-[13.5px] leading-[1.5] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>

                </div>
              </div>

              {/* Email Address */}
              <div className="flex items-start gap-3">

                <Mail
                  size={18}
                  strokeWidth={1.7}
                  className="mt-0.5 shrink-0 text-[#F97316]"
                />

                <div className="min-w-0">

                  <span className="block text-[13px] font-semibold text-white">
                    Email Address
                  </span>

                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="mt-0.5 block break-all text-[13.5px] leading-[1.5] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                  >
                    {contactDetails.email}
                  </a>

                </div>
              </div>

              {/* Parent Company Website */}
              <div className="flex items-start gap-3">

                <Globe
                  size={18}
                  strokeWidth={1.7}
                  className="mt-0.5 shrink-0 text-[#F97316]"
                />

                <div className="min-w-0">

                  <span className="block text-[13px] font-semibold text-white">
                    Parent Company
                  </span>

                  <a
                    href={contactDetails.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-[13.5px] leading-[1.5] text-[#B5B5B5] transition-colors duration-300 hover:text-[#F97316]"
                  >
                    {contactDetails.websiteLabel}
                  </a>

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

        <div className="footer-bottom flex flex-col items-center justify-between gap-4 py-3 text-center sm:flex-row sm:text-left">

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
