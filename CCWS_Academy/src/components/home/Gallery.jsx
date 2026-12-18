import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import studentsCodingImg from "../../assets/images/about-student.jpg";
import classroomTrainingImg from "../../assets/images/web.jpg";
import teamworkImg from "../../assets/images/about-section.png";
import mentorInteractionImg from "../../assets/images/about-mentor.png";
import workshopSessionImg from "../../assets/images/image.png";
import internshipMentoringImg from "../../assets/images/internship.jpg";
import fullStackTeamImg from "../../assets/images/full-stack.jpg";
import dsaProblemSolvingImg from "../../assets/images/dsa.jpg";
import pythonLabImg from "../../assets/images/python.jpg";

gsap.registerPlugin(ScrollTrigger);

const AUTOPLAY_INTERVAL = 4500;
const GAP_PX = 12;
const ACTIVE_FLEX_RATIO = 3.4;

const galleryItems = [
  {
    id: "students-coding",
    image: studentsCodingImg,
    alt: "Students collaborating on code together in the CCWS Academy lab",
    objectPosition: "center 35%",
  },
  {
    id: "classroom-training",
    image: classroomTrainingImg,
    alt: "Instructor leading interactive classroom training at CCWS Academy",
    objectPosition: "center 28%",
  },
  {
    id: "teamwork",
    image: teamworkImg,
    alt: "Students building projects in teams at CCWS Academy",
    objectPosition: "center 35%",
  },
  {
    id: "mentor-interactions",
    image: mentorInteractionImg,
    alt: "Industry mentor guiding students through hands-on software training",
    objectPosition: "center 28%",
  },
  {
    id: "workshop-session",
    image: workshopSessionImg,
    alt: "Mentor reviewing live project code with students at CCWS Academy",
    objectPosition: "center 35%",
  },
  {
    id: "internship-mentoring",
    image: internshipMentoringImg,
    alt: "Mentor assisting interns during practical coding session",
    objectPosition: "center 30%",
  },
  {
    id: "full-stack-team",
    image: fullStackTeamImg,
    alt: "Full stack trainees collaborating on software architecture",
    objectPosition: "center 35%",
  },
  {
    id: "dsa-problem-solving",
    image: dsaProblemSolvingImg,
    alt: "Students solving algorithm flowcharts and coding problems together",
    objectPosition: "center 30%",
  },
  {
    id: "python-lab",
    image: pythonLabImg,
    alt: "Guided Python programming session inside the computer lab",
    objectPosition: "center 30%",
  },
];

const TOTAL_ITEMS = galleryItems.length;
const clonedGalleryItems = [0, 1, 2].flatMap((cloneSet) =>
  galleryItems.map((item) => ({
    ...item,
    renderKey: `${cloneSet}-${item.id}`,
  }))
);

const getVisibleCount = () => {
  if (typeof window === "undefined") return 4;
  if (window.matchMedia("(min-width: 1024px)").matches) return 4;
  if (window.matchMedia("(min-width: 768px)").matches) return 3;
  return 2;
};

