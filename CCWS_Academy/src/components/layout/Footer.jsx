import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Globe, ChevronRight } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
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
  { name: "Contact Us", path: "/contact" },
  { name: "Apply Now", path: "/apply" },
];

// Programs
const programs = [
  { name: "Full Stack Development", path: "/offline-program/full-stack-development" },
  { name: "Web Development", path: "/offline-program/web-development" },
  { name: "MERN Stack Development", path: "/offline-program/mern-stack-development" },
  { name: "Mobile App Development", path: "/offline-program/mobile-app-development" },
  { name: "UI/UX Design", path: "/offline-program/ui-ux-design" },
  { name: "Internship Program", path: "/offline-program/internship-program" },
  { name: "Python Programming", path: "/offline-program/python-programming" },
  { name: "Data Structures & Algorithms", path: "/offline-program/data-structures-algorithms" },
];

const CODE_SNIPPET = `import { Skills } from "academy";

const future = await learn();

function buildYourFuture() {
  return knowledge + experience;
}

export default Developer;`;

const FLOATING_SYMBOLS = [
  { text: "</>", x: "8%", y: "22%", dur: 4.2, dy: -8 },
  { text: "{ }", x: "28%", y: "74%", dur: 4.8, dy: 7 },
  { text: "[ ]", x: "54%", y: "18%", dur: 3.9, dy: -6 },
  { text: "=>", x: "76%", y: "70%", dur: 4.5, dy: 8 },
  { text: "01", x: "90%", y: "26%", dur: 4.1, dy: -7 },
];

