import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Mail,
  Phone,
  UserRound,
  MapPin,
  X,
} from "lucide-react";
import logo from "../../assets/logo/white-logo.png";
import { submitAcademyEnquiry } from "../../api/academyEnquiry.api";

const courseOptions = [
  "Full Stack Development",
  "Web Development",
  "Mobile App Development",
  "MERN Stack Development",
  "Frontend Development",
  "Backend Development",
  "UI/UX Design",
  "Internship Program",
  "Not Sure – Need Guidance",
];

const legacyCourseMap = {
  "MERN Full Stack": "MERN Stack Development",
  "Python Full Stack": "Full Stack Development",
  "PHP Laravel Full Stack": "Full Stack Development",
  "Java Full Stack": "Full Stack Development",
  ".NET Full Stack": "Full Stack Development",
  "HTML5 & CSS5": "Frontend Development",
  "Advanced JavaScript": "Frontend Development",
  "React.js": "Frontend Development",
  "Backend & Database": "Backend Development",
  "Node.js & Express.js": "Backend Development",
  "REST API Development": "Backend Development",
  MongoDB: "Backend Development",
  MSSQL: "Backend Development",
  Flutter: "Mobile App Development",
  "Android Development": "Mobile App Development",
  "UI/UX & Web Design": "UI/UX Design",
  "Wireframing & Prototyping": "UI/UX Design",
  "Responsive Web Design": "UI/UX Design",
  "Apprenticeship Programs": "Internship Program",
  "FullStack MERN Apprenticeship": "MERN Stack Development",
  "FullStack .NET MVC Apprenticeship": "Internship Program",
};

const resolveDefaultCourse = (value) => {
  if (!value) return "";
  if (courseOptions.includes(value)) return value;
  return legacyCourseMap[value] || "";
};

const initialFormState = {
  fullName: "",
  mobileNumber: "",
  email: "",
  city: "",
  interestedCourse: "",
  message: "",
};

const normalizeMobileNumber = (rawValue) => {
  const digits = rawValue.replace(/\D/g, "");

  return digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits;
};

const validateMobileNumber = (rawValue) => {
  const trimmed = rawValue.trim();

  if (!trimmed) {
    return "Mobile number is required.";
  }

  if (!/^\+?[\d\s()-]+$/.test(trimmed)) {
    return "Please enter a valid mobile number.";
  }

  const digits = normalizeMobileNumber(trimmed);

  if (!/^[6-9]\d{9}$/.test(digits)) {
    return "Enter a valid 10-digit Indian mobile number.";
  }

  return "";
};

const validateEnquiryForm = (data) => {
  const errors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (data.fullName.trim().length > 100) {
    errors.fullName = "Full name must not exceed 100 characters.";
  }

  const mobileError = validateMobileNumber(data.mobileNumber);
  if (mobileError) {
    errors.mobileNumber = mobileError;
  }

  const emailTrimmed = data.email.trim();
  if (!emailTrimmed) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!courseOptions.includes(data.interestedCourse)) {
    errors.interestedCourse = "Please select a course or program.";
  }

  if (!data.city.trim()) {
    errors.city = "Please enter your city.";
  } else if (data.city.trim().length < 2) {
    errors.city = "Please enter a valid city name.";
  } else if (data.city.trim().length > 100) {
    errors.city = "City name is too long.";
  }

  return errors;
};

