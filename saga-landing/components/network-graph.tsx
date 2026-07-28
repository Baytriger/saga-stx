"use client";

import { motion } from "framer-motion";

const NODES = [
  { label: "Docs", x: 300, y: 60 },
  { label: "GitHub", x: 464, y: 155 },
  { label: "Contracts", x: 464, y: 345 },
  { label: "Chain data", x: 300, y: 440 },
  { label: "SIPs", x: 135, y: 345 },
  { label: "Projects", x: 135, y: 155 },
];

const CENTER = { x: 300, y: 250 };

export function NetworkGraph() {
  return (
    <svg
      viewBox="0 0 600 500"
      className="h-full w-full"
      role="img"
      aria-label="Diagram of SAGA connecting project, documentation, GitHub, contract, SIP, and blockchain data into one layer"
    >
      {NODES.map((node, i) => (
        <line
          key={`line-${node.label}`}
          x1={CENTER.x}
          y1={CENTER.y}
          x2={node.x}
          y2={node.y}
          stroke="var(--saga-orange)"
          strokeOpacity={0.35}
          strokeWidth={1.5}
          strokeDasharray="5 7"
          className="animate-pulse-line"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}

      {/* center node */}
      <motion.g
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={42}
          fill="var(--saga-orange)"
        />
        <text
          x={CENTER.x}
          y={CENTER.y + 5}
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="15"
          fontWeight={600}
          fill="#080B0D"
        >
          SAGA
        </text>
      </motion.g>

      {NODES.map((node, i) => (
        <g key={node.label} className="animate-float-slow" style={{ animationDelay: `${i * 0.4}s` }}>
          <circle
            cx={node.x}
            cy={node.y}
            r={30}
            fill="var(--saga-surface)"
            stroke="var(--saga-hairline)"
            strokeWidth={1}
          />
          <circle cx={node.x} cy={node.y} r={30} fill="none" stroke="var(--saga-orange)" strokeOpacity={0.25} />
          <text
            x={node.x}
            y={node.y + 4}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="10.5"
            fill="var(--saga-ink)"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