const Footer = () => {
  const uid = useId().replace(/:/g, "");
  const footerRef = useRef(null);
  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: reduce)", () => {
        setTypedCode(CODE_SNIPPET);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const continuousTweens = [];

        // Initial reveal (~1.6s)
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: footer,
            start: "top 90%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        tl.fromTo(
          "[data-footer-divider]",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.7, ease: "power2.inOut" }
        ).fromTo(
          "[data-footer-col]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.14 },
          "-=0.35"
        );

        // Slow moving orange highlight along the top footer border
        const borderTween = gsap.fromTo(
          "[data-footer-top-glow]",
          { xPercent: -100 },
          {
            xPercent: 400,
            duration: 6.5,
            repeat: -1,
            ease: "none",
          }
        );
        continuousTweens.push(borderTween);

        // Subtle floating coding symbols
        FLOATING_SYMBOLS.forEach((sym, i) => {
          const symTween = gsap.to(`[data-footer-sym='${i}']`, {
            y: sym.dy,
            duration: sym.dur,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          continuousTweens.push(symTween);
        });

        // Orange signals moving along circuit paths
        const signal1 = gsap.fromTo(
          "[data-circuit-signal='1']",
          { attr: { cx: 60, cy: 80 } },
          {
            attr: { cx: 420, cy: 80 },
            duration: 5.5,
            repeat: -1,
            ease: "none",
          }
        );
        const signal2 = gsap.fromTo(
          "[data-circuit-signal='2']",
          { attr: { cx: 1180, cy: 240 } },
          {
            attr: { cx: 760, cy: 240 },
            duration: 6.2,
            repeat: -1,
            ease: "none",
          }
        );
        continuousTweens.push(signal1, signal2);

        // Slow character-by-character typing animation
        const typeState = { idx: 0 };
        const typeTween = gsap.to(typeState, {
          idx: CODE_SNIPPET.length,
          duration: 11,
          repeat: -1,
          repeatDelay: 2.5,
          ease: "none",
          onUpdate: () => {
            setTypedCode(CODE_SNIPPET.slice(0, Math.floor(typeState.idx)));
          },
        });
        continuousTweens.push(typeTween);

        // Pause continuous animations when footer leaves viewport
        ScrollTrigger.create({
          trigger: footer,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => continuousTweens.forEach((t) => t.play()),
          onLeave: () => continuousTweens.forEach((t) => t.pause()),
          onEnterBack: () => continuousTweens.forEach((t) => t.play()),
          onLeaveBack: () => continuousTweens.forEach((t) => t.pause()),
        });
      });
    }, footerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[#111311] text-[#AAB3AC]"
    >
      {/* Top Border with Slow Moving Orange Highlight */}
      <div className="relative h-px w-full bg-[#303830]">
        <div
          data-footer-top-glow
          aria-hidden="true"
          className="pointer-events-none absolute top-0 h-[1.5px] w-1/4 bg-gradient-to-r from-transparent via-[#F47B20] to-transparent"
        />
      </div>

      {/* Lightweight Animated Coding Background (5-8% opacity, pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Soft Dark Sage Background Glow */}
        <div
          className="absolute -left-24 top-0 h-72 w-72 rounded-full blur-3xl opacity-45"
          style={{ backgroundColor: "#1D251E" }}
        />
        <div
          className="absolute -right-24 bottom-0 h-72 w-72 rounded-full blur-3xl opacity-40"
          style={{ backgroundColor: "#1D251E" }}
        />

        {/* Fine Technical Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #AAB3AC 1px, transparent 1px), linear-gradient(to bottom, #AAB3AC 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        {/* Minimal Circuit Paths & Moving Orange Signals */}
        <svg
          viewBox="0 0 1280 340"
          className="absolute inset-0 hidden h-full w-full opacity-[0.08] md:block"
          preserveAspectRatio="none"
        >
          <path
            id={`circuit-a-${uid}`}
            d="M 60 80 L 420 80 L 460 120 L 620 120"
            fill="none"
            stroke="#AAB3AC"
            strokeWidth="1"
          />
          <path
            id={`circuit-b-${uid}`}
            d="M 1180 240 L 760 240 L 720 200 L 580 200"
            fill="none"
            stroke="#AAB3AC"
            strokeWidth="1"
          />
          <circle data-circuit-signal="1" cx="60" cy="80" r="3" fill="#F47B20" />
          <circle
            data-circuit-signal="2"
            cx="1180"
            cy="240"
            r="3"
            fill="#F47B20"
          />
        </svg>

        {/* Subtle Typing Code Snippet */}
        <pre className="absolute left-[4%] top-8 hidden font-mono text-[11px] leading-[1.6] text-[#FFFFFF] opacity-[0.06] md:block">
          {typedCode}
          <span className="inline-block h-3 w-[1.5px] animate-pulse bg-[#F47B20] align-middle" />
        </pre>

        {/* Floating Coding Symbols */}
        {FLOATING_SYMBOLS.map((sym, idx) => (
          <span
            key={sym.text}
            data-footer-sym={idx}
            style={{ left: sym.x, top: sym.y }}
            className="absolute hidden font-mono text-xs font-semibold text-[#FFFFFF] opacity-[0.06] sm:block"
          >
            {sym.text}
          </span>
        ))}
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto w-[92%] max-w-[1440px] py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.15fr_0.75fr_0.95fr_1.35fr] lg:gap-10">
          {/* Column 1: Logo, Description & Social Media */}
          <div data-footer-col className="flex flex-col items-start">
            <Link to="/" className="inline-block">
              <img
                src={logo}
                alt="CCWS Academy"
                className="h-auto w-[132px] object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#AAB3AC]">
              Empowering aspiring developers with practical skills, real-world
              projects, and industry-aligned mentorship.
            </p>

            {/* Social Media Icons */}
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#303830] text-[#AAB3AC] transition-colors duration-300 hover:border-[#F47B20] hover:bg-[#F47B20] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div data-footer-col>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#F47B20] transition-transform duration-300 group-hover:translate-x-1" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Programs */}
          <div data-footer-col>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
              Our Programs
            </h3>
            <ul className="mt-4 space-y-2.5">
              {programs.map((program) => (
                <li key={program.name}>
                  <Link
                    to={program.path}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#F47B20] transition-transform duration-300 group-hover:translate-x-1" />
                    <span>{program.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch (Icons + Info only, no individual labels) */}
          <div data-footer-col>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
              Get in Touch
            </h3>

            <ul className="mt-4 space-y-3.5 text-sm">
              {/* Address */}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F47B20]" />
                <a
                  href={contactDetails.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
                >
                  {contactDetails.address}
                </a>
              </li>

              {/* Both Phone Numbers on a Single Horizontal Row */}
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#F47B20]" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 lg:flex-nowrap">
                  <a
                    href={`tel:${contactDetails.phones[0].replace(/\s+/g, "")}`}
                    className="whitespace-nowrap text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
                  >
                    {contactDetails.phones[0]}
                  </a>
                  <span className="text-[#F47B20]" aria-hidden="true">
                    |
                  </span>
                  <a
                    href={`tel:${contactDetails.phones[1].replace(/\s+/g, "")}`}
                    className="whitespace-nowrap text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
                  >
                    {contactDetails.phones[1]}
                  </a>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#F47B20]" />
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
                >
                  {contactDetails.email}
                </a>
              </li>

              {/* Parent Company Website */}
              <li className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-[#F47B20]" />
                <a
                  href={contactDetails.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
                >
                  {contactDetails.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Compact Bottom Bar */}
        <div
          data-footer-divider
          className="mt-8 h-px w-full bg-[#303830]"
        />
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#AAB3AC]">
          <p>
            © {new Date().getFullYear()} CCWS Academy — Code Crafter Web
            Solutions. All rights reserved.
          </p>
          <Link
            to="/contact"
            className="text-[#AAB3AC] transition-colors duration-300 hover:text-[#F47B20]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
