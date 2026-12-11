import React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Wraps a button so it gently pulls toward the cursor, then springs back
const Magnet = ({ children, strength = 0.3, className = "" }) => {
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const springX = useSpring(offsetX, { stiffness: 180, damping: 14, mass: 0.4 });
  const springY = useSpring(offsetY, { stiffness: 180, damping: 14, mass: 0.4 });

  const handleMouseMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    offsetX.set((e.clientX - centerX) * strength);
    offsetY.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    offsetX.set(0);
    offsetY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Magnet;
