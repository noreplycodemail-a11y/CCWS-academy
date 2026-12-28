import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { useEnquiryModal } from "../../../context/EnquiryModalContext";

const BST_NODES = {
  50: { value: 50, x: 260, y: 68, left: 30, right: 70, isRoot: true },
  30: { value: 30, x: 150, y: 154, left: 20, right: 40 },
  70: { value: 70, x: 370, y: 154, left: 60, right: 80 },
  20: { value: 20, x: 90, y: 242, left: null, right: null },
  40: { value: 40, x: 210, y: 242, left: null, right: null },
  60: { value: 60, x: 310, y: 242, left: null, right: null },
  80: { value: 80, x: 430, y: 242, left: null, right: null },
};

const BST_EDGES = [
  { id: "50-30", from: 50, to: 30 },
  { id: "50-70", from: 50, to: 70 },
  { id: "30-20", from: 30, to: 20 },
  { id: "30-40", from: 30, to: 40 },
  { id: "70-60", from: 70, to: 60 },
  { id: "70-80", from: 70, to: 80 },
];

const SEARCH_VALUES = [20, 30, 40, 50, 60, 70, 80];

function computeBstTraversal(target) {
  const visited = [];
  const edges = [];
  let current = 50;

  while (current !== null) {
    visited.push(current);
    if (target === current) break;
    const node = BST_NODES[current];
    const next = target < current ? node.left : node.right;
    if (next !== null) {
      edges.push(`${current}-${next}`);
    }
    current = next;
  }

  return { visited, edges };
}

function IsometricCube({ node, isActive }) {
  const s = node.isRoot ? 24 : 20;
  const h = node.isRoot ? 22 : 18;
  const { x, y } = node;

  const topColor = isActive ? "#FF9442" : "#FCF0DB";
  const leftColor = isActive ? "#F47B20" : "#E2CFB1";
  const rightColor = isActive ? "#C4530A" : "#8E7758";

  return (
    <g className={`dsa-node dsa-node-${node.value}`}>
      {/* Soft shadow */}
      <ellipse
        cx={x}
        cy={y + h + 6}
        rx={s * 0.9}
        ry={5}
        fill="#171717"
        opacity="0.14"
      />
      {/* Top surface */}
      <polygon
        points={`${x},${y - s * 0.55} ${x + s},${y} ${x},${y + s * 0.55} ${x - s},${y}`}
        fill={topColor}
        className="transition-colors duration-300"
      />
      {/* Left surface */}
      <polygon
        points={`${x - s},${y} ${x},${y + s * 0.55} ${x},${y + s * 0.55 + h} ${x - s},${y + h}`}
        fill={leftColor}
        className="transition-colors duration-300"
      />
      {/* Right surface */}
      <polygon
        points={`${x + s},${y} ${x},${y + s * 0.55} ${x},${y + s * 0.55 + h} ${x + s},${y + h}`}
        fill={rightColor}
        className="transition-colors duration-300"
      />
      {/* Node Value */}
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fill={isActive ? "#FFFFFF" : "#171717"}
        fontSize={node.isRoot ? "12" : "11"}
        fontWeight="800"
      >
        {node.value}
      </text>
    </g>
  );
}

