import React from "react";
import { motion } from "framer-motion";

// Size presets so the same logo works in the header, footer and digital pass
const logoSizes = {
  sm: { mark: 32, text: "text-xl", tag: "text-[0.5rem]", divider: "h-6" },
  md: { mark: 50, text: "text-[1.7rem]", tag: "text-[0.6rem]", divider: "h-9" },
  lg: { mark: 64, text: "text-4xl", tag: "text-[0.7rem]", divider: "h-12" },
};

// The three letters of the UST grid mark, placed in a 2×2 layout (the dot fills the 4th cell)
const markLetters = [
  { letter: "U", x: 24, y: 47 },
  { letter: "S", x: 24, y: 99 },
  { letter: "T", x: 76, y: 99 },
];

// Little burst lines that flash around the mark on hover
const burstAngles = [0, 45, 90, 135, 180, 225, 270, 315];

const Logo = ({ size = "md", showTagline = true, animateIn = false }) => {
  const sizeStyle = logoSizes[size];
  const markSize = sizeStyle.mark;

  // Letters pop in one after another when the logo first appears
  const letterEntrance = (index) => {
    if (!animateIn) {
      return {};
    }
    return {
      initial: { opacity: 0, scale: 0.4 },
      animate: { opacity: 1, scale: 1 },
      transition: { type: "spring", stiffness: 260, damping: 14, delay: 0.2 + index * 0.12 },
    };
  };

  return (
    <motion.span
      initial="rest"
      animate="rest"
      whileHover="hover"
      className="inline-flex items-center gap-3 select-none"
    >
      {/* UST grid mark */}
      <span className="relative shrink-0" style={{ width: markSize, height: markSize }}>
        {/* Soft orange glow behind the mark */}
        <motion.span
          animate={{ opacity: [0.25, 0.55, 0.25], scale: [0.85, 1.1, 0.85] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-orange-500/50 blur-xl"
        />

        {/* Burst lines on hover */}
        {burstAngles.map((angle) => (
          <span
            key={angle}
            className="absolute left-1/2 top-1/2 h-[2px] w-[22%] origin-left"
            style={{ transform: `rotate(${angle}deg) translateX(${markSize * 0.58}px)` }}
          >
            <motion.span
              variants={{
                rest: { opacity: 0, scaleX: 0.3 },
                hover: { opacity: [0, 1, 0], scaleX: [0.3, 1.2, 0.6], transition: { duration: 0.6 } },
              }}
              className="block h-full w-full origin-left rounded-full bg-amber-300"
            />
          </span>
        ))}

        <motion.svg
          viewBox="0 0 100 100"
          width={markSize}
          height={markSize}
          className="relative overflow-visible"
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.06, transition: { type: "spring", stiffness: 300, damping: 12 } },
          }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ustDotFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>

          {/* U, S and T in a heavy geometric sans */}
          {markLetters.map((item, index) => (
            <motion.text
              key={item.letter}
              {...letterEntrance(index)}
              x={item.x}
              y={item.y}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="'Plus Jakarta Sans', sans-serif"
              fontWeight="800"
              fontSize="66"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinejoin="round"
              style={{ transformOrigin: `${item.x}px ${item.y - 18}px` }}
            >
              {item.letter}
            </motion.text>
          ))}

          {/* The signature square dot: orange, pulsing, spins and turns pool-cyan on hover */}
          <motion.rect
            x="66"
            y="15"
            width="18"
            height="18"
            rx="1.5"
            fill="url(#ustDotFill)"
            style={{ transformOrigin: "75px 24px", filter: "drop-shadow(0 0 6px rgba(249,115,22,0.85))" }}
            variants={{
              rest: {
                rotate: 0,
                scale: [1, 1.15, 1],
                fill: "url(#ustDotFill)",
                transition: { scale: { duration: 2.2, repeat: Infinity } },
              },
              hover: { rotate: 180, scale: 1.25, fill: "#22D3EE", transition: { duration: 0.5, ease: "easeOut" } },
            }}
          />
        </motion.svg>
      </span>

      {/* Divider between the UST mark and the Fit@UST wordmark */}
      <span className={`w-px ${sizeStyle.divider} bg-gradient-to-b from-transparent via-white/30 to-transparent`} />

      {/* Wordmark: FIT @ UST */}
      <span className="leading-none">
        <span className={`font-gym font-black ${sizeStyle.text} flex items-center tracking-wide`}>
          <span className="text-white">FIT</span>
          {/* The @ pulses gently, then does a full spin when the logo is hovered */}
          <motion.span
            variants={{
              rest: { rotate: 0, scale: [1, 1.14, 1], transition: { scale: { duration: 2.2, repeat: Infinity } } },
              hover: { rotate: 360, scale: 1.2, transition: { duration: 0.6, ease: "easeOut" } },
            }}
            className="inline-block text-gradient-gym mx-[0.06em] drop-shadow-[0_0_10px_rgba(249,115,22,0.7)]"
          >
            @
          </motion.span>
          <span className="text-gradient-pool">UST</span>
        </span>
        {showTagline && (
          <span className={`hidden sm:block ${sizeStyle.tag} tracking-[0.24em] text-slate-400 font-semibold mt-1`}>
            CAMPUS GYM & AQUATICS
          </span>
        )}
      </span>
    </motion.span>
  );
};

export default Logo;
