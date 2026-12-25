import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Asterisk, Info, Mail, MapPin, Phone } from "lucide-react";
import toast from "react-hot-toast";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { programsData } from "../../data/programsData";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_ROWS = [
  {
    id: "call",
    index: "01",
    title: "01 — Give us a call",
    subtitle: "Speak with our academy team.",
    detail: "+91 9511193573",
    href: "tel:+919511193573",
    icon: Phone,
    external: false,
  },
  {
    id: "email",
    index: "02",
    title: "02 — Drop us an email",
    subtitle: "Share your questions with us.",
    detail: "info@codecrafter.co.in",
    href: "mailto:info@codecrafter.co.in",
    icon: Mail,
    external: false,
  },
  {
    id: "visit",
    index: "03",
    title: "03 — Visit our academy",
    subtitle: "Connect with us in person.",
    detail:
      "Liberty Pant Colony, D20, Avadhpuri, Liberty Colony Park, Sarvodaya Nagar, Indira Nagar, Lucknow, Uttar Pradesh 226016",
    href: "https://www.google.com/maps/search/?api=1&query=Code+Crafter+Web+Solutions+Liberty+Pant+Colony+D20+Avadhpuri+Liberty+Colony+Park+Sarvodaya+Nagar+Indira+Nagar+Lucknow+Uttar+Pradesh+226016",
    icon: MapPin,
    external: true,
  },
];

const INITIAL_FORM = {
  fullName: "",
  phone: "",
  email: "",
  program: "",
  message: "",
};

