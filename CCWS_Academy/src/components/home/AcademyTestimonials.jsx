import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Quote, Star } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Access Authority",
    initials: "AA",
    feedback:
      "I had a good experience working with Code Crafters. The team was responsive, understood my requirements clearly, and delivered the website on time.",
  },
  {
    name: "Shweta Sharma",
    initials: "SS",
    feedback:
      "Great experience with Code Crafter Web Solutions! Professional team, quality work, and excellent service. Highly recommended!",
  },
  {
    name: "Ayushi Srivastava",
    initials: "AS",
    feedback:
      "Great experience with a professional and supportive team. Excellent service and quality work. Highly recommended.",
  },
  {
    name: "monika pandey",
    initials: "MP",
    feedback:
      "Highly skilled and professional team. They took time to understand my needs and accordingly designed my website. Have ample patience to design and redesign and alter the content according to the clients requirements... thank Code Crafter Team",
  },
];

const getVisibleCount = () => {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

const getBaseTrackOffset = (count) => count - Math.floor((count - 1) / 2);

const AcademyTestimonials = () => {
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const trackRef = useRef(null);
  const activeIndexRef = useRef(0);
  const trackOffsetRef = useRef(getBaseTrackOffset(getVisibleCount()));
  const visibleCountRef = useRef(getVisibleCount());
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef(null);
  const animationFrameRef = useRef(null);

  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackOffset, setTrackOffset] = useState(getBaseTrackOffset(getVisibleCount()));
  const [isTeleporting, setIsTeleporting] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const baseTrackOffset = getBaseTrackOffset(visibleCount);
  const totalTrackItems = reviews.length + visibleCount * 2;
  const trackItems = Array.from({ length: totalTrackItems }, (_, slot) => {
    const reviewIndex =
      (slot - visibleCount + reviews.length) % reviews.length;

    return {
      review: reviews[reviewIndex],
      reviewIndex,
      slot,
      isVisible: slot >= trackOffset && slot < trackOffset + visibleCount,
    };
  });

  useEffect(() => {
    const updateLayout = () => {
      const nextCount = getVisibleCount();
      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

      setPrefersReducedMotion(motionQuery.matches);

      if (nextCount === visibleCountRef.current) return;

      visibleCountRef.current = nextCount;
      setVisibleCount(nextCount);
      isAnimatingRef.current = false;
      setIsAnimating(false);
      setIsTeleporting(true);

      const nextOffset =
        getBaseTrackOffset(nextCount) + activeIndexRef.current;
      trackOffsetRef.current = nextOffset;
      setTrackOffset(nextOffset);

      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = window.requestAnimationFrame(() => {
        animationFrameRef.current = null;
        setIsTeleporting(false);
      });
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionQuery.matches);
    const carouselElement = carouselRef.current;
    let observer;

    if (!carouselElement || !("IntersectionObserver" in window)) {
      setIsInView(true);
    } else {
      observer = new IntersectionObserver(
        ([entry]) => setIsInView(entry.isIntersecting),
        { threshold: 0.15 }
      );
      observer.observe(carouselElement);
    }

    window.addEventListener("resize", updateLayout);
    motionQuery.addEventListener("change", updateMotionPreference);
    updateMotionPreference();

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateLayout);
      motionQuery.removeEventListener("change", updateMotionPreference);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return;

      const context = gsap.context(() => {}, sectionRef);

      try {
        context.add(() => {
          gsap
            .timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 82%",
                once: true,
              },
            })
            .from(".testimonial-eyebrow", {
              y: 14,
              autoAlpha: 0,
              duration: 0.75,
            })
            .from(
              ".testimonial-heading-line",
              { yPercent: 108, duration: 0.85 },
              "-=0.48"
            )
            .from(
              ".testimonial-description",
              { y: 16, autoAlpha: 0, duration: 0.75 },
              "-=0.5"
            )
            .from(
              ".testimonial-card-reveal",
              {
                y: 22,
                scale: 0.98,
                autoAlpha: 0,
                duration: 0.8,
                stagger: 0.13,
              },
              "-=0.38"
            )
            .from(
              ".testimonial-controls",
              { y: 12, autoAlpha: 0, duration: 0.7 },
              "-=0.45"
            );
        });
      } catch (error) {
        context.revert();
        console.error("AcademyTestimonials animation initialization failed:", error);
      }

      return () => context.revert();
    });

    return () => media.revert();
  }, []);

  useEffect(() => {
    if (!prefersReducedMotion) return;

    isAnimatingRef.current = false;
    setIsAnimating(false);
    const normalizedOffset = baseTrackOffset + activeIndex;
    if (normalizedOffset === trackOffsetRef.current) return;

    trackOffsetRef.current = normalizedOffset;
    setTrackOffset(normalizedOffset);
    setIsAnimating(false);
    setIsTeleporting(true);

    animationFrameRef.current = window.requestAnimationFrame(() => {
      animationFrameRef.current = null;
      setIsTeleporting(false);
    });
  }, [activeIndex, baseTrackOffset, prefersReducedMotion]);

  const moveReviews = useCallback(
    (distance, pauseAutoplay = true) => {
      if (isAnimatingRef.current || distance === 0) return;
      if (pauseAutoplay) setIsManuallyPaused(true);

      const currentIndex = activeIndexRef.current;
      const nextIndex =
        (currentIndex + distance + reviews.length) % reviews.length;
      const baseOffset = getBaseTrackOffset(visibleCount);

      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      if (prefersReducedMotion) {
        const nextOffset = baseOffset + nextIndex;
        trackOffsetRef.current = nextOffset;
        setTrackOffset(nextOffset);
        return;
      }

      isAnimatingRef.current = true;
      setIsAnimating(true);
      const nextOffset = baseOffset + currentIndex + distance;
      trackOffsetRef.current = nextOffset;
      setTrackOffset(nextOffset);
    },
    [prefersReducedMotion, visibleCount]
  );

  useEffect(() => {
    if (
      !isInView ||
      isManuallyPaused ||
      isHovered ||
      isFocused ||
      prefersReducedMotion
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      moveReviews(1, false);
    }, 5500);

    return () => window.clearInterval(intervalId);
  }, [
    isInView,
    isManuallyPaused,
    isHovered,
    isFocused,
    prefersReducedMotion,
    moveReviews,
  ]);

  const handleTrackTransitionEnd = (event) => {
    if (
      event.target !== trackRef.current ||
      event.propertyName !== "transform" ||
      !isAnimatingRef.current
    ) {
      return;
    }

    let normalizedOffset = trackOffset;
    if (activeIndex === 0 && trackOffset > baseTrackOffset + reviews.length - 1) {
      normalizedOffset = baseTrackOffset;
    } else if (activeIndex === reviews.length - 1 && trackOffset < baseTrackOffset) {
      normalizedOffset = baseTrackOffset + reviews.length - 1;
    }

    if (normalizedOffset !== trackOffset) {
      setIsTeleporting(true);
      trackOffsetRef.current = normalizedOffset;
      setTrackOffset(normalizedOffset);
      animationFrameRef.current = window.requestAnimationFrame(() => {
        animationFrameRef.current = null;
        setIsTeleporting(false);
        setIsAnimating(false);
        isAnimatingRef.current = false;
      });
      return;
    }

    setIsAnimating(false);
    isAnimatingRef.current = false;
  };

  const goToReview = (targetIndex) => {
    const forwardDistance =
      (targetIndex - activeIndexRef.current + reviews.length) % reviews.length;
    const backwardDistance =
      (activeIndexRef.current - targetIndex + reviews.length) % reviews.length;
    const distance =
      forwardDistance <= backwardDistance
        ? forwardDistance
        : -backwardDistance;

    moveReviews(distance);
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;

    const touchEndX = event.changedTouches[0]?.clientX;
    if (typeof touchEndX !== "number") {
      touchStartXRef.current = null;
      return;
    }

    const distance = touchEndX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(distance) < 40) return;
    moveReviews(distance < 0 ? 1 : -1);
  };

  const handleCarouselKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveReviews(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveReviews(-1);
    }
  };

  const handleTrackTransitionEndWithState = (event) => {
    if (!isAnimating) return;
    handleTrackTransitionEnd(event);
  };

  return (
    <section
      ref={sectionRef}
      id="academy-testimonials"
      aria-labelledby="academy-testimonials-heading"
      className="w-full overflow-hidden bg-[#FFF6ED]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-5xl text-center">
          <div className="testimonial-eyebrow inline-flex items-center gap-2 rounded-full border border-[#F97316]/20 bg-white/70 px-3.5 py-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EA580C] text-white"><Quote size={12} /></span>
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#F97316] sm:text-xs">
              WORDS OF TRUST
            </span>
          </div>

          <h2
            id="academy-testimonials-heading"
            className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
          >
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="testimonial-heading-line block">
                <span className="text-[#111111]">What People </span>
                <span className="text-[#EA580C]">
                  Say About Us<span className="text-[#EA580C]">.</span>
                </span>
              </span>
            </span>
          </h2>

          <p className="testimonial-description mt-3 text-[15px] leading-[1.65] text-[#525252] sm:text-base">
            Discover the experiences of people who have worked with Code Crafter Web Solutions.
          </p>
        </div>

        <div
          ref={carouselRef}
          className="relative mt-9"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
        >
          <div
            role="region"
            aria-label="Code Crafter Web Solutions reviews"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={handleCarouselKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStartXRef.current = null;
            }}
            className="-my-4 overflow-hidden py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316] sm:-my-5 sm:py-5"
          >
            <div
              ref={trackRef}
              onTransitionEnd={handleTrackTransitionEndWithState}
              className={`flex items-stretch ${
                isTeleporting
                  ? "transition-none"
                  : "transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              }`}
              style={{
                width: `${(totalTrackItems / visibleCount) * 100}%`,
                transform: `translateX(-${(trackOffset / totalTrackItems) * 100}%)`,
              }}
            >
              {trackItems.map(({ review, reviewIndex, slot, isVisible }) => {
                const isActive = reviewIndex === activeIndex;

                return (
                  <div
                    key={`review-${reviewIndex}-slot-${slot}`}
                    className="testimonial-card-reveal flex shrink-0 px-3"
                    style={{ flexBasis: `${100 / totalTrackItems}%` }}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Review ${reviewIndex + 1} of ${reviews.length} by ${review.name}`}
                    aria-hidden={!isVisible}
                  >
                    <article
                      className={`relative flex flex-1 flex-col overflow-hidden rounded-[22px] border-2 transition-colors duration-300 hover:border-[#F97316] motion-reduce:transition-none ${isActive ? "border-[#F97316] bg-[#191919]" : "border-[#F0E7DF] bg-white"}`}
                    >
                      <div className="relative z-10 flex min-h-[310px] flex-1 flex-col p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <Quote
                            size={34}
                            strokeWidth={1.8}
                            aria-hidden="true"
                            className="shrink-0 text-[#F97316]"
                          />

                          <div
                            role="img"
                            aria-label="5 out of 5 stars"
                            className="flex shrink-0 items-center gap-0.5 pt-1"
                          >
                            {Array.from({ length: 5 }, (_, starIndex) => (
                              <Star
                                key={starIndex}
                                size={15}
                                strokeWidth={1.5}
                                fill="#F5A623"
                                className="text-[#F5A623]"
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                        </div>

                        <p
                          className={`mt-4 flex-1 text-[15px] leading-[1.75] sm:text-base ${isActive ? "text-white" : "text-[#333333]"}`}
                        >
                          “{review.feedback}”
                        </p>

                        <div
                          className={`mt-5 flex items-center gap-3 border-t pt-4 ${isActive ? "border-white/20" : "border-[#E7DED5]"}`}
                        >
                          <span
                            aria-hidden="true"
                            className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full text-sm font-semibold ${isActive ? "bg-white/10 text-white" : "bg-[#FFF0E4] text-[#EA580C]"}`}
                          >
                            {review.image ? <img src={review.image} alt="" className="h-full w-full object-cover" /> : review.initials}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={`block truncate text-[15px] font-bold leading-snug ${isActive ? "text-white" : "text-[#111111]"}`}
                            >
                              {review.name}
                            </span>
                            <span
                              className={`mt-0.5 block text-xs ${isActive ? "text-white/70" : "text-[#737373]"}`}
                            >
                              Google Review
                            </span>
                          </span>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="testimonial-controls mt-6 flex items-center justify-center gap-2.5 sm:mt-7 sm:gap-3">
            <button
              type="button"
              onClick={() => moveReviews(-1)}
              aria-label="Previous review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DED5] bg-white text-[#F97316] transition-colors duration-300 hover:border-[#F97316] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>

            <div
              className="flex items-center justify-center gap-1.5"
              role="group"
              aria-label="Choose a review"
            >
              {reviews.map((review, index) => (
                <button
                  key={review.name}
                  type="button"
                  onClick={() => goToReview(index)}
                  aria-label={`Go to review ${index + 1} by ${review.name}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                    index === activeIndex
                      ? "w-6 bg-[#F97316]"
                      : "w-2 bg-[#F3D6C1] hover:bg-[#EA580C]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => moveReviews(1)}
              aria-label="Next review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F97316] bg-[#F97316] text-white transition-colors duration-300 hover:border-[#EA580C] hover:bg-[#EA580C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsManuallyPaused((paused) => !paused)}
              aria-label={
                isManuallyPaused ? "Resume review autoplay" : "Pause review autoplay"
              }
              aria-pressed={isManuallyPaused}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DED5] bg-white text-[#F97316] transition-colors duration-300 hover:border-[#F97316] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
            >
              {isManuallyPaused ? (
                <Play size={15} aria-hidden="true" />
              ) : (
                <Pause size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyTestimonials;
