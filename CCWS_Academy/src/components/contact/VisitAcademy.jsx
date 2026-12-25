import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, CalendarDays, MapPin, Navigation } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ACADEMY_ADDRESS =
  "Liberty Pant Colony, D20, Avadhpuri, Liberty Colony Park, Sarvodaya Nagar, Indira Nagar, Lucknow, Uttar Pradesh 226016";

const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Code+Crafter+Web+Solutions+Liberty+Pant+Colony+D20+Avadhpuri+Liberty+Colony+Park+Sarvodaya+Nagar+Indira+Nagar+Lucknow+Uttar+Pradesh+226016";

// Configuration variable for the embedded Google Map (no dedicated pb= embed URL was present in the project)
const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Code+Crafter+Web+Solutions+Liberty+Pant+Colony+D20+Avadhpuri+Liberty+Colony+Park+Sarvodaya+Nagar+Indira+Nagar+Lucknow+Uttar+Pradesh+226016&t=&z=16&ie=UTF8&iwloc=&output=embed";

const VisitAcademy = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            end: "bottom 20%",
            once: true,
          },
        });

        tl.from(".va-eyebrow", {
          y: 12,
          autoAlpha: 0,
          duration: 0.45,
        })
          .from(
            ".va-heading-word",
            {
              y: 22,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.1,
            },
            "-=0.2"
          )
          .from(
            ".va-brush-stroke",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.3"
          )
          .from(
            ".va-description",
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.45,
            },
            "-=0.35"
          )
          .from(
            ".va-map-container",
            {
              clipPath: "inset(0 0 100% 0)",
              autoAlpha: 0,
              duration: 0.75,
              ease: "power3.inOut",
            },
            "-=0.2"
          )
          .from(
            ".va-info-block",
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.5,
              stagger: 0.12,
            },
            "-=0.3"
          );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="visit-academy"
      aria-label="Visit Our Academy"
      className="relative w-full overflow-hidden bg-[#F8F3EC] py-10 sm:py-12"
    >
      <div className="mx-auto w-[90%] max-w-[1440px]">
        {/* Section Heading Area */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="relative">
            <p className="va-eyebrow text-[11px] font-bold uppercase tracking-[0.16em] text-[#EA580C]">
              MEET US IN PERSON
            </p>

            <div className="mt-2.5 flex items-center gap-4">
              <h2 className="text-[32px] font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-[40px] lg:text-[44px]">
                <span className="va-heading-word inline-block text-[#141414]">
                  A Place to{" "}
                </span>
                <span className="va-heading-word relative inline-block text-[#EA580C]">
                  Begin.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 160 12"
                    fill="none"
                    className="va-brush-stroke mt-1 block h-2.5 w-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 8.5C44 3 108 2.5 158 7.5"
                      stroke="#EA580C"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h2>

              <ArrowUpRight
                aria-hidden="true"
                size={40}
                strokeWidth={1.5}
                className="hidden shrink-0 text-[#EA580C]/30 sm:block lg:h-12 lg:w-12"
              />
            </div>
          </div>

          <p className="va-description max-w-[380px] text-[14.5px] leading-relaxed text-[#77716B] sm:text-[15.5px] lg:text-right">
            Every great journey starts somewhere. Yours could start here.
          </p>
        </div>

        {/* Full-Width Interactive Google Map */}
        <div className="va-map-container mt-7 overflow-hidden rounded-[12px] border border-[#E5D8C9] bg-[#FFFDFA]">
          <iframe
            title="CCWS Academy Location on Google Maps"
            src={GOOGLE_MAPS_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[250px] w-full border-0 sm:h-[280px] lg:h-[310px]"
          />
        </div>

        {/* Location Information Strip */}
        <div className="mt-7 grid grid-cols-1 divide-y divide-[#E5D8C9] md:grid-cols-3 md:divide-x md:divide-y-0">
          {/* Block 1: Our Location */}
          <div className="va-info-block group flex flex-col gap-2 py-4 md:py-2 md:pr-6">
            <div className="flex items-center gap-2.5">
              <MapPin
                size={18}
                className="shrink-0 text-[#EA580C] transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <h3 className="text-[15px] font-bold text-[#141414]">
                Our Location
              </h3>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#77716B]">
              {ACADEMY_ADDRESS}
            </p>
          </div>

          {/* Block 2: Plan Your Visit */}
          <div className="va-info-block group flex flex-col gap-2 py-4 md:px-6 md:py-2">
            <div className="flex items-center gap-2.5">
              <CalendarDays
                size={18}
                className="shrink-0 text-[#EA580C] transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <h3 className="text-[15px] font-bold text-[#141414]">
                Plan Your Visit
              </h3>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#77716B]">
              Connect with our team before visiting the academy.
            </p>
          </div>

          {/* Block 3: Find Your Way */}
          <div className="va-info-block group flex flex-col items-start justify-between gap-3 py-4 md:py-2 md:pl-6">
            <div className="flex items-center gap-2.5">
              <Navigation
                size={18}
                className="shrink-0 text-[#EA580C] transition-transform duration-300 group-hover:-translate-y-0.5"
              />
              <h3 className="text-[15px] font-bold text-[#141414]">
                Find Your Way
              </h3>
            </div>

            <a
              href={GOOGLE_MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#141414] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-[#EA580C] transition-transform duration-300 ease-out group-hover/btn:translate-x-0"
              />
              <span className="relative z-10">Get Directions</span>
              <ArrowUpRight
                size={16}
                className="relative z-10 text-[#EA580C] transition-all duration-300 ease-out group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 group-hover/btn:text-white"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitAcademy;