const ContactEnquiry = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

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
            start: "top 80%",
            end: "bottom 20%",
            once: true,
          },
        });

        tl.from(".ce-eyebrow", {
          y: 14,
          autoAlpha: 0,
          duration: 0.45,
        })
          .from(
            ".ce-heading-line",
            {
              y: 26,
              autoAlpha: 0,
              duration: 0.6,
              stagger: 0.12,
            },
            "-=0.2"
          )
          .from(
            ".ce-brush-underline",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.65,
              ease: "power2.out",
            },
            "-=0.3"
          )
          .from(
            ".ce-description",
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.45,
            },
            "-=0.35"
          )
          .from(
            ".ce-contact-row",
            {
              x: -24,
              autoAlpha: 0,
              duration: 0.5,
              stagger: 0.1,
            },
            "-=0.25"
          )
          .from(
            ".ce-connect-outline",
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.55,
            },
            "-=0.3"
          )
          .from(
            ".ce-form-panel",
            {
              clipPath: "inset(0 0 0 100%)",
              autoAlpha: 0,
              duration: 0.75,
              ease: "power3.inOut",
            },
            0.15
          )
          .from(
            ".ce-form-field",
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.45,
              stagger: 0.07,
            },
            "-=0.35"
          );

        gsap.to(".ce-asterisk", {
          rotation: 360,
          duration: 18,
          repeat: -1,
          ease: "none",
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = formData.phone.replace(/\D/g, "");
    if (!digits || digits.length < 10) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a brief message (at least 10 characters).";
    }
    return nextErrors;
  };

  // Development-only submission handler (no backend endpoint configured yet)
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please complete all required fields correctly.");
      return;
    }

    setErrors({});
    toast("Form validated successfully. Backend submission is not connected yet.", {
      icon: <Info size={18} className="shrink-0 text-[#EA580C]" />,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact-enquiry"
      aria-label="Contact Information and Enquiry Form"
      className="relative w-full overflow-hidden bg-white py-12 sm:py-14 lg:py-16"
    >
      <style>{`
        .ce-connect-outline-text {
          color: transparent;
          -webkit-text-stroke: 1.5px #DFD2C3;
          transition: color 0.4s ease, -webkit-text-stroke-color 0.4s ease;
        }
        .ce-connect-outline-text:hover {
          color: #EA580C;
          -webkit-text-stroke-color: #EA580C;
        }
      `}</style>

      <div className="mx-auto w-[90%] max-w-[1440px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12 xl:gap-14">
          {/* Left Column (~44%) */}
          <div className="w-full lg:w-[44%]">
            <p className="ce-eyebrow text-[11px] font-bold uppercase tracking-[0.16em] text-[#EA580C]">
              YOUR NEXT STEP STARTS HERE
            </p>

            <h2 className="mt-3 text-[34px] font-extrabold leading-[1.12] tracking-[-0.035em] sm:text-[42px] lg:text-[46px]">
              <span className="ce-heading-line block text-[#141414]">
                Let&apos;s Make
              </span>
              <span className="ce-heading-line relative inline-block text-[#EA580C]">
                It Happen.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  fill="none"
                  className="ce-brush-underline mt-1 block h-2.5 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9.5C58 3.5 142 2.5 218 8.5"
                    stroke="#EA580C"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="ce-description mt-4 max-w-[440px] text-[15px] leading-relaxed text-[#525252] sm:text-base">
              Every question opens a new possibility. Let&apos;s find the right
              direction, together.
            </p>

            {/* Contact Information Rows */}
            <div className="mt-7 border-t border-[#E8DFD3]">
              {CONTACT_ROWS.map((row) => {
                const Icon = row.icon;
                return (
                  <a
                    key={row.id}
                    href={row.href}
                    target={row.external ? "_blank" : undefined}
                    rel={row.external ? "noopener noreferrer" : undefined}
                    className="ce-contact-row group relative flex items-center justify-between gap-4 overflow-hidden border-b border-[#E8DFD3] px-2 py-4 transition-colors duration-400"
                  >
                    {/* Left-to-right warm cream sweep */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-[#F8F3EC] transition-transform duration-400 ease-out group-hover:translate-x-0"
                    />

                    <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F8F3EC] text-[#EA580C] transition-colors duration-400 group-hover:bg-[#141414]">
                        <Icon size={18} strokeWidth={2} />
                      </span>

                      <div className="transition-transform duration-400 ease-out group-hover:translate-x-1.5">
                        <p className="text-[13px] font-bold tracking-[0.01em] text-[#141414] sm:text-[14px]">
                          {row.title}
                        </p>
                        <p className="text-[12.5px] text-[#655F59]">
                          {row.subtitle}
                        </p>
                        <p className="mt-0.5 text-[13px] font-semibold text-[#141414]">
                          {row.detail}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="relative z-10 shrink-0 text-[#655F59] transition-all duration-400 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#EA580C]"
                    />
                  </a>
                );
              })}
            </div>

            {/* Oversized Outline Typography */}
            <div className="ce-connect-outline mt-6 select-none">
              <span className="ce-connect-outline-text inline-block text-[44px] font-black leading-none tracking-[-0.04em] sm:text-[54px] lg:text-[60px]">
                CONNECT.
              </span>
            </div>
          </div>

          {/* Right Column (~56%) - Enquiry Form Panel */}
          <div className="w-full lg:w-[56%]">
            <div className="ce-form-panel relative rounded-[12px] border border-[#E5D8C9] bg-[#F8F3EC] p-6 sm:p-8 lg:p-9">
              {/* Decorative Rotating Asterisk */}
              <div
                aria-hidden="true"
                className="ce-asterisk absolute right-6 top-6 text-[#EA580C]"
              >
                <Asterisk size={22} strokeWidth={2} />
              </div>

              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#EA580C]">
                LET&apos;S CONNECT
              </p>

              <h3 className="mt-2 text-[24px] font-extrabold tracking-[-0.03em] text-[#141414] sm:text-[28px]">
                What brings you here?
              </h3>

              <p className="mt-1.5 text-[14px] text-[#655F59] sm:text-[15px]">
                Tell us a little about yourself and your ambitions.
              </p>

              {/* Enquiry Form */}
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div className="ce-form-field group relative">
                    <label
                      htmlFor="ce-full-name"
                      className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#141414]"
                    >
                      Full Name
                    </label>
                    <input
                      id="ce-full-name"
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-1.5 w-full border-b border-[#D6C7B6] bg-transparent py-2 text-[14.5px] text-[#141414] placeholder:text-[#8C837A] focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#EA580C] transition-transform duration-300 group-focus-within:scale-x-100"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12px] font-medium text-[#DC2626]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div className="ce-form-field group relative">
                    <label
                      htmlFor="ce-phone"
                      className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#141414]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="ce-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full border-b border-[#D6C7B6] bg-transparent py-2 text-[14.5px] text-[#141414] placeholder:text-[#8C837A] focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#EA580C] transition-transform duration-300 group-focus-within:scale-x-100"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] font-medium text-[#DC2626]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="ce-form-field group relative">
                    <label
                      htmlFor="ce-email"
                      className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#141414]"
                    >
                      Email Address
                    </label>
                    <input
                      id="ce-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full border-b border-[#D6C7B6] bg-transparent py-2 text-[14.5px] text-[#141414] placeholder:text-[#8C837A] focus:outline-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#EA580C] transition-transform duration-300 group-focus-within:scale-x-100"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] font-medium text-[#DC2626]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Interested Program */}
                  <div className="ce-form-field group relative">
                    <label
                      htmlFor="ce-program"
                      className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#141414]"
                    >
                      Interested Program
                    </label>
                    <select
                      id="ce-program"
                      value={formData.program}
                      onChange={(e) => handleChange("program", e.target.value)}
                      className="mt-1.5 w-full border-b border-[#D6C7B6] bg-transparent py-2 text-[14.5px] text-[#141414] focus:outline-none"
                    >
                      <option value="">Select a program (optional)</option>
                      {programsData.map((prog) => (
                        <option key={prog.id} value={prog.id}>
                          {prog.title} {prog.highlight} ({prog.duration})
                        </option>
                      ))}
                      <option value="not-sure">Not Sure Yet</option>
                      <option value="general-enquiry">General Enquiry</option>
                    </select>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#EA580C] transition-transform duration-300 group-focus-within:scale-x-100"
                    />
                  </div>
                </div>

                {/* Your Message */}
                <div className="ce-form-field group relative">
                  <label
                    htmlFor="ce-message"
                    className="block text-[12px] font-bold uppercase tracking-[0.06em] text-[#141414]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="ce-message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Share your goals, questions, or preferred callback time..."
                    className="mt-1.5 w-full resize-none border-b border-[#D6C7B6] bg-transparent py-2 text-[14.5px] text-[#141414] placeholder:text-[#8C837A] focus:outline-none"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#EA580C] transition-transform duration-300 group-focus-within:scale-x-100"
                  />
                  {errors.message && (
                    <p className="mt-1 text-[12px] font-medium text-[#DC2626]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#141414] px-6 py-3.5 text-[15px] font-bold text-white transition-colors duration-400"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-[#EA580C] transition-transform duration-400 ease-out group-hover:translate-x-0"
                  />
                  <span className="relative z-10">Send Your Message</span>
                  <ArrowUpRight
                    size={18}
                    className="relative z-10 text-[#EA580C] transition-all duration-400 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactEnquiry;
