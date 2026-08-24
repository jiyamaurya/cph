"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "a", x: 210, y: 60, r: 7, c: "#3DD6D0" },
  { id: "b", x: 340, y: 110, r: 5, c: "#8B7FF2" },
  { id: "c", x: 120, y: 150, r: 5, c: "#8B7FF2" },
  { id: "d", x: 260, y: 200, r: 8, c: "#EF6262" },
  { id: "e", x: 90, y: 260, r: 5, c: "#F2B84B" },
  { id: "f", x: 330, y: 270, r: 5, c: "#59C58A" },
  { id: "g", x: 190, y: 330, r: 4, c: "#5D6A8A" },
  { id: "h", x: 380, y: 190, r: 4, c: "#5D6A8A" },
];

const links: [string, string][] = [
  ["a", "b"],
  ["a", "c"],
  ["b", "d"],
  ["c", "d"],
  ["d", "e"],
  ["d", "f"],
  ["e", "g"],
  ["f", "h"],
  ["b", "h"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

export function HeroGraph() {
  return (
    <svg
      viewBox="0 0 440 400"
      className="h-full w-full"
      style={{ filter: "drop-shadow(0 0 30px rgba(61,214,208,0.08))" }}
    >
      {links.map(([s, t], i) => {
        const a = byId[s];
        const b = byId[t];
        return (
          <motion.line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#26314c"
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: "easeOut" }}
          />
        );
      })}
      {nodes.map((n, i) => (
        <g key={n.id}>
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={n.r + 8}
            fill={n.c}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.12, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.35, ease: "easeInOut" }}
          />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.c}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            style={{ filter: `drop-shadow(0 0 5px ${n.c}88)` }}
          />
        </g>
      ))}
    </svg>
  );
}
