import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// 0 = traversable corridor, 1 = 3D architectural wall
const MAZE_GRID = [
  [0, 0, 1, 0, 0, 0, 0],
  [1, 0, 1, 0, 1, 1, 0],
  [0, 0, 0, 0, 1, 0, 0],
  [0, 1, 1, 1, 1, 0, 1],
  [0, 0, 0, 0, 0, 0, 1],
  [1, 1, 0, 1, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0],
];

const START_CELL = { r: 0, c: 0 };
const END_CELL = { r: 6, c: 6 };

function runBfs(grid, start, end) {
  const rows = grid.length;
  const cols = grid[0].length;
  const queue = [start];
  const visited = new Set([`${start.r},${start.c}`]);
  const parent = new Map();
  const exploredOrder = [];
  const dirs = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  let found = false;

  while (queue.length > 0) {
    const curr = queue.shift();
    exploredOrder.push(curr);

    if (curr.r === end.r && curr.c === end.c) {
      found = true;
      break;
    }

    for (const [dr, dc] of dirs) {
      const nr = curr.r + dr;
      const nc = curr.c + dc;
      const key = `${nr},${nc}`;
      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        grid[nr][nc] === 0 &&
        !visited.has(key)
      ) {
        visited.add(key);
        parent.set(key, curr);
        queue.push({ r: nr, c: nc });
      }
    }
  }

  const shortestPath = [];
  if (found) {
    let curr = end;
    while (curr) {
      shortestPath.unshift(curr);
      curr = parent.get(`${curr.r},${curr.c}`);
    }
  }

  return { exploredOrder, shortestPath, found };
}

// Isometric projection helper
function iso(r, c, z = 0) {
  const originX = 280;
  const originY = 78;
  const tileW = 28;
  const tileH = 15;
  return {
    x: originX + (c - r) * tileW,
    y: originY + (c + r) * tileH - z,
  };
}

const LEFT_HIGHLIGHTS = [
  {
    id: "hl-01",
    label: "HIGHLIGHT / 01",
    title: "Structured Thinking",
    description:
      "Break down complex problems into manageable steps and develop logical reasoning.",
  },
  {
    id: "hl-02",
    label: "HIGHLIGHT / 02",
    title: "Core Data Structures",
    description:
      "Build a strong foundation in organizing and managing information efficiently.",
  },
];

const RIGHT_HIGHLIGHTS = [
  {
    id: "hl-03",
    label: "HIGHLIGHT / 03",
    title: "Algorithmic Efficiency",
    description:
      "Explore efficient approaches to solving programming problems.",
  },
  {
    id: "hl-04",
    label: "HIGHLIGHT / 04",
    title: "Practical Problem Solving",
    description:
      "Apply data structures and algorithmic concepts through practical coding exercises.",
  },
];

