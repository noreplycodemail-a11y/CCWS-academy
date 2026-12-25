import { useLayoutEffect, useRef } from "react";
import {
  MapPin,
  Map,
  Navigation,
  ArrowUpRight,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==================== LOCATION ====================

const address =
  "Liberty Pant Colony, D20, Avadhpuri, Liberty Colony Park, Sarvodaya Nagar, Indira Nagar, Lucknow, Uttar Pradesh 226016";

const locationQuery = encodeURIComponent(
  `Code Crafter Web Solutions, ${address}, India`
);

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${locationQuery}`;

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${locationQuery}`;

const embedUrl = `https://maps.google.com/maps?q=${locationQuery}&z=17&output=embed`;

// ==================== COMPONENT ====================

export default function AcademyLocation() {
  const sectionRef = useRef(null);

  // ==================== ANIMATION ====================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          });

          tl.from("[data-location-eyebrow]", {
            opacity: 0,
            y: 15,
            duration: 0.5,
            ease: "power2.out",
          })

            .from(
              "[data-location-heading]",
              {
                yPercent: 110,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
              },
              "-=0.2"
            )

            .from(
              "[data-location-description]",
              {
                opacity: 0,
                y: 20,
                duration: 0.6,
                ease: "power2.out",
              },
              "-=0.5"
            )

            .from(
              "[data-location-panel]",
              {
                clipPath: "inset(0 100% 0 0)",
                duration: 1.1,
                ease: "power3.inOut",
              },
              "-=0.3"
            )

            .from(
              "[data-location-map]",
              {
                clipPath: "inset(0 100% 0 0)",
                duration: 1.2,
                ease: "power3.inOut",
              },
              "-=0.8"
            )

            .from(
              "[data-location-content]",
              {
                opacity: 0,
                y: 15,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
              },
              "-=0.8"
            )

            .from(
              "[data-location-footer]",
              {
                opacity: 0,
                y: 10,
                duration: 0.5,
              },
              "-=0.3"
            );
        }, sectionRef);

        return () => ctx.revert();
      }
    );

    return () => mm.revert();
  }, []);

  // ==================== JSX ====================

  return (
    <section
      ref={sectionRef}
      id="academy-location"
      className="overflow-hidden bg-white py-8 lg:py-10"
    >
      <div className="mx-auto w-[92%] max-w-[1600px]">

        {/* ==================== EYEBROW ==================== */}

        <div
          data-location-eyebrow
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3D9CF] pb-3"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#F97316]" />

            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#EA580C] sm:text-xs">
              COME MEET US
            </span>
          </div>

          <span className="text-[10px] font-medium tracking-[0.16em] text-[#82766A] sm:text-xs">
            VISIT OUR ACADEMY
          </span>
        </div>

        {/* ==================== HEADING ==================== */}

        <div className="mb-6 mt-5 grid items-end gap-4 lg:grid-cols-[55fr_45fr]">

          <h2 className="text-[clamp(32px,3.4vw,50px)] font-semibold leading-[1.1] tracking-[-0.045em] text-[#141414]">

            <span className="block overflow-hidden">
              <span
                data-location-heading
                className="block"
              >
                Your Future Is
              </span>
            </span>

            <span className="block overflow-hidden">
              <span
                data-location-heading
                className="block text-[#F97316]"
              >
                Closer Than You Think.
              </span>
            </span>

          </h2>

          <p
            data-location-description
            className="max-w-[460px] text-sm leading-[1.75] text-[#756D65] lg:justify-self-end lg:text-base"
          >
            Visit our academy, meet our team and take
            the first step towards building your future
            in technology.
          </p>

        </div>

        {/* ==================== MAIN GRID ==================== */}

        <div className="grid items-stretch overflow-hidden rounded-xl border border-[#E3D9CF] lg:grid-cols-[36fr_64fr]">

          {/* ==================== LEFT PANEL ==================== */}

          <div
            data-location-panel
            className="relative flex min-w-0 flex-col overflow-hidden bg-[#141414] p-5 sm:p-6 lg:p-7"
          >

            {/* Decorative circles */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-32 -right-28 h-80 w-80 rounded-full border border-white/5"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full border border-white/5"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full border border-[#F97316]/15"
            />

            {/* Location icon */}

            <div
              data-location-content
              className="relative mb-4 flex items-center gap-3"
            >
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F97316]">

                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-[#F97316] motion-safe:animate-ping"
                />

                <MapPin
                  size={21}
                  strokeWidth={1.8}
                  className="relative text-white"
                />
              </div>

              <span className="text-[10px] font-semibold tracking-[0.18em] text-[#F97316]">
                OUR LOCATION
              </span>
            </div>

            {/* Academy name */}

            <h3
              data-location-content
              className="relative mb-3 text-2xl font-semibold tracking-tight text-white lg:text-[30px]"
            >
              CCWS Academy
            </h3>

            {/* Address */}

            <address
              data-location-content
              className="relative max-w-[380px] text-sm not-italic leading-[1.8] text-white/70"
            >
              {address}
            </address>

            {/* Divider */}

            <div
              data-location-content
              className="relative my-4 h-px w-full bg-white/10"
            />

            {/* City name */}

            <div
              data-location-content
              className="relative mb-5 flex items-center gap-3"
            >
              <Map
                size={18}
                strokeWidth={1.6}
                className="shrink-0 text-[#F97316]"
              />

              <span className="text-sm text-white/80">
                Indira Nagar, Lucknow
              </span>
            </div>

            {/* Get Directions button */}

            <div
              data-location-content
              className="relative mt-auto"
            >
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-4 rounded-full bg-[#F97316] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
              >
                <span className="flex items-center gap-2.5">
                  <Navigation
                    size={16}
                    strokeWidth={1.8}
                  />

                  Get Directions
                </span>

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>

          </div>

          {/* ==================== RIGHT MAP ==================== */}

          <div
            data-location-map
            className="relative min-h-[280px] min-w-0 overflow-hidden bg-[#E8E3DA] lg:min-h-[320px]"
          >

            {/* Google Maps iframe */}

            <iframe
              src={embedUrl}
              title="CCWS Academy Location - D20 Indira Nagar Lucknow"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Open in Maps button */}

            <div className="pointer-events-none absolute right-3 top-3 z-10 sm:right-4 sm:top-4">

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group pointer-events-auto flex items-center gap-2 rounded-full border border-[#E3D9CF] bg-white px-4 py-2.5 text-xs font-semibold text-[#141414] shadow-sm transition-colors duration-300 hover:bg-[#141414] hover:text-white focus-visible:outline-2 focus-visible:outline-[#F97316]"
              >
                <MapPin
                  size={15}
                  className="text-[#F97316]"
                />

                Open in Maps

                <ArrowUpRight
                  size={15}
                  className="text-[#F97316] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

            </div>

          </div>

        </div>

        {/* ==================== BOTTOM STRIP ==================== */}

        <div
          data-location-footer
          className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3D9CF] pt-3"
        >
          <span className="text-[10px] font-medium tracking-[0.16em] text-[#82766A]">
            CONNECT · EXPLORE · BEGIN
          </span>

          <div className="flex items-center gap-2">
            <MapPin
              size={13}
              strokeWidth={1.8}
              className="text-[#F97316]"
            />

            <span className="text-[10px] font-semibold tracking-[0.14em] text-[#EA580C]">
              LUCKNOW, UTTAR PRADESH
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}