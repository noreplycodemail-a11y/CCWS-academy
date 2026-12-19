import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import gsap from "gsap";

import AcademyHero from "./AcademyHero";
import TrainingHero from "./TrainingHero";
import Hero from "./Hero";

const SLIDE_INTERVAL = 6000;

const slides = [
  {
    id: 1,
    name: "Learn to Code",
    component: AcademyHero,
  },
  {
    id: 2,
    name: "Industry-Led Training",
    component: TrainingHero,
  },
  {
    id: 3,
    name: "Build Your Future",
    component: Hero,
  },
];

export default function HeroSlider() {
  const slideRef = useRef(null);
  const touchStartRef = useRef(null);
  const directionRef = useRef(1);
  const lastPointerDownAtRef = useRef(0);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoplayStopped, setIsAutoplayStopped] =
    useState(false);

  const [isKeyboardFocused, setIsKeyboardFocused] =
    useState(false);

  const [isTabHidden, setIsTabHidden] = useState(
    () => document.hidden
  );

  const [reducedMotion, setReducedMotion] = useState(
    () =>
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
  );

  const ActiveComponent = slides[activeSlide].component;

  // Next Slide

  const nextSlide = useCallback(() => {
    directionRef.current = 1;

    setActiveSlide(
      (previous) => (previous + 1) % slides.length
    );
  }, []);

  // Previous Slide

  const prevSlide = useCallback(() => {
    directionRef.current = -1;

    setActiveSlide(
      (previous) =>
        (previous - 1 + slides.length) % slides.length
    );
  }, []);

  // Automatic Slide Change

  useEffect(() => {
    if (
      isAutoplayStopped ||
      isKeyboardFocused ||
      isTabHidden ||
      reducedMotion
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      directionRef.current = 1;

      setActiveSlide(
        (previous) => (previous + 1) % slides.length
      );
    }, SLIDE_INTERVAL);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [
    activeSlide,
    isAutoplayStopped,
    isKeyboardFocused,
    isTabHidden,
    reducedMotion,
  ]);

  // Pause When Browser Tab Is Inactive

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  // Reduced Motion Preference

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleChange = (event) => {
      setReducedMotion(event.matches);
    };

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  // Smooth Slide Entrance

  useLayoutEffect(() => {
    if (!slideRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        slideRef.current,
        {
          xPercent: directionRef.current * 5,
          opacity: 0.4,
        },
        {
          xPercent: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, slideRef);

    return () => ctx.revert();
  }, [activeSlide, reducedMotion]);

  // Mobile Swipe

  const handleTouchStart = (event) => {
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStartRef.current) return;

    const distanceX =
      touchStartRef.current.x -
      event.changedTouches[0].clientX;

    const distanceY =
      touchStartRef.current.y -
      event.changedTouches[0].clientY;

    if (
      Math.abs(distanceX) > 50 &&
      Math.abs(distanceX) > Math.abs(distanceY)
    ) {
      if (distanceX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }

    touchStartRef.current = null;
  };

  // Keyboard Navigation

  const handleKeyDown = (event) => {
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey
    ) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    } else if (event.key === "Escape") {
      setIsAutoplayStopped(true);
    }
  };

  return (
    <section
      aria-label="CCWS Academy hero slider"
      aria-roledescription="carousel"
      className="
        relative isolate w-full
        overflow-hidden bg-[#F5F1EC]
      "
      onPointerDownCapture={() => {
        lastPointerDownAtRef.current = performance.now();
      }}
      onFocusCapture={() => {
        if (
          performance.now() -
            lastPointerDownAtRef.current <
          300
        ) {
          setIsKeyboardFocused(false);
          return;
        }

        setIsKeyboardFocused(true);
      }}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setIsKeyboardFocused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStartRef.current = null;
      }}
    >
      {/* Keyboard-Only Autoplay Toggle */}

      {!reducedMotion && (
        <button
          type="button"
          onClick={() =>
            setIsAutoplayStopped((previous) => !previous)
          }
          className="
            sr-only focus:not-sr-only
            focus:absolute focus:left-4 focus:top-4
            focus:z-40 focus:rounded-full
            focus:border focus:border-orange-200
            focus:bg-white focus:px-4 focus:py-2
            focus:text-xs focus:font-semibold
            focus:text-[#111111] focus:shadow-md
            focus:outline-2 focus:outline-offset-2
            focus:outline-[#F97316]
          "
        >
          {isAutoplayStopped
            ? "Resume automatic slide rotation"
            : "Stop automatic slide rotation"}
        </button>
      )}

      {/* Active Hero Slide */}

      <div
        key={activeSlide}
        ref={slideRef}
        role="group"
        aria-roledescription="slide"
        aria-label={`${activeSlide + 1} of ${slides.length}`}
        className="
          relative w-full touch-pan-y
          min-h-[calc(100svh-68px)]
          lg:min-h-[max(560px,calc(100svh-84px))]
        "
      >
        <ActiveComponent />
      </div>

      {/* Previous Button */}

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="
          absolute left-3 top-1/2 z-30
          hidden h-11 w-11 -translate-y-1/2
          items-center justify-center rounded-full
          border border-orange-200/60 bg-white/90
          text-[#111111] shadow-md backdrop-blur-md
          transition-all duration-300
          hover:border-orange-500 hover:bg-orange-500
          hover:text-white lg:flex
        "
      >
        <ChevronLeft size={22} />
      </button>

      {/* Next Button */}

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="
          absolute right-3 top-1/2 z-30
          hidden h-11 w-11 -translate-y-1/2
          items-center justify-center rounded-full
          border border-orange-200/60 bg-white/90
          text-[#111111] shadow-md backdrop-blur-md
          transition-all duration-300
          hover:border-orange-500 hover:bg-orange-500
          hover:text-white lg:flex
        "
      >
        <ChevronRight size={22} />
      </button>
    </section>
  );
}