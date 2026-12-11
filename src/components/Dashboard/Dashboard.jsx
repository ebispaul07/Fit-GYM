import React, { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CalendarClock, Clock, ShieldCheck, Wifi, RefreshCw, XCircle, Check, User, IdCard } from "lucide-react";
import Logo from "../Logo/Logo.jsx";
import { shiftSlots } from "../../data/gymData.js";

// Find the last working day (Mon–Fri) of the current month for the next payroll debit
const getNextDeductionDate = () => {
  const today = new Date();
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  while (lastDay.getDay() === 0 || lastDay.getDay() === 6) {
    lastDay.setDate(lastDay.getDate() - 1);
  }
  return lastDay.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

// Build a simple 9×9 QR-style pattern from the employee ID so every pass looks unique
const buildPassPattern = (employeeId) => {
  let seed = 0;
  for (const character of employeeId) {
    seed = (seed * 31 + character.charCodeAt(0)) % 100000;
  }
  const cells = [];
  for (let index = 0; index < 81; index++) {
    seed = (seed * 9301 + 49297) % 233280;
    cells.push(seed / 233280 > 0.5);
  }
  return cells;
};

const Dashboard = ({ member, onUpdateSlot, onCancelMembership }) => {
  const [isEditingSlot, setIsEditingSlot] = useState(false);
  const [showSavedTick, setShowSavedTick] = useState(false);

  // 3D tilt effect that follows the mouse across the pass card
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 150, damping: 18 });
  const smoothY = useSpring(pointerY, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["0%", "100%"]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([glareLeft, glareTop]) =>
      `radial-gradient(circle at ${glareLeft} ${glareTop}, rgba(255,255,255,0.25), transparent 50%)`,
  );

  const handlePointerMove = (e) => {
    const cardBounds = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - cardBounds.left) / cardBounds.width - 0.5);
    pointerY.set((e.clientY - cardBounds.top) / cardBounds.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleSlotChange = (e) => {
    onUpdateSlot(e.target.value);
    setIsEditingSlot(false);
    setShowSavedTick(true);
    setTimeout(() => setShowSavedTick(false), 2000);
  };

  const passPattern = buildPassPattern(member.employeeId);
  const nextDeduction = getNextDeductionDate();

  const passFields = [
    { label: "Employee Name", value: member.fullName, icon: User },
    { label: "UST Employee ID", value: member.employeeId, icon: IdCard },
    { label: "Facility Access", value: member.facilityType, icon: ShieldCheck },
    { label: "Next Payroll Auto-Debit", value: nextDeduction, icon: CalendarClock },
  ];

  return (
    <section id="dashboard" className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_60%)]" />

      <div className="container relative">
        <div className="row g-5 align-items-center">
          {/* Left: welcome copy and quick actions */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="col-12 col-lg-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-400/30 px-3 py-1.5 text-xs font-bold tracking-[0.15em] text-emerald-300 mb-[1.25rem]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              MEMBERSHIP ACTIVE
            </span>
            <h2 className="font-gym text-5xl lg:text-6xl font-black leading-[0.95] mb-4">
              Welcome to the floor,
              <span className="block text-gradient-pool">{member.fullName.split(" ")[0]}.</span>
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              Your pass is live. Tap your UST ID at the gym or pool turnstile. ₹700 will be auto-debited on{" "}
              <span className="text-white font-semibold">{nextDeduction}</span>.
            </p>

            {/* Shift slot switcher */}
            <div className="rounded-2xl border border-white/10 bg-[#131A2A] p-4 mb-4">
              <div className="flex items-center justify-between gap-3 mb-1">
                <span className="text-xs font-semibold tracking-wider text-slate-400 flex items-center gap-2">
                  <Clock size={14} className="text-orange-400" /> ACTIVE SHIFT SLOT
                </span>
                <AnimatePresence>
                  {showSavedTick && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-1 text-xs font-bold text-emerald-400"
                    >
                      <Check size={14} /> Saved
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {!isEditingSlot && (
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-white">{member.preferredSlot}</span>
                  <button
                    type="button"
                    onClick={() => setIsEditingSlot(true)}
                    className="shrink-0 flex items-center gap-1.5 rounded-lg bg-orange-500/10 border border-orange-500/30 px-3 py-1.5 text-xs font-bold text-orange-300 transition hover:bg-orange-500/20"
                  >
                    <RefreshCw size={13} /> Update Shift Slot
                  </button>
                </div>
              )}

              {isEditingSlot && (
                <select
                  className="form-select gym-input mt-2"
                  value={member.preferredSlot}
                  onChange={handleSlotChange}
                  onBlur={() => setIsEditingSlot(false)}
                  autoFocus
                >
                  {shiftSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <button
              type="button"
              onClick={onCancelMembership}
              className="flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-rose-400"
            >
              <XCircle size={16} /> Pause / Cancel Membership
            </button>
          </motion.div>

          {/* Right: the tilting digital access pass */}
          <div className="col-12 col-lg-7">
            <motion.div
              initial={{ opacity: 0, y: 60, rotateX: 25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 70, damping: 14 }}
              style={{ perspective: 1200 }}
            >
              <motion.div
                onMouseMove={handlePointerMove}
                onMouseLeave={handlePointerLeave}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="relative mx-auto max-w-xl aspect-[1.58/1] max-sm:aspect-auto rounded-[1.75rem] overflow-hidden border border-white/15 bg-gradient-to-br from-[#1a2540] via-[#131A2A] to-[#0d1424] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8),0_0_60px_-10px_rgba(6,182,212,0.25)]"
              >
                {/* Decorative glows, shine and mouse glare */}
                <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-cyan-500/25 blur-3xl" />
                <div className="absolute -bottom-24 -left-10 w-64 h-64 rounded-full bg-orange-500/20 blur-3xl" />
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="pass-shine" />
                <motion.div
                  className="absolute inset-0 pointer-events-none mix-blend-overlay"
                  style={{ background: glareBackground }}
                />

                <div className="relative h-full flex flex-col justify-between p-[1.25rem] sm:p-7 gap-5">
                  {/* Pass header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="mb-2">
                        <Logo size="sm" showTagline={false} />
                      </div>
                      <div className="text-[0.6rem] sm:text-[0.65rem] tracking-[0.2em] text-slate-400 font-bold">
                        UST EMPLOYEE DIGITAL ACCESS PASS
                      </div>
                    </div>
                    <Wifi size={22} className="text-slate-300 rotate-90 shrink-0" />
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    {/* Pass fields */}
                    <div className="grid grid-cols-2 gap-x-5 gap-y-3 flex-1 min-w-0">
                      {passFields.map((field) => {
                        const FieldIcon = field.icon;
                        return (
                          <div key={field.label} className="min-w-0">
                            <div className="flex items-center gap-1 text-[0.58rem] sm:text-[0.62rem] tracking-wider text-slate-400 font-semibold uppercase mb-0.5">
                              <FieldIcon size={11} /> {field.label}
                            </div>
                            <div className="text-sm sm:text-base font-bold text-white truncate">{field.value}</div>
                          </div>
                        );
                      })}
                    </div>

                    {/* QR-style access code */}
                    <div className="shrink-0 rounded-xl bg-white p-2 shadow-lg">
                      <div className="grid grid-cols-9 gap-[1.5px] w-16 h-16 sm:w-20 sm:h-20">
                        {passPattern.map((isFilled, index) => (
                          <span key={index} className={isFilled ? "bg-[#0B0F19] rounded-[1px]" : "bg-transparent"} />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Status pill */}
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <motion.span
                      animate={{
                        boxShadow: [
                          "0 0 0px rgba(16,185,129,0.0)",
                          "0 0 22px rgba(16,185,129,0.55)",
                          "0 0 0px rgba(16,185,129,0.0)",
                        ],
                      }}
                      transition={{ duration: 2.4, repeat: Infinity }}
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-3 py-1.5 text-[0.65rem] sm:text-xs font-extrabold tracking-wider text-emerald-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      PAYROLL ACTIVE • ₹700/MO
                    </motion.span>
                    <span className="text-[0.65rem] text-slate-500 font-mono">SINCE {member.joinedDate}</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