export default function DSAHero() {
  const heroRef = useRef(null);
  const timersRef = useRef([]);
  const { openEnquiry } = useEnquiryModal();

  const [selectedTarget, setSelectedTarget] = useState(20);
  const [activeNodes, setActiveNodes] = useState([50, 30, 20]);
  const [activeEdges, setActiveEdges] = useState(["50-30", "30-20"]);
  const [traversalPath, setTraversalPath] = useState([50, 30, 20]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  const runSearch = (target) => {
    clearTimers();
    setSelectedTarget(target);
    const { visited, edges } = computeBstTraversal(target);
    setTraversalPath(visited);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setActiveNodes(visited);
      setActiveEdges(edges);
      return;
    }

    setActiveNodes([]);
    setActiveEdges([]);

    visited.forEach((nodeVal, idx) => {
      const t1 = setTimeout(() => {
        setActiveNodes((prev) => [...prev, nodeVal]);
      }, idx * 380);
      timersRef.current.push(t1);

      if (edges[idx]) {
        const t2 = setTimeout(() => {
          setActiveEdges((prev) => [...prev, edges[idx]]);
        }, idx * 380 + 180);
        timersRef.current.push(t2);
      }
    });
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useLayoutEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const contentEls = root.querySelectorAll(".dsa-content");
      const pedestal = root.querySelector(".dsa-pedestal");
      const rootNode = root.querySelector(".dsa-node-50");
      const level1Branches = root.querySelectorAll(".dsa-edge-50-30, .dsa-edge-50-70");
      const level1Nodes = root.querySelectorAll(".dsa-node-30, .dsa-node-70");
      const level2Branches = root.querySelectorAll(
        ".dsa-edge-30-20, .dsa-edge-30-40, .dsa-edge-70-60, .dsa-edge-70-80"
      );
      const level2Nodes = root.querySelectorAll(
        ".dsa-node-20, .dsa-node-40, .dsa-node-60, .dsa-node-80"
      );

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      if (contentEls.length) {
        tl.fromTo(
          contentEls,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, clearProps: "transform,opacity" },
          0
        );
      }
      if (pedestal) {
        tl.from(pedestal, { y: 24, opacity: 0, duration: 0.6 }, 0.25);
      }
      if (rootNode) {
        tl.from(rootNode, { y: -20, opacity: 0, duration: 0.6 }, 0.75);
      }
      if (level1Branches.length) {
        tl.from(level1Branches, { opacity: 0, duration: 0.5, stagger: 0.15 }, 1.3);
      }
      if (level1Nodes.length) {
        tl.from(level1Nodes, { y: -14, opacity: 0, duration: 0.5, stagger: 0.15 }, 1.65);
      }
      if (level2Branches.length) {
        tl.from(level2Branches, { opacity: 0, duration: 0.5, stagger: 0.1 }, 2.15);
      }
      if (level2Nodes.length) {
        tl.from(level2Nodes, { y: -14, opacity: 0, duration: 0.5, stagger: 0.1 }, 2.45);
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleExploreCurriculum = () => {
    const target = document.getElementById("dsa-curriculum");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F3F0E8] pt-10 pb-8 text-[#171717] lg:pt-12 lg:pb-9"
    >
      <div className="mx-auto w-[92%] max-w-[1440px]">
        {/* Top Section Labels */}
        <div className="dsa-content flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-xs">
          <span className="text-[#F47B20]">ENGINEER YOUR THINKING</span>
          <span className="text-[#666666]">01 / DATA STRUCTURES &amp; ALGORITHMS</span>
        </div>
        <div className="dsa-content mt-3 h-px w-full bg-[#D6CBB9]" />

        {/* Two-Column Hero */}
        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.48fr_0.52fr] lg:gap-10">
          {/* Left Content */}
          <div>
            <p className="dsa-content text-[11px] font-bold tracking-[0.2em] text-[#F47B20] uppercase">
              OFFLINE PROGRAM / DSA
            </p>

            <h1 className="dsa-content mt-2.5 text-4xl font-extrabold leading-[1.06] tracking-tight text-[#171717] sm:text-5xl lg:text-[52px]">
              <span className="block">Think Logically.</span>
              <span className="block">Solve Efficiently.</span>
              <span className="block text-[#F47B20]">Build Smarter.</span>
            </h1>

            <p className="dsa-content mt-4 max-w-lg text-sm leading-relaxed text-[#666666] sm:text-base">
              Master data structures, develop algorithmic thinking and transform
              complex programming challenges into efficient solutions.
            </p>

            <div className="dsa-content mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExploreCurriculum}
                className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#F47B20]"
              >
                <span>Explore Curriculum</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => openEnquiry("Data Structures & Algorithms")}
                className="inline-flex items-center gap-2 rounded-full border border-[#D6CBB9] bg-transparent px-6 py-3 text-sm font-semibold text-[#171717] transition-colors duration-300 hover:border-[#171717] hover:bg-white/60"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="dsa-content mt-6 h-px w-full max-w-md bg-[#D6CBB9]" />

            <div className="dsa-content mt-4 grid max-w-md grid-cols-3 gap-4">
              <div>
                <p className="text-sm font-extrabold text-[#171717]">45 Days</p>
                <p className="text-[11px] text-[#666666]">Course Duration</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#171717]">Practical</p>
                <p className="text-[11px] text-[#666666]">Problem Solving</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#171717]">Core DSA</p>
                <p className="text-[11px] text-[#666666]">Learning Focus</p>
              </div>
            </div>
          </div>

          {/* Right Side — Architectural Binary Search Tree */}
          <div className="relative flex flex-col items-center">
            <div className="relative w-full max-w-[540px]">
              {/* Subtle Blueprint Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(216,204,184,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,204,184,0.45) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />

              <svg
                viewBox="0 0 520 385"
                className="relative z-10 h-auto w-full"
                role="img"
                aria-label="3D Architectural Binary Search Tree"
              >
                {/* Concentric construction circles */}
                <circle
                  cx="260"
                  cy="165"
                  r="145"
                  fill="none"
                  stroke="#D8CCB8"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="260"
                  cy="165"
                  r="95"
                  fill="none"
                  stroke="#D8CCB8"
                  strokeWidth="1"
                />

                {/* Technical Labels */}
                <text x="16" y="24" fill="#666666" fontSize="8.5" fontWeight="700" letterSpacing="1.6">
                  BINARY SEARCH TREE / 001
                </text>
                <text x="315" y="46" fill="#F47B20" fontSize="8.5" fontWeight="700" letterSpacing="1.5">
                  ROOT NODE
                </text>

                {/* Architectural Branches */}
                {BST_EDGES.map((edge) => {
                  const from = BST_NODES[edge.from];
                  const to = BST_NODES[edge.to];
                  const isActive = activeEdges.includes(edge.id);
                  return (
                    <g key={edge.id} className={`dsa-edge-${edge.id}`}>
                      {/* Depth shadow */}
                      <line
                        x1={from.x}
                        y1={from.y + 12}
                        x2={to.x}
                        y2={to.y + 4}
                        stroke="#8E7758"
                        strokeWidth="6"
                        strokeLinecap="round"
                        opacity="0.45"
                      />
                      {/* Main branch */}
                      <line
                        x1={from.x}
                        y1={from.y + 10}
                        x2={to.x}
                        y2={to.y + 2}
                        stroke={isActive ? "#F47B20" : "#E2CFB1"}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        className="transition-colors duration-300"
                      />
                    </g>
                  );
                })}

                {/* 7 Architectural Cube Nodes */}
                {Object.values(BST_NODES).map((node) => (
                  <IsometricCube
                    key={node.value}
                    node={node}
                    isActive={activeNodes.includes(node.value)}
                  />
                ))}

                {/* Diamond-Shaped Architectural Pedestal */}
                <g className="dsa-pedestal">
                  <ellipse cx="260" cy="364" rx="140" ry="12" fill="#171717" opacity="0.14" />
                  <polygon points="260,295 405,326 260,356 115,326" fill="#FCF0DB" />
                  <polygon points="115,326 260,356 260,374 115,344" fill="#E2CFB1" />
                  <polygon points="405,326 260,356 260,374 405,344" fill="#B29A76" />
                  {/* Recessed Black Status Display */}
                  <rect x="190" y="348" width="140" height="20" rx="4" fill="#171717" />
                  <circle cx="201" cy="358" r="3" fill="#F47B20" />
                  <text
                    x="265"
                    y="361.5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    SEARCH({selectedTarget}) → FOUND
                  </text>
                </g>
              </svg>
            </div>

            {/* Minimal Search-Node Selector & Traversal Sequence */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
              <span className="mr-1 text-[10px] font-bold tracking-[0.15em] text-[#666666] uppercase">
                SEARCH:
              </span>
              {SEARCH_VALUES.map((val) => {
                const isSelected = selectedTarget === val;
                return (
                  <button
                    key={val}
                    type="button"
                    onClick={() => runSearch(val)}
                    className={`rounded-full border px-2.5 py-1 text-xs font-bold transition-colors ${
                      isSelected
                        ? "border-[#F47B20] bg-[#F47B20] text-white"
                        : "border-[#D6CBB9] bg-white/70 text-[#171717] hover:border-[#F47B20]"
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>

            <p className="mt-2 font-mono text-xs font-semibold text-[#666666]">
              PATH:{" "}
              <span className="text-[#171717]">
                {traversalPath.join(" → ")}
              </span>
            </p>
          </div>
        </div>

        {/* Bottom Technical Labels */}
        <div className="mt-6">
          <div className="h-px w-full bg-[#D6CBB9]" />
          <div className="mt-3 flex flex-col items-start justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase sm:flex-row sm:items-center">
            <p className="text-[#666666]">STRUCTURE &middot; ANALYZE &middot; OPTIMIZE</p>
            <p className="text-[#F47B20]">THE SCIENCE OF PROBLEM SOLVING</p>
          </div>
        </div>
      </div>
    </section>
  );
}