export default function DSAHighlights() {
  const sectionRef = useRef(null);
  const timersRef = useRef([]);

  const [status, setStatus] = useState("READY TO EXPLORE");
  const [exploredSet, setExploredSet] = useState(() => new Set());
  const [solutionPath, setSolutionPath] = useState([]);
  const [isSolved, setIsSolved] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [hoveredHl, setHoveredHl] = useState(null);

  const bfsResult = useMemo(
    () => runBfs(MAZE_GRID, START_CELL, END_CELL),
    []
  );

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const resetMaze = useCallback(() => {
    clearTimers();
    setIsRunning(false);
    setIsSolved(false);
    setExploredSet(new Set());
    setSolutionPath([]);
    setStatus("READY TO EXPLORE");
  }, [clearTimers]);

  const startBfsAnimation = useCallback(() => {
    clearTimers();
    setIsRunning(true);
    setIsSolved(false);
    setExploredSet(new Set());
    setSolutionPath([]);
    setStatus("EXPLORING POSSIBLE PATHS...");

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setExploredSet(
        new Set(bfsResult.exploredOrder.map((c) => `${c.r},${c.c}`))
      );
      setSolutionPath(bfsResult.shortestPath);
      setStatus(
        bfsResult.found ? "SOLUTION PATH FOUND" : "NO VALID PATH FOUND"
      );
      setIsSolved(true);
      setIsRunning(false);
      return;
    }

    const stepMs = 55;
    bfsResult.exploredOrder.forEach((cell, idx) => {
      const t = setTimeout(() => {
        setExploredSet((prev) => {
          const next = new Set(prev);
          next.add(`${cell.r},${cell.c}`);
          return next;
        });
      }, idx * stepMs);
      timersRef.current.push(t);
    });

    const exploreDuration = bfsResult.exploredOrder.length * stepMs + 120;

    const solveTimer = setTimeout(() => {
      if (bfsResult.found) {
        setSolutionPath(bfsResult.shortestPath);
        setStatus("SOLUTION PATH FOUND");
      } else {
        setStatus("NO VALID PATH FOUND");
      }
      setIsSolved(true);
      setIsRunning(false);
    }, exploreDuration);

    timersRef.current.push(solveTimer);
  }, [bfsResult, clearTimers]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const t = setTimeout(() => startBfsAnimation(), 0);
      return () => clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      const foundation = root.querySelector(".maze-foundation");
      const walls = root.querySelectorAll(".maze-wall");
      const markers = root.querySelectorAll(".maze-marker");
      const highlights = root.querySelectorAll(".maze-highlight");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      });

      if (foundation) {
        tl.from(foundation, { y: 24, opacity: 0, duration: 0.7 }, 0);
      }
      if (walls.length) {
        tl.from(
          walls,
          { y: 14, opacity: 0, stagger: 0.04, duration: 0.65 },
          0.55
        );
      }
      if (markers.length) {
        tl.from(markers, { scale: 0, opacity: 0, duration: 0.45 }, 1.4);
      }
      tl.call(() => startBfsAnimation(), null, 1.75);
      if (highlights.length) {
        tl.from(
          highlights,
          { y: 14, opacity: 0, stagger: 0.14, duration: 0.5, clearProps: "transform,opacity" },
          2.2
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [startBfsAnimation]);

  const solutionPoints = useMemo(() => {
    if (!solutionPath.length) return "";
    return solutionPath
      .map((cell) => {
        const p = iso(cell.r + 0.5, cell.c + 0.5, 2);
        return `${p.x},${p.y}`;
      })
      .join(" ");
  }, [solutionPath]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#141414] py-9 text-white lg:py-11"
    >
      {/* Fine Dark Technical Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, #292929 1px, transparent 1px), linear-gradient(to bottom, #292929 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto w-[92%] max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">DESIGNED FOR LOGICAL THINKING</span>
          <span className="text-[#AAAAAA]">02 / COURSE HIGHLIGHTS</span>
        </div>
        <div className="mt-3 h-px w-full bg-[#39352F]" />

        <div className="mx-auto mt-5 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Beyond Complexity.{" "}
            <span className="text-[#F47B20]">Towards Clarity.</span>
          </h2>
          <p className="mt-2 text-sm text-[#AAAAAA] sm:text-base">
            Develop the ability to break down complex problems and discover
            efficient solutions.
          </p>
        </div>

        {/* 3-Column Composition */}
        <div className="mt-6 grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.25fr_0.5fr_0.25fr] lg:gap-6">
          {/* Left Highlights */}
          <div className="order-2 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
            {LEFT_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredHl(item.id)}
                onMouseLeave={() => setHoveredHl(null)}
                className={`maze-highlight border-b pb-4 transition-colors duration-300 ${
                  hoveredHl === item.id
                    ? "border-[#F47B20]"
                    : "border-[#39352F]"
                }`}
              >
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#F47B20] uppercase">
                  {item.label}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#AAAAAA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Center Architectural 3D Maze */}
          <div className="order-1 flex flex-col items-center lg:order-2">
            <div className="flex w-full max-w-[540px] items-center justify-between text-[9px] font-bold tracking-[0.18em] text-[#AAAAAA] uppercase">
              <span>PATHFINDING EXPERIMENT / 001</span>
              <span>THE ALGORITHM MAZE</span>
            </div>

            <svg
              viewBox="0 0 560 320"
              className="mt-1 h-auto w-full max-w-[540px]"
              role="img"
              aria-label="3D Architectural Maze demonstrating Breadth-First Search"
            >
              {/* Concentric blueprint circles */}
              <circle
                cx="280"
                cy="165"
                r="138"
                fill="none"
                stroke="#292929"
                strokeWidth="1"
                strokeDasharray="4 6"
              />

              {/* Architectural Foundation */}
              {(() => {
                const p0 = iso(0, 0, -10);
                const p1 = iso(0, 7, -10);
                const p2 = iso(7, 7, -10);
                const p3 = iso(7, 0, -10);
                return (
                  <g className="maze-foundation">
                    <polygon
                      points={`${p0.x},${p0.y} ${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
                      fill="#201E1B"
                      stroke="#39352F"
                      strokeWidth="1"
                    />
                  </g>
                );
              })()}

              {/* Floor Tiles & 3D Walls */}
              {MAZE_GRID.map((row, r) =>
                row.map((cell, c) => {
                  const key = `${r},${c}`;
                  const isExplored = exploredSet.has(key);
                  const f0 = iso(r, c, 0);
                  const f1 = iso(r, c + 1, 0);
                  const f2 = iso(r + 1, c + 1, 0);
                  const f3 = iso(r + 1, c, 0);

                  if (cell === 0) {
                    return (
                      <polygon
                        key={key}
                        points={`${f0.x},${f0.y} ${f1.x},${f1.y} ${f2.x},${f2.y} ${f3.x},${f3.y}`}
                        fill={isExplored ? "#3A3125" : "#1B1A18"}
                        stroke="#292929"
                        strokeWidth="0.8"
                        className="transition-colors duration-200"
                      />
                    );
                  }

                  // 3D Wall Block
                  const h = 16;
                  const t0 = iso(r, c, h);
                  const t1 = iso(r, c + 1, h);
                  const t2 = iso(r + 1, c + 1, h);
                  const t3 = iso(r + 1, c, h);

                  return (
                    <g key={key} className="maze-wall">
                      {/* Left face */}
                      <polygon
                        points={`${t3.x},${t3.y} ${t2.x},${t2.y} ${f2.x},${f2.y} ${f3.x},${f3.y}`}
                        fill="#A58C6C"
                      />
                      {/* Right face */}
                      <polygon
                        points={`${t1.x},${t1.y} ${t2.x},${t2.y} ${f2.x},${f2.y} ${f1.x},${f1.y}`}
                        fill="#8E7758"
                      />
                      {/* Top face */}
                      <polygon
                        points={`${t0.x},${t0.y} ${t1.x},${t1.y} ${t2.x},${t2.y} ${t3.x},${t3.y}`}
                        fill="#D6C3A6"
                        stroke="#F2E4CA"
                        strokeWidth="0.6"
                      />
                    </g>
                  );
                })
              )}

              {/* Reconstructed Orange Solution Path */}
              {solutionPoints && (
                <polyline
                  points={solutionPoints}
                  fill="none"
                  stroke="#F47B20"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Start & Destination Markers */}
              {(() => {
                const sPt = iso(START_CELL.r + 0.5, START_CELL.c + 0.5, 4);
                const ePt = iso(END_CELL.r + 0.5, END_CELL.c + 0.5, 4);
                return (
                  <>
                    <circle
                      cx={sPt.x}
                      cy={sPt.y}
                      r="5"
                      fill="#F2E4CA"
                      className="maze-marker"
                    />
                    <circle
                      cx={ePt.x}
                      cy={ePt.y}
                      r="5.5"
                      fill="#F47B20"
                      className="maze-marker"
                    />
                  </>
                );
              })()}
            </svg>

            {/* Algorithm Status Display & Interactive Control */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-[#39352F] bg-[#201E1B] px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#F2E4CA] uppercase">
                  {status}
                </span>
              </div>

              <button
                type="button"
                disabled={isRunning}
                onClick={isSolved ? resetMaze : startBfsAnimation}
                className="rounded-full border border-[#D6C3A6]/50 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#F47B20] hover:text-[#F47B20] disabled:opacity-50"
              >
                {isSolved ? "Reset Maze" : "Find Solution"}
              </button>
            </div>
          </div>

          {/* Right Highlights */}
          <div className="order-3 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {RIGHT_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredHl(item.id)}
                onMouseLeave={() => setHoveredHl(null)}
                className={`maze-highlight border-b pb-4 transition-colors duration-300 ${
                  hoveredHl === item.id
                    ? "border-[#F47B20]"
                    : "border-[#39352F]"
                }`}
              >
                <span className="text-[10px] font-bold tracking-[0.18em] text-[#F47B20] uppercase">
                  {item.label}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#AAAAAA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section Labels */}
        <div className="mt-7">
          <div className="h-px w-full bg-[#39352F]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#AAAAAA]">FIG. 01 / THE ALGORITHM MAZE</p>
            <p className="text-[#F47B20]">THINK &middot; EXPLORE &middot; SOLVE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
