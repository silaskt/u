"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

type Node = {
  id: string;
  x: number;
  y: number;
  label?: string;
  radius: number;
};

type Connection = {
  from: string;
  to: string;
};

const nodes: Node[] = [
  {
    id: "platform",
    x: 50,
    y: 48,
    label: "PLATFORM",
    radius: 5,
  },
  {
    id: "api",
    x: 27,
    y: 24,
    label: "API",
    radius: 3,
  },
  {
    id: "data",
    x: 73,
    y: 25,
    label: "DATA",
    radius: 3,
  },
  {
    id: "users",
    x: 19,
    y: 70,
    label: "USERS",
    radius: 3,
  },
  {
    id: "cloud",
    x: 81,
    y: 69,
    label: "CLOUD",
    radius: 3,
  },
  {
    id: "auth",
    x: 48,
    y: 17,
    label: "AUTH",
    radius: 2,
  },
  {
    id: "analytics",
    x: 49,
    y: 82,
    label: "ANALYTICS",
    radius: 2,
  },
];

const connections: Connection[] = [
  { from: "platform", to: "api" },
  { from: "platform", to: "data" },
  { from: "platform", to: "users" },
  { from: "platform", to: "cloud" },
  { from: "platform", to: "auth" },
  { from: "platform", to: "analytics" },
  { from: "api", to: "auth" },
  { from: "data", to: "cloud" },
];

export function HeroNetwork() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = () => {
      setReducedMotion(media.matches);
    };

    handleChange();

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <div className="relative aspect-square w-full max-w-[680px] select-none">
      {/* Outer ambient glow */}
      <div
        className="
          absolute left-1/2 top-1/2 h-[65%] w-[65%]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-cyan-400/[0.045]
          blur-[100px]
        "
      />

      {/* Grid */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]
          bg-[size:52px_52px]
          [mask-image:radial-gradient(circle_at_center,black_20%,transparent_78%)]
        "
      />

      {/* Frame */}
      <div className="absolute inset-[8%] border border-white/[0.08]" />

      {/* Corner details */}
      <div className="absolute left-[8%] top-[8%] h-3 w-3 border-l border-t border-white/20" />
      <div className="absolute right-[8%] top-[8%] h-3 w-3 border-r border-t border-white/20" />
      <div className="absolute bottom-[8%] left-[8%] h-3 w-3 border-b border-l border-white/20" />
      <div className="absolute bottom-[8%] right-[8%] h-3 w-3 border-b border-r border-white/20" />

      {/* SVG network */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-[10%] h-[80%] w-[80%] overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="ashila-network-line"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="white" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0.05" />
          </linearGradient>

          <radialGradient id="ashila-node">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#67e8f9" stopOpacity="0" />
          </radialGradient>
        </defs>

        {connections.map((connection, index) => {
          const from = nodes.find((node) => node.id === connection.from);
          const to = nodes.find((node) => node.id === connection.to);

          if (!from || !to) {
            return null;
          }

          return (
            <motion.line
              key={`${connection.from}-${connection.to}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="url(#ashila-network-line)"
              strokeWidth="0.25"
              initial={{
                pathLength: reducedMotion ? 1 : 0,
                opacity: reducedMotion ? 0.6 : 0,
              }}
              animate={{
                pathLength: 1,
                opacity: 0.6,
              }}
              transition={{
                delay: reducedMotion ? 0 : 0.4 + index * 0.12,
                duration: reducedMotion ? 0 : 1.2,
                ease: "easeOut",
              }}
            />
          );
        })}

        {nodes.map((node, index) => (
          <g key={node.id}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.radius * 2.4}
              fill="url(#ashila-node)"
              initial={{
                opacity: reducedMotion ? 0.6 : 0,
                scale: reducedMotion ? 1 : 0.5,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: reducedMotion ? 0 : 0.8 + index * 0.08,
                duration: reducedMotion ? 0 : 0.8,
              }}
            />

            <motion.circle
              cx={node.x}
              cy={node.y}
              r={node.radius}
              fill={node.id === "platform" ? "#67e8f9" : "#f5f5f5"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: reducedMotion ? 0 : 1 + index * 0.08,
              }}
            />

            {node.label && (
              <motion.text
                x={node.x}
                y={node.y - node.radius - 3}
                textAnchor="middle"
                fill="rgba(255,255,255,0.5)"
                fontSize="2.1"
                fontFamily="Arial, sans-serif"
                letterSpacing="0.12em"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  delay: reducedMotion ? 0 : 1.1 + index * 0.08,
                }}
              >
                {node.label}
              </motion.text>
            )}
          </g>
        ))}
      </svg>

      {/* Central system card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 18,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: reducedMotion ? 0 : 1.15,
          duration: reducedMotion ? 0 : 0.7,
        }}
        className="
          absolute left-1/2 top-1/2
          w-[160px] -translate-x-1/2 -translate-y-1/2
          border border-white/10
          bg-[#08090a]/85
          p-4
          shadow-[0_20px_80px_rgba(0,0,0,0.45)]
          backdrop-blur-xl
        "
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-[0.2em] text-white/45">
            Core
          </span>

          <span className="flex items-center gap-1.5 text-[9px] text-cyan-300/80">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
            LIVE
          </span>
        </div>

        <div className="text-sm font-medium tracking-[-0.02em]">
          Silas
          <br />
          Platform
        </div>

        <div className="mt-4 h-px bg-white/[0.08]" />

        <div className="mt-3 flex items-center justify-between text-[9px] uppercase tracking-[0.12em] text-white/40">
          <span>Systems</span>
          <span>07</span>
        </div>
      </motion.div>

      {/* Floating status labels */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{
          opacity: 1,
          y: [0, -5, 0],
        }}
        transition={{
          opacity: { delay: 1.4, duration: 0.5 },
          y: {
            delay: 1.4,
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="
          absolute right-[12%] top-[17%]
          border border-white/[0.08]
          bg-black/40 px-3 py-2
          backdrop-blur-md
        "
      >
        <p className="text-[9px] uppercase tracking-[0.16em] text-white/35">
          Infrastructure
        </p>
        <p className="mt-1 text-xs text-white/75">Scalable</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{
          opacity: 1,
          y: [0, 5, 0],
        }}
        transition={{
          opacity: { delay: 1.55, duration: 0.5 },
          y: {
            delay: 1.55,
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="
          absolute bottom-[15%] left-[10%]
          border border-white/[0.08]
          bg-black/40 px-3 py-2
          backdrop-blur-md
        "
      >
        <p className="text-[9px] uppercase tracking-[0.16em] text-white/35">
          Architecture
        </p>
        <p className="mt-1 text-xs text-white/75">Connected</p>
      </motion.div>
    </div>
  );
}
