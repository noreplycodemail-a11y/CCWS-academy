
import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  MessagesSquare,
  Sparkles,
  Send,
} from "lucide-react";

import gsap from "gsap";

import "@fontsource-variable/plus-jakarta-sans";

const ContactHero = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas) return;

    const mm = gsap.matchMedia();

    // ================= ENTRANCE ANIMATION =================

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const select = gsap.utils.selector(section);

        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .from(select(".ch-breadcrumb"), {
            y: 12,
            opacity: 0,
            duration: 0.5,
          })
          .from(
            select(".ch-eyebrow"),
            {
              y: 15,
              opacity: 0,
              duration: 0.5,
            },
            0.1
          )

          // Heading reveal without text clipping

          .from(
            select(".ch-heading"),
            {
              y: 35,
              opacity: 0,
              duration: 0.85,
              stagger: 0.13,
            },
            0.2
          )

          .from(
            select(".ch-brush"),
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.8,
            },
            0.6
          )

          .from(
            select(".ch-copy"),
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              stagger: 0.12,
            },
            0.5
          )

          // Background HELLO animation

          .from(
            select(".ch-outline"),
            {
              scale: 0.85,
              opacity: 0,
              duration: 1.1,
            },
            0.3
          )

          // First message enters from left

          .from(
            select(".ch-message-one"),
            {
              x: -70,
              y: 15,
              opacity: 0,
              scale: 0.94,
              duration: 0.9,
            },
            0.55
          )

          // Second message enters from right

          .from(
            select(".ch-message-two"),
            {
              x: 70,
              y: 15,
              opacity: 0,
              scale: 0.94,
              duration: 0.9,
            },
            0.8
          )

          // Third message enters from bottom

          .from(
            select(".ch-message-three"),
            {
              y: 45,
              opacity: 0,
              scale: 0.94,
              duration: 0.85,
            },
            1.05
          )

          .from(
            select(".ch-decoration"),
            {
              opacity: 0,
              duration: 0.7,
            },
            0.8
          )

          .from(
            select(".ch-bottom"),
            {
              y: 12,
              opacity: 0,
              duration: 0.6,
            },
            1.15
          );

        // ================= FLOATING CARDS =================

        const floatingTweens = select(".ch-float").map(
          (element, index) =>
            gsap.to(element, {
              y: index === 1 ? 7 : -7,
              duration: 2.8 + index * 0.45,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 1.9 + index * 0.25,
            })
        );

        // ================= TYPING DOTS =================

        gsap.to(select(".ch-dot"), {
          y: -4,
          opacity: 0.4,
          duration: 0.45,
          stagger: 0.14,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.9,
        });

        // Pause floating animation on card hover

        const cards = select(".ch-hover-card");

        const listeners = cards.map((card, index) => {
          const handleEnter = () => {
            floatingTweens[index]?.pause();
          };

          const handleLeave = () => {
            floatingTweens[index]?.resume();
          };

          card.addEventListener("mouseenter", handleEnter);
          card.addEventListener("mouseleave", handleLeave);

          return {
            card,
            handleEnter,
            handleLeave,
          };
        });

        return () => {
          listeners.forEach(
            ({ card, handleEnter, handleLeave }) => {
              card.removeEventListener(
                "mouseenter",
                handleEnter
              );

              card.removeEventListener(
                "mouseleave",
                handleLeave
              );
            }
          );
        };
      },
      section
    );

    // ================= CURSOR PARALLAX =================

    mm.add(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const layers = Array.from(
          canvas.querySelectorAll(".ch-parallax")
        );

        const setters = layers.map((layer) => ({
          x: gsap.quickTo(layer, "x", {
            duration: 0.8,
            ease: "power3.out",
          }),

          y: gsap.quickTo(layer, "y", {
            duration: 0.8,
            ease: "power3.out",
          }),
        }));

        const handleMove = (event) => {
          const rect = canvas.getBoundingClientRect();

          const x =
            (event.clientX - rect.left) / rect.width - 0.5;

          const y =
            (event.clientY - rect.top) / rect.height - 0.5;

          setters.forEach((setter, index) => {
            const depth = 10 + index * 5;

            setter.x(x * depth);
            setter.y(y * depth);
          });
        };

        const handleLeave = () => {
          setters.forEach((setter) => {
            setter.x(0);
            setter.y(0);
          });
        };

        canvas.addEventListener("mousemove", handleMove);
        canvas.addEventListener("mouseleave", handleLeave);

        return () => {
          canvas.removeEventListener(
            "mousemove",
            handleMove
          );

          canvas.removeEventListener(
            "mouseleave",
            handleLeave
          );

          setters.forEach((setter) => {
            setter.x.tween.kill();
            setter.y.tween.kill();
          });
        };
      }
    );

    return () => mm.revert();
  }, []);

  // ================= SCROLL TO CONTACT FORM =================

  const scrollToContact = () => {
    const contactSection =
      document.getElementById("contact-form");

    if (!contactSection) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    contactSection.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F8F4EE] py-5 sm:py-6 lg:py-7"
      style={{
        fontFamily: '"Plus Jakarta Sans Variable", sans-serif',
      }}
    >
      <div className="mx-auto w-[90%] max-w-[1440px]">

        {/* ================= BREADCRUMB ================= */}

        <div className="ch-breadcrumb flex items-center justify-between gap-4 border-b border-[#DED1C4] pb-4">

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium"
          >

            <Link
              to="/"
              className="text-[#77716B] transition-colors hover:text-[#EA580C]"
            >
              Home
            </Link>

            <ChevronRight
              size={13}
              className="text-[#A99B8D]"
            />

            <span
              aria-current="page"
              className="text-[#EA580C]"
            >
              Contact
            </span>

          </nav>

          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.15em] text-[#978777] sm:block">
            The Human Side of Technology.
          </span>

        </div>

        {/* ================= HERO CONTENT ================= */}

        <div className="grid items-center gap-8 py-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-8">

          {/* ================= LEFT CONTENT ================= */}

          <div className="relative z-10 min-w-0">

            <div className="ch-eyebrow flex items-center gap-3">

              <span className="h-px w-8 shrink-0 bg-[#EA580C]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#EA580C] sm:text-[11px]">
                Let's Start a Conversation
              </span>

            </div>

            {/* Heading - clipping fixed */}

            <h1 className="mt-5 overflow-visible font-extrabold leading-[1.14] tracking-[-0.06em]">

              <span className="ch-heading block overflow-visible pb-1 text-[clamp(40px,5.2vw,76px)] text-[#141414]">
                Big Ideas.
              </span>

              <span className="ch-heading block overflow-visible pb-1 text-[clamp(40px,5.2vw,76px)] text-[#141414]">
                Begin With
              </span>

              <span className="relative inline-block overflow-visible pb-3">

                <span className="ch-heading block overflow-visible text-[clamp(46px,5.8vw,85px)] leading-[1.15] text-[#EA580C]">
                  a Hello.
                </span>

                <svg
                  aria-hidden="true"
                  viewBox="0 0 350 18"
                  preserveAspectRatio="none"
                  className="ch-brush absolute bottom-0 left-0 h-[8px] w-[95%]"
                >
                  <path
                    d="M2 12 Q145 -5 348 8 Q180 4 2 17 Z"
                    fill="#EA580C"
                  />
                </svg>

              </span>

            </h1>

            {/* Description */}

            <p className="ch-copy mt-5 max-w-[460px] text-sm leading-[1.85] text-[#77716B] sm:text-[15px]">
              Questions, ambitions or a little curiosity?
              Whatever brings you here, we'd love to hear
              from you.
            </p>

            {/* CTA Button */}

            <button
              type="button"
              onClick={scrollToContact}
              className="ch-copy group relative isolate mt-6 inline-flex cursor-pointer items-center gap-5 overflow-hidden rounded-full bg-[#141414] px-6 py-3.5 text-[13px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA580C]"
            >

              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-[#EA580C] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none"
              />

              Start a Conversation

              <ArrowDownRight
                size={19}
                className="text-[#F97316] transition-all duration-300 group-hover:text-white motion-safe:group-hover:translate-x-1 motion-safe:group-hover:translate-y-1"
              />

            </button>

          </div>

          {/* ================= RIGHT CONVERSATION CANVAS ================= */}

          <div
            ref={canvasRef}
            aria-hidden="true"
            className="relative isolate flex min-h-[360px] min-w-0 flex-col justify-center overflow-visible px-2 py-8 sm:px-6 lg:min-h-[430px] lg:px-8"
          >

            {/* ================= DOTTED BACKGROUND ================= */}

            <div
              className="pointer-events-none absolute inset-0 -z-20 opacity-60"
              style={{
                backgroundImage:
                  "radial-gradient(#CDB7A2 0.9px, transparent 0.9px)",
                backgroundSize: "18px 18px",
                maskImage:
                  "radial-gradient(ellipse at center, black 25%, transparent 80%)",
              }}
            />

            {/* Subtle background glow */}

            <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.035),transparent_70%)]" />

            {/* ================= HELLO BACKGROUND ================= */}

            <div className="pointer-events-none absolute left-1/2 top-[37%] -z-10 w-full -translate-x-1/2 -translate-y-1/2 text-center">

              <span
                className="ch-outline inline-block select-none whitespace-nowrap text-[clamp(65px,9.5vw,150px)] font-extrabold leading-none tracking-[-0.075em]"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "1.5px #C4AE96",
                }}
              >
                HELLO.
              </span>

            </div>

            {/* ================= CONNECTING LINES ================= */}

            <svg
              viewBox="0 0 600 430"
              fill="none"
              preserveAspectRatio="none"
              className="ch-decoration pointer-events-none absolute inset-0 -z-10 h-full w-full"
            >

              <path
                d="M65 70 C500 0 120 190 515 200 S180 360 530 390"
                stroke="#C4AE96"
                strokeWidth="1.3"
                strokeDasharray="5 8"
              />

              <circle
                cx="65"
                cy="70"
                r="4"
                fill="#EA580C"
              />

              <circle
                cx="515"
                cy="200"
                r="3.5"
                fill="#EA580C"
              />

              <circle
                cx="530"
                cy="390"
                r="4.5"
                fill="#EA580C"
              />

            </svg>

            {/* ================= MESSAGE ONE ================= */}

            <div className="ch-parallax relative z-10 w-[90%] self-start hover:z-30 sm:w-[76%]">

              <div className="ch-message-one">

                <div className="ch-float">

                  <div className="ch-hover-card group relative -rotate-[4deg] rounded-[14px] rounded-bl-[2px] bg-[#141414] px-5 py-4 text-white shadow-[0_10px_30px_rgba(0,0,0,0.07)] transition-[transform,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-0 motion-safe:hover:scale-[1.04] hover:shadow-[0_16px_35px_rgba(0,0,0,0.15)] sm:px-6 sm:py-5">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#303030] transition-colors duration-300 group-hover:bg-[#EA580C]">

                        <MessagesSquare
                          size={20}
                          strokeWidth={1.6}
                          className="text-[#F97316] transition-colors group-hover:text-white"
                        />

                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#AAAAAA] sm:text-[10px]">
                          CCWS Academy
                        </p>

                        <p className="mt-1.5 text-[13px] font-semibold leading-relaxed sm:text-[16px]">
                          What's your next big ambition?
                        </p>

                      </div>

                      <ArrowUpRight
                        size={19}
                        className="shrink-0 text-[#F97316] transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                      />

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= MESSAGE TWO ================= */}

            <div className="ch-parallax relative z-10 mt-12 w-[86%] self-end hover:z-30 sm:mt-16 sm:w-[72%]">

              <div className="ch-message-two">

                <div className="ch-float">

                  <div className="ch-hover-card group rotate-[4deg] rounded-[14px] rounded-br-[2px] bg-[#EA580C] px-5 py-4 text-white shadow-[0_10px_30px_rgba(234,88,12,0.1)] transition-[transform,box-shadow] duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-0 motion-safe:hover:scale-[1.04] hover:shadow-[0_16px_35px_rgba(234,88,12,0.2)] sm:px-6 sm:py-5">

                    <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/90 sm:text-[10px]">
                      Your Next Chapter
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-3">

                      <p className="text-[13px] font-semibold leading-relaxed sm:text-[16px]">
                        I'm ready to build my future.
                      </p>

                      <Send
                        size={19}
                        strokeWidth={1.5}
                        className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                      />

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* ================= MESSAGE THREE ================= */}

            <div className="ch-parallax relative z-10 ml-3 mt-6 w-[86%] self-start hover:z-30 sm:ml-10 sm:mt-8 sm:w-[70%]">

              <div className="ch-message-three">

                <div className="ch-float">

                  <div className="ch-hover-card group -rotate-[3deg] rounded-[14px] rounded-bl-[2px] border border-[#E1D4C5] bg-white px-5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-[transform,box-shadow,border-color] duration-500 ease-out motion-safe:hover:-translate-y-2 motion-safe:hover:rotate-0 motion-safe:hover:scale-[1.04] hover:border-[#EA580C]/40 hover:shadow-[0_16px_35px_rgba(0,0,0,0.09)] sm:px-6 sm:py-5">

                    <div className="flex items-center gap-2">

                      <Sparkles
                        size={16}
                        className="shrink-0 text-[#EA580C] transition-transform duration-500 motion-safe:group-hover:rotate-12"
                      />

                      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#EA580C] sm:text-[10px]">
                        Let's Make It Happen
                      </p>

                    </div>

                    <div className="mt-2 flex items-center justify-between gap-3">

                      <p className="text-[13px] font-semibold leading-relaxed text-[#141414] sm:text-[16px]">
                        We're here to guide you.
                      </p>

                      {/* Typing dots */}

                      <div className="flex shrink-0 items-center gap-1.5">

                        {[0, 1, 2].map((dot) => (
                          <span
                            key={dot}
                            className="ch-dot h-[5px] w-[5px] rounded-full bg-[#EA580C]"
                          />
                        ))}

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Decorative top icon */}

            <Sparkles
              size={30}
              strokeWidth={1}
              className="ch-decoration pointer-events-none absolute right-2 top-3 text-[#C4AE96]"
            />

            {/* Decorative bottom text */}

            <span className="ch-decoration pointer-events-none absolute bottom-1 right-3 hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A58D75] sm:block">
              A Simple Hello.
            </span>

          </div>

        </div>

        {/* ================= BOTTOM STRIP ================= */}

        <div className="ch-bottom flex items-center justify-between gap-4 border-t border-[#DED1C4] pt-4">

          <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#927D6B] sm:text-[10px]">
            Ask. Connect. Begin.
          </span>

          <div className="flex items-center gap-2">

            <span className="text-right text-[9px] font-bold uppercase tracking-[0.12em] text-[#EA580C] sm:text-[10px]">
              Every Conversation Opens a Door.
            </span>

            <ArrowUpRight
              size={15}
              className="shrink-0 text-[#EA580C]"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactHero;
