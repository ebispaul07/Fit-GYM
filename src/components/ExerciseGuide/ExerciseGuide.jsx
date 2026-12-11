import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Repeat, Timer, ChevronDown, CheckCircle2, Activity } from "lucide-react";
import { exercisesData, muscleFilters } from "../../data/gymData.js";
import HoloCard from "../HoloCard/HoloCard.jsx";
import { updateSpotlight } from "../../utils/pointerHelper.js";

// Two alternating colours so neighbouring tempo segments are easy to tell apart
const tempoColors = ["bg-orange-500/70", "bg-amber-400/70"];
const poolTempoColors = ["bg-cyan-500/70", "bg-sky-400/70"];

const ExerciseGuide = () => {
  const [activeMuscle, setActiveMuscle] = useState("All");
  const [openExerciseId, setOpenExerciseId] = useState(null);

  const visibleExercises = exercisesData.filter((exercise) => {
    if (activeMuscle === "All") {
      return true;
    }
    return exercise.group === activeMuscle;
  });

  // Open the clicked card's form cues, or close them if already open
  const toggleFormCues = (exerciseId) => {
    if (openExerciseId === exerciseId) {
      setOpenExerciseId(null);
    } else {
      setOpenExerciseId(exerciseId);
    }
  };

  return (
    <section
      id="workouts"
      className="relative py-24 lg:py-32 bg-gradient-to-b from-[#0B0F19] via-[#0e1424] to-[#0B0F19]"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] max-w-full h-80 bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container relative">
        {/* Section heading */}
        <div className="row align-items-end g-4 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="col-12 col-lg-7"
          >
            <span className="inline-block text-xs font-bold tracking-[0.25em] text-orange-400 mb-4">
              BUILT FOR IT PROFESSIONALS
            </span>
            <h2 className="font-gym text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.92] mb-4">
              Desk-to-deadlift <span className="text-gradient-gym">form guide</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg mb-0 max-w-xl">
              Undo 9 hours of screen time. Tap any movement to inspect posture cues and tempo.
            </p>
          </motion.div>

          {/* Muscle filter pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="col-12 col-lg-5 flex lg:justify-end"
          >
            <div className="flex flex-wrap gap-2">
              {muscleFilters.map((muscle) => {
                const isActive = activeMuscle === muscle;
                return (
                  <button
                    key={muscle}
                    type="button"
                    onClick={() => setActiveMuscle(muscle)}
                    className={`relative rounded-full px-4 py-2 text-sm font-bold border transition-colors ${
                      isActive
                        ? "border-transparent text-[#0B0F19]"
                        : "border-white/15 text-slate-300 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="muscle-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative">{muscle}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Exercise cards */}
        <motion.div layout className="row g-4 align-items-start">
          <AnimatePresence mode="popLayout">
            {visibleExercises.map((exercise, index) => {
              const isOpen = openExerciseId === exercise.id;
              const totalTempoSeconds = exercise.tempoSteps.reduce((sum, step) => sum + step.seconds, 0);
              let segmentColors = tempoColors;
              let accentText = "text-orange-400";
              let accentBorder = "hover:border-orange-500/50";
              let badgeStyle = "bg-orange-500 text-white";
              if (exercise.isPool) {
                segmentColors = poolTempoColors;
                accentText = "text-cyan-300";
                accentBorder = "hover:border-cyan-400/50";
                badgeStyle = "bg-cyan-500 text-[#0B0F19]";
              }

              return (
                <motion.div
                  key={exercise.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="col-12 col-md-6 col-lg-4"
                >
                  <motion.article
                    layout
                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    onMouseMove={updateSpotlight}
                    className={`spotlight-card ${exercise.isPool ? "spotlight-pool" : ""} group h-full flex flex-col rounded-3xl border bg-[#131A2A] p-3 transition-colors duration-300 ${accentBorder} ${
                      isOpen ? "border-white/25 shadow-2xl shadow-black/40" : "border-white/10"
                    }`}
                  >
                    {/* React Bits holographic photo card: tilts and shimmers with the cursor */}
                    <HoloCard
                      image={exercise.image}
                      alt={exercise.name}
                      preset="rainbow"
                      intensity={0.14}
                      glare={0.45}
                      edgeSparkle={0}
                      frame={0}
                      radius={16}
                      tiltMax={12}
                      hoverScale={1.03}
                      className="holo-fill"
                      style={{ "--hc-ratio": 1.55 }}
                    />

                    <div className="flex-1 flex flex-col px-3 pt-4 pb-3">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${badgeStyle}`}
                        >
                          <Target size={12} /> {exercise.target}
                        </span>
                        <span className="font-gym text-3xl font-black text-white/15 leading-none">0{exercise.id}</span>
                      </div>
                      <h3 className="font-gym text-2xl sm:text-[1.7rem] font-extrabold leading-tight mb-3">
                        {exercise.name}
                      </h3>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-400 mb-[1.25rem]">
                        <span className="flex items-center gap-1.5">
                          <Repeat size={14} className={accentText} /> {exercise.setsReps}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Timer size={14} className={accentText} /> {exercise.tempo}
                        </span>
                      </div>

                      {/* Expandable GymVisual-style form panel */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="rounded-2xl bg-black/30 border border-white/10 p-4 mb-4">
                              <div className="flex items-center gap-2 text-[0.65rem] font-bold tracking-[0.2em] text-slate-400 mb-3">
                                <Activity size={13} className={accentText} /> FORM CHECKLIST
                              </div>
                              <ol className="list-none p-0 mt-0 flex flex-col gap-2.5 mb-4">
                                {exercise.cues.map((cue, cueIndex) => (
                                  <motion.li
                                    key={cue}
                                    initial={{ opacity: 0, x: -12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.15 + cueIndex * 0.12 }}
                                    className="flex gap-2.5 text-sm text-slate-200"
                                  >
                                    <CheckCircle2 size={17} className={`${accentText} shrink-0 mt-0.5`} />
                                    <span>
                                      <span className="font-bold text-white">Step {cueIndex + 1}.</span> {cue}
                                    </span>
                                  </motion.li>
                                ))}
                              </ol>

                              {/* Looping tempo indicator */}
                              <div className="text-[0.65rem] font-bold tracking-[0.2em] text-slate-400 mb-2">
                                TEMPO • {totalTempoSeconds}S PER REP
                              </div>
                              <div className="relative flex gap-1 h-7 rounded-lg overflow-hidden">
                                {exercise.tempoSteps.map((step, stepIndex) => (
                                  <div
                                    key={`${step.label}-${stepIndex}`}
                                    style={{ flexGrow: step.seconds }}
                                    className={`relative grid place-items-center text-[0.62rem] font-bold text-white/90 ${
                                      segmentColors[stepIndex % 2]
                                    }`}
                                  >
                                    {step.label}
                                  </div>
                                ))}
                                <motion.div
                                  initial={{ left: "0%" }}
                                  animate={{ left: "100%" }}
                                  transition={{ duration: totalTempoSeconds, repeat: Infinity, ease: "linear" }}
                                  className="absolute top-0 bottom-0 w-1 -ml-0.5 bg-white shadow-[0_0_12px_4px_rgba(255,255,255,0.7)] rounded-full"
                                />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <button
                        type="button"
                        onClick={() => toggleFormCues(exercise.id)}
                        className={`mt-auto flex items-center justify-between w-full rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
                          isOpen
                            ? "border-white/20 bg-white/10 text-white"
                            : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {isOpen ? "Hide Form Cues" : "View Form Cues"}
                        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>
                    </div>
                  </motion.article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ExerciseGuide;
