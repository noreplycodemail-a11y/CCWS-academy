
import { useRef, useEffect, useCallback } from "react";
import { Mouse } from "lucide-react";
import gsap from "gsap";

const ProjectPreview = ({
  project,
  isActive,
  reducedMotion,
}) => {
  const containerRef = useRef(null);
  const normalImageRef = useRef(null);
  const fullImageRef = useRef(null);
  const fullLayerRef = useRef(null);
  const indicatorRef = useRef(null);

  const timelineRef = useRef(null);
  const isHoveringRef = useRef(false);

  // Reset preview to its original state
  const resetPreview = useCallback(
    (immediate = false) => {
      timelineRef.current?.kill();

      const normalImage = normalImageRef.current;
      const fullImage = fullImageRef.current;
      const fullLayer = fullLayerRef.current;
      const indicator = indicatorRef.current;

      if (!normalImage || !fullImage || !fullLayer) {
        return;
      }

      gsap.killTweensOf([
        normalImage,
        fullImage,
        fullLayer,
      ]);

      if (indicator) {
        gsap.killTweensOf(indicator);
      }

      const duration =
        immediate || reducedMotion ? 0 : 0.3;

      const tl = gsap.timeline({
        defaults: {
          duration,
          ease: "power2.out",
        },
      });

      timelineRef.current = tl;

      // Hide the full website preview
      tl.to(fullLayer, {
        opacity: 0,
      });

      // Restore original WebP screenshot
      tl.to(
        normalImage,
        {
          opacity: 1,
        },
        0
      );

      // Reset full website to its starting position
      tl.set(fullImage, {
        y: 0,
      });

      // Restore hover indicator
      if (indicator) {
        tl.to(
          indicator,
          {
            opacity: 1,
          },
          0
        );
      }
    },
    [reducedMotion]
  );

  // Start full website scrolling animation
  const startPreview = useCallback(() => {
    if (
      !isActive ||
      !project.fullImage ||
      reducedMotion ||
      !isHoveringRef.current
    ) {
      return;
    }

    const container = containerRef.current;
    const normalImage = normalImageRef.current;
    const fullImage = fullImageRef.current;
    const fullLayer = fullLayerRef.current;
    const indicator = indicatorRef.current;

    if (
      !container ||
      !normalImage ||
      !fullImage ||
      !fullLayer
    ) {
      return;
    }

    // Wait until full screenshot is loaded
    if (
      !fullImage.complete ||
      !fullImage.naturalHeight
    ) {
      return;
    }

    // Stop any previous animation
    timelineRef.current?.kill();

    gsap.killTweensOf([
      normalImage,
      fullImage,
      fullLayer,
    ]);

    if (indicator) {
      gsap.killTweensOf(indicator);
    }

    // Calculate actual scroll distance
    const scrollDistance = Math.max(
      0,
      fullImage.offsetHeight -
        container.clientHeight
    );

    // Maintain a comfortable scrolling speed
    const scrollDuration = Math.max(
      3,
      scrollDistance / 180
    );

    gsap.set(fullImage, {
      y: 0,
    });

    const tl = gsap.timeline();

    timelineRef.current = tl;

    // Reveal full website screenshot
    tl.to(fullLayer, {
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
    });

    // Hide original screenshot
    tl.to(
      normalImage,
      {
        opacity: 0,
        duration: 0.35,
      },
      0
    );

    // Hide hover indicator
    if (indicator) {
      tl.to(
        indicator,
        {
          opacity: 0,
          duration: 0.2,
        },
        0
      );
    }

    // Scroll the complete website
    if (scrollDistance > 0) {
      tl.to(fullImage, {
        y: -scrollDistance,
        duration: scrollDuration,
        ease: "none",
      }, "+=0.3");
    }
  }, [
    isActive,
    project.fullImage,
    reducedMotion,
  ]);

  // Mouse enter
  const handleMouseEnter = () => {
    isHoveringRef.current = true;
    startPreview();
  };

  // Mouse leave
  const handleMouseLeave = () => {
    isHoveringRef.current = false;
    resetPreview();
  };

  // Start preview if the PNG loads while hovering
  const handleImageLoad = () => {
    if (isHoveringRef.current && isActive) {
      startPreview();
    }
  };

  // Reset when the active carousel card changes
  useEffect(() => {
    if (!isActive || reducedMotion) {
      resetPreview(true);
    } else if (isHoveringRef.current) {
      startPreview();
    }
  }, [
    isActive,
    reducedMotion,
    resetPreview,
    startPreview,
  ]);

  // Recalculate scroll distance after resizing
  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver(() => {
      if (isHoveringRef.current && isActive) {
        startPreview();
      }
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, [isActive, startPreview]);

  // Animation cleanup
  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative aspect-[2/1] w-full overflow-hidden rounded-b-lg bg-[#252525]"
    >
      {/* Original Website Screenshot */}
      <img
        ref={normalImageRef}
        src={project.image}
        alt={`${project.name} project preview`}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 block h-full w-full object-contain object-center"
      />

      {/* Full Website Screenshot Layer */}
      {project.fullImage && (
        <div
          ref={fullLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[#252525] opacity-0"
        >
          <img
            ref={fullImageRef}
            src={project.fullImage}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={handleImageLoad}
            className="absolute left-0 top-0 block h-auto w-full max-w-none will-change-transform"
          />
        </div>
      )}

      {/* Scroll to Explore Indicator */}
      {isActive &&
        project.fullImage &&
        !reducedMotion && (
          <span
            ref={indicatorRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 hidden items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur-md [@media(hover:hover)_and_(pointer:fine)]:flex"
          >
            <Mouse
              size={14}
              strokeWidth={1.7}
              className="text-[#F97316]"
            />

            Hover to Explore
          </span>
        )}

      {/* Dark Overlay for Side Cards */}
      {!isActive && (
        <div className="pointer-events-none absolute inset-0 z-20 bg-black/10" />
      )}
    </div>
  );
};

export default ProjectPreview;