const Gallery = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const touchStartRef = useRef(null);
  const lastPointerDownAtRef = useRef(0);

  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [trackIndex, setTrackIndex] = useState(TOTAL_ITEMS);
  const trackIndexRef = useRef(TOTAL_ITEMS);
  const [hoveredOffset, setHoveredOffset] = useState(null);
  const [isTransitionDisabled, setIsTransitionDisabled] = useState(false);

  const [isHovering, setIsHovering] = useState(false);
  const [isKeyboardInteracting, setIsKeyboardInteracting] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() => document.hidden);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useLayoutEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  // Keep 4 images on desktop, 3 on tablet, 2 on mobile
  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");
    const tabletMedia = window.matchMedia("(min-width: 768px)");

    const updateVisibleCount = () => {
      setVisibleCount(getVisibleCount());
    };

    desktopMedia.addEventListener("change", updateVisibleCount);
    tabletMedia.addEventListener("change", updateVisibleCount);

    return () => {
      desktopMedia.removeEventListener("change", updateVisibleCount);
      tabletMedia.removeEventListener("change", updateVisibleCount);
    };
  }, []);

  // Track reduced-motion preference
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  // Pause autoplay when browser tab is inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Restore transition after an instant infinite-loop wrap
  useLayoutEffect(() => {
    if (!isTransitionDisabled) return undefined;

    // Commit non-transitioned position before re-enabling CSS transitions
    void trackRef.current?.offsetWidth;

    const frameId = window.requestAnimationFrame(() => {
      setIsTransitionDisabled(false);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [isTransitionDisabled, trackIndex]);

  const stepSlide = useCallback(
    (delta) => {
      setHoveredOffset(null);
      const current = trackIndexRef.current;
      const next = current + delta;

      if (next < 2 || next > TOTAL_ITEMS * 3 - visibleCount - 2) {
        const normalized =
          ((current % TOTAL_ITEMS) + TOTAL_ITEMS) % TOTAL_ITEMS;
        const wrappedNext = normalized + TOTAL_ITEMS + delta;
        setIsTransitionDisabled(true);
        trackIndexRef.current = wrappedNext;
        setTrackIndex(wrappedNext);
        return;
      }

      trackIndexRef.current = next;
      setTrackIndex(next);
    },
    [visibleCount]
  );

  const goToSlide = useCallback(
    (targetIndex) => {
      setHoveredOffset(null);
      const current = trackIndexRef.current;
      const normalized =
        ((current % TOTAL_ITEMS) + TOTAL_ITEMS) % TOTAL_ITEMS;
      let diff = targetIndex - normalized;
      if (diff > TOTAL_ITEMS / 2) diff -= TOTAL_ITEMS;
      if (diff < -TOTAL_ITEMS / 2) diff += TOTAL_ITEMS;
      if (diff === 0) return;

      const next = current + diff;
      if (next < 2 || next > TOTAL_ITEMS * 3 - visibleCount - 2) {
        const wrappedNext = normalized + TOTAL_ITEMS + diff;
        setIsTransitionDisabled(true);
        trackIndexRef.current = wrappedNext;
        setTrackIndex(wrappedNext);
        return;
      }

      trackIndexRef.current = next;
      setTrackIndex(next);
    },
    [visibleCount]
  );

  // Seamless infinite wrap once slide transition completes
  const handleTrackTransitionEnd = (event) => {
    if (
      event.target !== trackRef.current ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    if (trackIndex >= TOTAL_ITEMS * 2 || trackIndex < TOTAL_ITEMS) {
      const wrapped =
        (((trackIndex % TOTAL_ITEMS) + TOTAL_ITEMS) % TOTAL_ITEMS) +
        TOTAL_ITEMS;
      setIsTransitionDisabled(true);
      setTrackIndex(wrapped);
    }
  };

  // Automatic 4500ms slide advancement (pauses during hover/interaction/hidden/reduced-motion)
  useEffect(() => {
    if (
      isHovering ||
      isKeyboardInteracting ||
      isTabHidden ||
      reducedMotion
    ) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      stepSlide(1);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(timerId);
  }, [
    trackIndex,
    isHovering,
    isKeyboardInteracting,
    isTabHidden,
    reducedMotion,
    stepSlide,
  ]);

  // GSAP ScrollTrigger entrance reveal
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".gallery-heading-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: section,
            start: "top 84%",
            once: true,
          },
        });

        gsap.from("[data-gallery-initial='true']", {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".gallery-viewport",
            start: "top 86%",
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Touch swipe navigation on mobile/tablet
  const handleTouchStart = (event) => {
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current) return;

    const distanceX =
      touchStartRef.current.x - event.changedTouches[0].clientX;
    const distanceY =
      touchStartRef.current.y - event.changedTouches[0].clientY;

    if (
      Math.abs(distanceX) > 45 &&
      Math.abs(distanceX) > Math.abs(distanceY)
    ) {
      stepSlide(distanceX > 0 ? 1 : -1);
    }

    touchStartRef.current = null;
  };

  // Calculate layout proportions for active (expanded) and inactive panels
  const hasExpandedSlot = visibleCount >= 3;
  const activeRatio = hasExpandedSlot ? ACTIVE_FLEX_RATIO : 1;
  const defaultOffset = hasExpandedSlot ? 1 : -1;
  const currentOffset = hoveredOffset !== null ? hoveredOffset : defaultOffset;
  const activeSlotIndex = currentOffset >= 0 ? trackIndex + currentOffset : -1;

  const totalGapPx = (visibleCount - 1) * GAP_PX;
  const totalUnits = visibleCount - 1 + activeRatio;
  const inactiveWidthCss = `calc((100% - ${totalGapPx}px) / ${totalUnits})`;
  const activeWidthCss = `calc((100% - ${totalGapPx}px) * ${activeRatio} / ${totalUnits})`;
  const trackTranslateCss = `translateX(calc(-${trackIndex} * ((100% - ${totalGapPx}px) / ${totalUnits} + ${GAP_PX}px)))`;

  const currentSlide = ((trackIndex % TOTAL_ITEMS) + TOTAL_ITEMS) % TOTAL_ITEMS;
  const shouldAnimate = !isTransitionDisabled && !reducedMotion;

  return (
    <section
      ref={sectionRef}
      id="life-at-ccws"
      className="relative w-full overflow-x-clip bg-[#FCF6EF] px-4 py-8 sm:py-9 md:px-8 lg:py-10"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {/* Section Header */}
        <div className="mx-auto max-w-[780px] text-center">
          <div className="gallery-heading-reveal mb-2 inline-flex items-center justify-center gap-3">
            <span
              className="h-px w-8 bg-[#F97316]/60 sm:w-12"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F97316] sm:text-sm">
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[#F97316]"
                aria-hidden="true"
              />
              <span>LIFE AT CCWS ACADEMY</span>
            </span>
            <span
              className="h-px w-8 bg-[#F97316]/60 sm:w-12"
              aria-hidden="true"
            />
          </div>

          <h2 className="gallery-heading-reveal font-sans text-[clamp(28px,3.1vw,44px)] font-extrabold leading-[1.14] tracking-[-0.035em] text-[#111111]">
            Where Learning Meets{" "}
            <span className="text-[#F97316]">Experience.</span>
          </h2>

          <p className="gallery-heading-reveal mx-auto mt-2.5 max-w-[650px] text-[15px] leading-[1.65] text-[#52616B] sm:text-base">
            Explore moments of creativity, collaboration, hands-on learning and
            growth at CCWS Academy.
          </p>
        </div>

        {/* Interactive Gallery + Navigation Wrapper */}
        <div
          aria-roledescription="carousel"
          aria-label="Life at CCWS Academy gallery"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            setHoveredOffset(null);
          }}
          onPointerDownCapture={() => {
            lastPointerDownAtRef.current = performance.now();
          }}
          onFocusCapture={() => {
            if (performance.now() - lastPointerDownAtRef.current < 300) {
              setIsKeyboardInteracting(false);
              return;
            }
            setIsKeyboardInteracting(true);
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsKeyboardInteracting(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              stepSlide(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              stepSlide(1);
            }
          }}
          className="mt-6 sm:mt-7"
        >
          {/* Viewport */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStartRef.current = null;
            }}
            className="gallery-viewport w-full touch-pan-y overflow-hidden py-6 -my-6"
          >
            {/* Cloned Infinite Flex Track */}
            <div
              ref={trackRef}
              onTransitionEnd={handleTrackTransitionEnd}
              className={`flex w-full flex-row flex-nowrap items-stretch gap-3 ${
                shouldAnimate
                  ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "transition-none"
              }`}
              style={{ transform: trackTranslateCss }}
            >
              {clonedGalleryItems.map((item, idx) => {
                const offsetFromTrack = idx - trackIndex;
                const isVisible =
                  offsetFromTrack >= 0 && offsetFromTrack < visibleCount;
                const isActive = idx === activeSlotIndex;
                const isInitiallyVisible =
                  idx >= TOTAL_ITEMS && idx < TOTAL_ITEMS + 4;

                return (
                  <div
                    key={item.renderKey}
                    data-gallery-initial={
                      isInitiallyVisible ? "true" : undefined
                    }
                    aria-hidden={!isVisible}
                    onMouseEnter={() => {
                      if (isVisible) {
                        setHoveredOffset(offsetFromTrack);
                      }
                    }}
                    style={{
                      flex: `0 0 ${isActive ? activeWidthCss : inactiveWidthCss}`,
                    }}
                    className={`relative h-[200px] min-w-0 overflow-hidden rounded-[22px] border-[1.5px] bg-[#EFE4D6] sm:h-[230px] md:h-[260px] lg:h-[320px] ${
                      shouldAnimate
                        ? "transition-[flex-basis,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        : "transition-none"
                    } ${
                      isActive
                        ? "border-white shadow-[0_14px_30px_-10px_rgba(249,115,22,0.32)]"
                        : "border-transparent shadow-none"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading={isInitiallyVisible ? "eager" : "lazy"}
                      decoding="async"
                      className="block h-full w-full select-none object-cover"
                      style={{ objectPosition: item.objectPosition }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Minimal Previous / Pagination Dots / Next Controls */}
          <div className="mt-5 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous gallery image"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#111111] shadow-[0_6px_16px_rgba(17,17,17,0.08)] transition-[border-color,color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1.5">
              {galleryItems.map((item, idx) => {
                const isDotActive = currentSlide === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Show gallery photo ${idx + 1}`}
                    aria-current={isDotActive}
                    className="flex h-6 items-center justify-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isDotActive
                          ? "w-6 bg-[#F97316]"
                          : "w-2 bg-[#111111]/20 hover:bg-[#F97316]/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next gallery image"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F97316] text-white shadow-[0_6px_16px_rgba(249,115,22,0.28)] transition-[background-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
            >
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
