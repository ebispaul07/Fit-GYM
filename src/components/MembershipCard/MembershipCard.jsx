import React, { useEffect, useRef } from "react";
import anime from "animejs";
import { motion } from "framer-motion";
import { Check, ArrowRight, BadgeCheck, Fingerprint, Wallet, PauseCircle, ShieldCheck } from "lucide-react";
import { membershipPerks, membershipImage } from "../../data/gymData.js";
import Magnet from "../Magnet/Magnet.jsx";
import { updateSpotlight } from "../../utils/pointerHelper.js";

const payrollSteps = [
  {
    icon: Fingerprint,
    title: "Enroll with your UST ID",
    text: "Two-minute form. No forms to print, no HR tickets, no UPI renewals.",
  },
  {
    icon: Wallet,
    title: "₹700 on payday",
    text: "Deducted automatically on the last working day of each month via UST Payroll.",
  },
  {
    icon: PauseCircle,
    title: "Pause anytime",
    text: "Cancel or pause before the 20th of the month to skip next month's deduction.",
  },
];

const MembershipCard = ({ member, onOpenModal }) => {
  const priceRef = useRef(null);

  // Roll the price from 0 to 700 the first time the card scrolls into view
  useEffect(() => {
    const priceElement = priceRef.current;
    if (!priceElement) {
      return;
    }

    let priceAnimation = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) {
          return;
        }
        const priceState = { value: 0 };
        priceAnimation = anime({
          targets: priceState,
          value: [0, 700],
          round: 1,
          duration: 1400,
          easing: "easeOutCubic",
          update: () => {
            priceElement.textContent = priceState.value;
          },
        });
        observer.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(priceElement);

    return () => {
      observer.disconnect();
      if (priceAnimation) {
        priceAnimation.pause();
      }
    };
  }, []);

  return (
    <section id="membership" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Faint background photo */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
        style={{ backgroundImage: `url(${membershipImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] via-[#0B0F19]/80 to-[#0B0F19]" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-bold tracking-[0.25em] text-orange-400 mb-4">
            ZERO PAPERWORK • INSTANT ACTIVATION
          </span>
          <h2 className="font-gym text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.92]">
            One simple <span className="text-gradient-gym">corporate plan</span>
          </h2>
        </motion.div>

        <div className="row g-5 align-items-center justify-content-center">
          {/* Pricing card with rotating gradient border */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="col-12 col-md-10 col-lg-6"
          >
            <div className="animated-border shadow-[0_30px_80px_-20px_rgba(249,115,22,0.35)]">
              <div
                onMouseMove={updateSpotlight}
                className="spotlight-card relative rounded-[calc(1.75rem-1px)] bg-[#131A2A] p-6 sm:p-10 overflow-hidden"
              >
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-500/20 blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-cyan-500/15 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <h3 className="font-gym text-2xl sm:text-3xl font-extrabold m-0">UST All-Access Campus Pass</h3>
                    <span className="badge rounded-pill bg-orange-500/15 text-orange-300 border border-orange-500/30 px-3 py-2 text-[0.65rem] tracking-wider">
                      GYM + POOL
                    </span>
                  </div>

                  {/* Animated price */}
                  <div className="flex items-end gap-2 mb-2">
                    <span className="font-gym text-5xl font-black text-orange-400 leading-none pb-3">₹</span>
                    <span
                      ref={priceRef}
                      className="font-gym text-[6.5rem] sm:text-[8rem] font-black leading-[0.8] text-white"
                    >
                      0
                    </span>
                    <span className="text-slate-400 font-semibold pb-3">/ month</span>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-slate-300 mb-8">
                    <ShieldCheck size={16} className="text-emerald-400" />
                    Auto-debited from your UST monthly salary slip
                  </p>

                  {/* Included perks */}
                  <ul className="list-none p-0 mt-0 flex flex-col gap-3.5 mb-9">
                    {membershipPerks.map((perk, index) => (
                      <motion.li
                        key={perk}
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                        className="flex items-start gap-3 text-slate-200"
                      >
                        <span className="grid place-items-center w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 shrink-0 mt-px">
                          <Check size={14} className="text-white" strokeWidth={3} />
                        </span>
                        {perk}
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA changes once the employee already has a pass */}
                  {!member && (
                    <Magnet strength={0.12}>
                      <motion.button
                        type="button"
                        onClick={onOpenModal}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 font-bold text-white shadow-xl shadow-orange-500/30"
                      >
                        Enroll via UST Employee ID
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                      </motion.button>
                    </Magnet>
                  )}

                  {member && (
                    <div className="w-full flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-6 py-4 font-bold text-emerald-300">
                      <BadgeCheck size={18} /> You're enrolled • {member.employeeId}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* How payroll deduction works */}
          <div className="col-12 col-md-10 col-lg-5 offset-lg-1">
            <h3 className="font-gym text-3xl font-extrabold mb-8">How the payroll pass works</h3>
            <div className="relative flex flex-col gap-8">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute left-6 top-6 bottom-6 w-px origin-top bg-gradient-to-b from-orange-500 via-amber-400 to-cyan-400"
              />
              {payrollSteps.map((step, index) => {
                const StepIcon = step.icon;
                return (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="relative flex gap-5"
                  >
                    <span className="relative z-10 grid place-items-center w-12 h-12 rounded-2xl bg-[#131A2A] border border-white/15 text-orange-400 shrink-0 shadow-lg">
                      <StepIcon size={22} />
                    </span>
                    <div>
                      <div className="text-xs font-bold tracking-[0.2em] text-slate-500 mb-1">STEP 0{index + 1}</div>
                      <div className="font-bold text-lg text-white mb-1">{step.title}</div>
                      <p className="text-slate-400 m-0">{step.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipCard;
