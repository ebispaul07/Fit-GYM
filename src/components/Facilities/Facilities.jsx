import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Waves, LayoutGrid, Sun, Moon, Users, Info, Sparkles } from "lucide-react";
import { facilitiesData, facilityFilters, poolTimings, poolNote } from "../../data/gymData.js";
import HoloCard from "../HoloCard/HoloCard.jsx";
import { updateSpotlight } from "../../utils/pointerHelper.js";

const filterIcons = {
  All: LayoutGrid,
  Gym: Dumbbell,
  Pool: Waves,
};

const timingIcons = {
  morning: Sun,
  women: Users,
  evening: Moon,
};

const Facilities = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  // Show every zone for "All", otherwise only the matching category
  const visibleFacilities = facilitiesData.filter((facility) => {
    if (activeFilter === "All") {
      return true;
    }
    return facility.category === activeFilter;
  });

  return (
    <section id="facilities" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="container relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-xs font-bold tracking-[0.25em] text-orange-400 mb-4">
            WORLD-CLASS CAMPUS INFRASTRUCTURE
          </span>
          <h2 className="font-gym text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.92] mb-[1.25rem]">
            Two zones. <span className="text-gradient-gym">One</span>{" "}
            <span className="text-gradient-pool">all-access</span> pass.
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Whether you want to lift heavy after a long coding sprint or swim 20 laps before stand-up, your ₹700 monthly
            pass unlocks both.
          </p>
        </motion.div>

        {/* Filter tabs with sliding highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-[#131A2A]/80 backdrop-blur p-1.5">
            {facilityFilters.map((filter) => {
              const FilterIcon = filterIcons[filter.id];
              const isActive = activeFilter === filter.id;
              let pillColor = "from-orange-500 to-cyan-500";
              if (filter.id === "Gym") {
                pillColor = "from-orange-500 to-amber-500";
              }
              if (filter.id === "Pool") {
                pillColor = "from-cyan-500 to-sky-500";
              }
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 text-sm font-bold transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="facility-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${pillColor} shadow-lg`}
                    />
                  )}
                  <FilterIcon size={16} className="relative" />
                  <span className="relative">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Facility cards */}
        <motion.div layout className="row g-4">
          <AnimatePresence mode="popLayout">
            {visibleFacilities.map((facility, index) => {
              const isPool = facility.category === "Pool";
              let accentText = "text-orange-400";
              let accentBorder = "hover:border-orange-500/50";
              let tagStyle = "bg-orange-500/15 text-orange-300 border-orange-500/30";
              if (isPool) {
                accentText = "text-cyan-300";
                accentBorder = "hover:border-cyan-400/50";
                tagStyle = "bg-cyan-500/15 text-cyan-200 border-cyan-400/30";
              }
              return (
                <motion.div
                  key={facility.id}
                  layout
                  initial={{ opacity: 0, y: 40, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="col-12 col-md-6"
                >
                  <motion.article
                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    onMouseMove={updateSpotlight}
                    className={`spotlight-card ${isPool ? "spotlight-pool" : ""} group relative h-full rounded-3xl border border-white/10 bg-[#131A2A] p-3 transition-colors duration-300 ${accentBorder}`}
                  >
                    {/* React Bits holographic photo card: tilts and shimmers with the cursor */}
                    <HoloCard
                      image={facility.image}
                      alt={facility.title}
                      preset="rainbow"
                      intensity={0.14}
                      glare={0.45}
                      edgeSparkle={0}
                      frame={0}
                      radius={18}
                      tiltMax={12}
                      hoverScale={1.03}
                      className="holo-fill"
                      style={{ "--hc-ratio": 1.9 }}
                    />

                    {/* Card text */}
                    <div className="relative px-3 pt-5 pb-3 sm:px-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className={`flex items-center gap-2 text-xs font-bold tracking-[0.2em] ${accentText}`}>
                          {isPool && <Waves size={16} />}
                          {!isPool && <Dumbbell size={16} />}
                          {isPool ? "AQUATIC ZONE" : "GYM ZONE"}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${tagStyle}`}
                        >
                          <Sparkles size={12} /> {facility.tag}
                        </span>
                      </div>
                      <h3 className="font-gym text-3xl sm:text-4xl font-extrabold mb-3">{facility.title}</h3>
                      <p className="text-slate-400 mb-[1.25rem]">{facility.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {facility.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="rounded-lg bg-white/5 border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Pool timings & rules callout */}
        <motion.div
          id="pool"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 rounded-[2rem] overflow-hidden border border-cyan-400/20 bg-gradient-to-br from-cyan-950/60 via-[#0f1a2e] to-[#131A2A]"
        >
          {/* Animated water waves along the bottom */}
          <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none overflow-hidden">
            <motion.svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              className="absolute bottom-0 w-[200%] h-full"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            >
              <path d="M0 80 Q 180 30 360 80 T 720 80 T 1080 80 T 1440 80 V160 H0 Z" fill="rgba(6,182,212,0.10)" />
            </motion.svg>
            <motion.svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              className="absolute bottom-0 w-[200%] h-3/4"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <path d="M0 90 Q 180 50 360 90 T 720 90 T 1080 90 T 1440 90 V160 H0 Z" fill="rgba(6,182,212,0.14)" />
            </motion.svg>
          </div>

          <div className="relative p-6 sm:p-10 lg:p-12">
            <div className="row g-5 align-items-center">
              <div className="col-12 col-lg-5">
                <motion.span
                  animate={{ opacity: [0.75, 1, 0.75] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-500/15 border border-cyan-400/40 px-4 py-2 text-xs font-extrabold tracking-[0.15em] text-cyan-200 shadow-[0_0_30px_rgba(6,182,212,0.35)] mb-[1.25rem]"
                >
                  <Waves size={14} /> 25M HEATED POOL
                </motion.span>
                <h3 className="font-gym text-4xl sm:text-5xl font-black leading-[0.95] mb-4">
                  Swim slots that fit <span className="text-gradient-pool">your sprint.</span>
                </h3>
                <p className="text-slate-400 mb-0 flex gap-2.5">
                  <Info size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                  {poolNote}
                </p>
              </div>

              <div className="col-12 col-lg-7">
                <div className="flex flex-col gap-3">
                  {poolTimings.map((timing, index) => {
                    const TimingIcon = timingIcons[timing.id];
                    return (
                      <motion.div
                        key={timing.id}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 + index * 0.12 }}
                        whileHover={{ x: 6 }}
                        onMouseMove={updateSpotlight}
                        className="spotlight-card spotlight-pool flex flex-wrap sm:flex-nowrap items-center gap-x-4 gap-y-1 rounded-2xl border border-white/10 bg-slate-950/50 backdrop-blur-md p-4 sm:p-5 transition-colors hover:border-cyan-400/40"
                      >
                        <span className="grid place-items-center w-12 h-12 rounded-xl bg-cyan-500/15 text-cyan-300 shrink-0">
                          <TimingIcon size={22} />
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-white">{timing.label}</div>
                          <div className="text-sm text-slate-400">{timing.note}</div>
                        </div>
                        <div className="basis-full sm:basis-auto pl-16 sm:pl-0 font-gym text-xl sm:text-2xl font-extrabold text-cyan-200 sm:text-right whitespace-nowrap">
                          {timing.time}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Facilities;
