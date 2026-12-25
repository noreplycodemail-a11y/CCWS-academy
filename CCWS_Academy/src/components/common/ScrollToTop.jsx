import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

const RADIUS = 23;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    setIsVisible(scrollTop > 300);

    if (docHeight <= 0) {
      setProgress(0);
    } else {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(pct);
    }
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(updateScrollState);

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateScrollState)
        : null;

    if (resizeObserver && document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      resizeObserver?.disconnect();
    };
  }, [updateScrollState, pathname]);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const dashOffset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Scroll to top"
      className={`group fixed bottom-4 right-4 md:bottom-[30px] md:right-[30px] z-40 flex h-[44px] w-[44px] md:h-[54px] md:w-[54px] items-center justify-center rounded-full bg-[#141414] text-white shadow-lg transition-all duration-300 hover:bg-[#F97316] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 motion-reduce:transition-none cursor-pointer ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {/* Circular Progress Ring */}
      <svg
        viewBox="0 0 54 54"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="27"
          cy="27"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-white/15"
        />
        <circle
          cx="27"
          cy="27"
          r={RADIUS}
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="stroke-[#F97316] transition-colors duration-300 group-hover:stroke-white motion-reduce:transition-none"
        />
      </svg>

      {/* Upward Arrow */}
      <ArrowUp
        size={18}
        className="relative z-10 text-white transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      />
    </button>
  );
};

export default ScrollToTop;