const AcademyEnquiryModal = ({ isOpen, onClose, defaultCourse = "" }) => {
  const titleId = useId();
  const backdropRef = useRef(null);
  const modalRef = useRef(null);
  const firstInputRef = useRef(null);
  const previousFocusRef = useRef(null);
  const openTlRef = useRef(null);
  const closeTlRef = useRef(null);
  const isClosingRef = useRef(false);
  const submittingRef = useRef(false);

  const resolvedDefaultCourse = resolveDefaultCourse(defaultCourse);
  const [prevDefaultCourse, setPrevDefaultCourse] = useState(resolvedDefaultCourse);
  const [formData, setFormData] = useState({
    ...initialFormState,
    interestedCourse: resolvedDefaultCourse,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState("");
  const [loading, setLoading] = useState(false);

  // Synchronize defaultCourse when opened with a different course selection without clearing other user inputs
  if (resolvedDefaultCourse !== prevDefaultCourse) {
    setPrevDefaultCourse(resolvedDefaultCourse);
    setFormData((prev) => ({
      ...prev,
      interestedCourse: resolvedDefaultCourse,
    }));
  }

  const handleRequestClose = useCallback(() => {
    if (isClosingRef.current || submittingRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !modalRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    isClosingRef.current = true;
    openTlRef.current?.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        onClose();
      },
    });

    tl.to(modalRef.current, {
      scale: 0.95,
      y: 15,
      opacity: 0,
      duration: 0.28,
      ease: "power2.in",
    }).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.24,
        ease: "power2.in",
      },
      "-=0.2"
    );

    closeTlRef.current = tl;
  }, [onClose]);

  // Opening GSAP animation respecting prefers-reduced-motion
  useLayoutEffect(() => {
    if (!isOpen) return;

    isClosingRef.current = false;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline();

        tl.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power2.out" }
        )
          .fromTo(
            modalRef.current,
            { scale: 0.95, y: 15, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
            "-=0.22"
          )
          .from(
            ".modal-brand-heading-line",
            {
              yPercent: 108,
              opacity: 0,
              duration: 0.42,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.28"
          )
          .from(
            ".modal-form-stagger",
            {
              y: 10,
              opacity: 0,
              duration: 0.3,
              stagger: 0.04,
              ease: "power2.out",
            },
            "-=0.34"
          )
          .from(
            ".modal-editor-window",
            {
              y: 14,
              opacity: 0,
              duration: 0.38,
              ease: "power3.out",
            },
            0.22
          )
          .fromTo(
            ".editor-line-1",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.42, ease: "steps(16)" },
            0.62
          )
          .fromTo(
            ".editor-line-2",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.36, ease: "steps(14)" }
          )
          .fromTo(
            ".editor-line-3",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.36, ease: "steps(14)" }
          )
          .fromTo(
            ".editor-line-4",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.32, ease: "steps(12)" }
          )
          .fromTo(
            ".editor-line-5",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.14, ease: "steps(2)" }
          )
          .from(
            ".editor-build-badge",
            {
              y: 6,
              scale: 0.92,
              opacity: 0,
              duration: 0.32,
              ease: "power2.out",
            },
            "+=0.05"
          );

        gsap.to(".modal-editor-cursor", {
          autoAlpha: 0,
          duration: 0.48,
          ease: "steps(1)",
          repeat: -1,
          yoyo: true,
        });

        openTlRef.current = tl;
      }, modalRef);

      return () => {
        ctx.revert();
      };
    });

    return () => {
      closeTlRef.current?.kill();
      openTlRef.current?.kill();
      media.revert();
    };
  }, [isOpen]);

  // Lock background scroll, manage focus restoration, Escape key, and focus trap
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus({ preventScroll: true });
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleRequestClose();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );

        if (!focusable.length) return;
        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, handleRequestClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const handleChange = (event) => {
    if (submittingRef.current) return;
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    setStatusMessage("");
    setStatusType("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current || isClosingRef.current) return;
    setStatusMessage("");
    setStatusType("");
    const errors = validateEnquiryForm(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    submittingRef.current = true;
    setLoading(true);
    const payload = {
      fullName: formData.fullName.trim(),
      mobileNumber: normalizeMobileNumber(
        formData.mobileNumber
      ),
      email: formData.email.trim(),
      city: formData.city.trim(),
      interestedCourse: formData.interestedCourse,
      message: formData.message.trim(),
    };
    try {
      const response = await submitAcademyEnquiry(payload);
      setStatusType("success");
      setStatusMessage(response.message || "Enquiry submitted successfully.");
      setFormData({ ...initialFormState, interestedCourse: resolvedDefaultCourse });
    } catch (error) {
      setStatusType("error");
      setStatusMessage(error.message || "Unable to submit enquiry. Please try again.");
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const getInputClass = (fieldName) =>
    `w-full h-[44px] rounded-[9px] border bg-[#F5F9FA] pl-10 pr-3.5 text-sm text-[#111111] placeholder:text-[#64748B]/75 transition-all duration-200 focus:outline-none focus:ring-[3px] focus:ring-[#FDBA74]/45 ${fieldErrors[fieldName]
      ? "border-[#BE123C]/70 focus:border-[#BE123C]"
      : "border-[#DCE7E8] focus:border-[#EA580C]"
    }`;

  const iconClass = (fieldName) =>
    `pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${fieldErrors[fieldName]
      ? "text-[#BE123C]"
      : "text-[#64748B] group-focus-within:text-[#EA580C]"
    }`;

  return createPortal(
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080F20]/55 backdrop-blur-[5px] p-3 sm:p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleRequestClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-[840px] max-h-[92dvh] overflow-y-auto overflow-x-hidden rounded-[20px] bg-white shadow-[0_25px_60px_-15px_rgba(8,15,32,0.35)] flex flex-col md:flex-row"
      >
        {/* Top-right Close Button */}
        <button
          type="button"
          onClick={handleRequestClose}
          aria-label="Close enquiry modal"
          disabled={loading}
          className="absolute top-3.5 right-3.5 md:top-5 md:right-5 z-20 w-9 h-9 rounded-full bg-[#F5F9FA] border border-[#DCE7E8] text-[#111111] hover:bg-[#C2410C] hover:border-[#C2410C] hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
        >
          <X size={17} strokeWidth={2.2} />
        </button>

        {/* Left Branding Panel (38% on desktop, compact dark orange gradient header on mobile) */}
        <aside className="relative md:w-[38%] shrink-0 bg-gradient-to-br from-[#C2410C] to-[#9A3412] text-white px-5 py-4 sm:px-6 md:px-6 md:py-6 flex flex-col justify-between overflow-hidden">
          {/* Top Brand + Heading Content */}
          <div className="relative z-10 pr-10 md:pr-0">
            <img
              src={logo}
              alt="CodeCrafter Web Solutions"
              width="148"
              height="44"
              className="h-8 md:h-9 w-auto object-contain"
            />

            <p className="mt-3 md:mt-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFEDD5]/90">
              YOUR NEXT CHAPTER
            </p>

            <h3 className="mt-1.5 text-xl sm:text-2xl md:text-[27px] font-semibold leading-[1.15] tracking-[-0.025em]">
              <span className="block overflow-hidden">
                <span className="modal-brand-heading-line block text-white">
                  Learn Today.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="modal-brand-heading-line block text-[#FFEDD5]">
                  Lead Tomorrow.
                </span>
              </span>
            </h3>

            {/* Short Thin Warm Orange Decorative Line */}
            <div
              aria-hidden="true"
              className="mt-2.5 w-10 h-[2px] rounded-full bg-[#FDBA74]/85 hidden md:block"
            />

            <p className="mt-2 md:mt-2.5 text-xs sm:text-[13.5px] leading-snug text-white/85 max-w-[260px]">
              Your journey towards a future in technology starts with a single
              step.
            </p>
          </div>

          {/* Animated Floating Code Editor Graphic (hidden on mobile) */}
          <div
            aria-hidden="true"
            className="hidden md:flex justify-center my-3.5 pointer-events-none select-none"
          >
            <div className="modal-editor-window relative w-full max-w-[266px] pb-2.5 pr-1.5">
              {/* Subtle Offset Editor Outline with Warm Orange Accent */}
              <div className="absolute top-2 left-2 right-0 bottom-0 rounded-[12px] border border-[#FB923C]/45 bg-[#141414]/65" />

              {/* Main Floating Code Editor Window */}
              <div className="relative z-10 rounded-[12px] border border-white/15 bg-[#1E1E1E] shadow-[0_14px_28px_-10px_rgba(0,0,0,0.55)] overflow-hidden">
                {/* Window Header Bar */}
                <div className="flex items-center justify-between px-3 py-2 bg-[#252525] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                    <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                    <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                  </div>
                  <span
                    style={{
                      fontFamily:
                        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                    }}
                    className="text-[10.5px] tracking-wide text-[#9CA3AF]"
                  >
                    future.js
                  </span>
                </div>

                {/* Syntax-Highlighted Monospace Code */}
                <div
                  style={{
                    fontFamily:
                      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  }}
                  className="px-3.5 py-3 text-[12px] leading-[1.62] tracking-normal"
                >
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#6B7280]">
                      1
                    </span>
                    <span className="editor-line-1 inline-block">
                      <span className="text-[#FB923C]">const</span>{" "}
                      <span className="text-white">future</span>{" "}
                      <span className="text-[#D4D4D8]">= {"{"}</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#6B7280]">
                      2
                    </span>
                    <span className="editor-line-2 inline-block">
                      {"  "}
                      <span className="text-white">learn:</span>{" "}
                      <span className="text-[#86EFAC]">true</span>
                      <span className="text-[#D4D4D8]">,</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#6B7280]">
                      3
                    </span>
                    <span className="editor-line-3 inline-block">
                      {"  "}
                      <span className="text-white">build:</span>{" "}
                      <span className="text-[#86EFAC]">true</span>
                      <span className="text-[#D4D4D8]">,</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#6B7280]">
                      4
                    </span>
                    <span className="editor-line-4 inline-block">
                      {"  "}
                      <span className="text-white">grow:</span>{" "}
                      <span className="text-[#86EFAC]">true</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#6B7280]">
                      5
                    </span>
                    <span className="editor-line-5 inline-block text-[#D4D4D8]">
                      {"};"}
                      <span
                        className="modal-editor-cursor ml-1 inline-block h-[1em] w-[1.5px] translate-y-[0.15em] bg-[#FB923C]"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Floating Completion Badge */}
              <div className="editor-build-badge absolute bottom-0 right-0 z-20 flex items-center gap-1.5 rounded-full bg-white border border-[#FED7AA] px-2.5 py-1 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.45)]">
                <CheckCircle2
                  size={13}
                  strokeWidth={2.4}
                  className="text-[#EA580C] shrink-0"
                />
                <span className="text-[11px] font-semibold tracking-wide text-[#C2410C] whitespace-nowrap">
                  Build Ready
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Tagline */}
          <div className="relative z-10 hidden md:flex items-center gap-2.5 pt-2 border-t border-white/15">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FED7AA]">
              LEARN. BUILD. BECOME.
            </span>
          </div>
        </aside>

        {/* Right Enquiry Form Panel (62% on desktop, pure white background) */}
        <div className="md:w-[62%] bg-white px-5 py-5 sm:px-6 sm:py-6 md:px-7 md:py-6 flex flex-col justify-center">
          {/* Form Header */}
          <div className="modal-form-stagger pb-3.5 border-b border-[#DCE7E8] md:pr-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#EA580C]">
              LET&apos;S CONNECT
            </p>
            <h2
              id={titleId}
              className="mt-1 text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#111111]"
            >
              Start Your Journey
              <span className="text-[#EA580C]">.</span>
            </h2>
            <p className="mt-1 text-xs sm:text-[13.5px] leading-snug text-[#52616B]">
              Tell us a little about yourself and the course you&apos;re
              interested in.
            </p>
          </div>

          {/* Enquiry Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-3 space-y-2.5"
          >
            {/* Full Name (Full Width) */}
            <div className="modal-form-stagger">
              <label
                htmlFor="academy-full-name"
                className="block text-[13px] font-medium text-[#1F2937] mb-1"
              >
                Full Name <span className="text-[#EA580C]">*</span>
              </label>
              <div className="relative group">
                <UserRound size={16} className={iconClass("fullName")} />
                <input
                  ref={firstInputRef}
                  id="academy-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  className={getInputClass("fullName")}
                />
              </div>
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-[#BE123C]">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            {/* Mobile Number & Email Address (Same Row on >= sm) */}
            <div className="modal-form-stagger grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="min-w-0">
                <label
                  htmlFor="academy-mobile"
                  className="block text-[13px] font-medium text-[#1F2937] mb-1"
                >
                  Mobile Number <span className="text-[#EA580C]">*</span>
                </label>
                <div className="relative group">
                  <Phone size={16} className={iconClass("mobileNumber")} />
                  <input
                    id="academy-mobile"
                    name="mobileNumber"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(fieldErrors.mobileNumber)}
                    className={getInputClass("mobileNumber")}
                  />
                </div>
                {fieldErrors.mobileNumber && (
                  <p className="mt-1 text-xs text-[#BE123C]">
                    {fieldErrors.mobileNumber}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="academy-email"
                  className="block text-[13px] font-medium text-[#1F2937] mb-1"
                >
                  Email Address <span className="text-[#EA580C]">*</span>
                </label>
                <div className="relative group">
                  <Mail size={16} className={iconClass("email")} />
                  <input
                    id="academy-email"
                    name="email"
                    maxLength={254}
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={getInputClass("email")}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-[#BE123C]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            {/* City & Interested Course (Equal-Width Two-Column Row on >= sm) */}
            <div className="modal-form-stagger grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="min-w-0">
                <label
                  htmlFor="academy-city"
                  className="block text-[13px] font-medium text-[#1F2937] mb-1"
                >
                  City <span className="text-[#EA580C]">*</span>
                </label>

                <div className="relative group">
                  <MapPin
                    size={16}
                    className={iconClass("city")}
                  />

                  <input
                    id="academy-city"
                    name="city"
                    type="text"
                    required
                    autoComplete="address-level2"
                    maxLength={100}
                    value={formData.city}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="Enter your city"
                    aria-invalid={Boolean(fieldErrors.city)}
                    className={getInputClass("city")}
                  />
                </div>

                {fieldErrors.city && (
                  <p className="mt-1 text-xs text-[#BE123C]">
                    {fieldErrors.city}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="academy-course-select"
                  className="block text-[13px] font-medium text-[#1F2937] mb-1"
                >
                  Interested Course <span className="text-[#EA580C]">*</span>
                </label>
                <div className="relative group">
                  <GraduationCap
                    size={16}
                    className={iconClass("interestedCourse")}
                  />
                  <select
                    id="academy-course-select"
                    name="interestedCourse"
                    required
                    value={formData.interestedCourse}
                    onChange={handleChange}
                    disabled={loading}
                    aria-invalid={Boolean(fieldErrors.interestedCourse)}
                    className={`${getInputClass("interestedCourse")} min-w-0 truncate appearance-none pr-10 cursor-pointer ${!formData.interestedCourse ? "text-[#64748B]/75" : ""
                      }`}
                  >
                    <option value="">Select a course or program</option>
                    {courseOptions.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] transition-colors duration-200 group-focus-within:text-[#EA580C]"
                  />
                </div>
                {fieldErrors.interestedCourse && (
                  <p className="mt-1 text-xs text-[#BE123C]">
                    {fieldErrors.interestedCourse}
                  </p>
                )}
              </div>
            </div>

            {/* Optional Compact Message */}
            <div className="modal-form-stagger">
              <label
                htmlFor="academy-message"
                className="block text-[13px] font-medium text-[#1F2937] mb-1"
              >
                Message{" "}
                <span className="text-[#64748B] font-normal">(Optional)</span>
              </label>
              <textarea
                id="academy-message"
                name="message"
                maxLength={2000}
                rows={2}
                value={formData.message}
                onChange={handleChange}
                disabled={loading}
                placeholder="Share your learning goals or questions..."
                className="w-full rounded-[9px] border border-[#DCE7E8] bg-[#F5F9FA] px-3.5 py-2 text-sm text-[#111111] placeholder:text-[#64748B]/75 focus:border-[#EA580C] focus:outline-none focus:ring-[3px] focus:ring-[#FDBA74]/45 transition-all duration-200 resize-none"
              />
            </div>

            {/* Enquiry Submission Status */}
            {statusMessage && (
              <div
                role={statusType === "error" ? "alert" : "status"}
                className={`flex items-start gap-2.5 rounded-[10px] border px-3.5 py-2.5 text-xs ${statusType === "success"
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
                  }`}
              >
                {statusType === "success" ? (
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                )}
                <span>{statusMessage}</span>
              </div>
            )}

            {/* Full-Width Pill Submit Button */}
            <div className="modal-form-stagger pt-1">
              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="group w-full h-[50px] rounded-full bg-[#111111] pl-6 pr-1.5 flex items-center justify-between text-[15px] font-semibold text-white transition-colors duration-350 ease-out hover:bg-[#C2410C] active:bg-[#C2410C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span aria-hidden="true" className="w-9 h-9 shrink-0" />
                <span>{loading ? "Submitting..." : "Submit Enquiry"}</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#111111] flex items-center justify-center shrink-0 transition-colors duration-350 ease-out group-hover:text-[#C2410C] group-active:text-[#C2410C]">
                  {loading ? (
                    <span aria-hidden="true" className="w-4 h-4 rounded-full border-2 border-[#111111]/25 border-t-[#111111] animate-spin" />
                  ) : (
                    <ArrowUpRight
                      size={17}
                      strokeWidth={2.2}
                      className="transition-transform duration-350 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
                    />
                  )}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AcademyEnquiryModal;
