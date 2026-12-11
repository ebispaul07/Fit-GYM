import React from "react";
import { motion } from "framer-motion";
import Logo from "../Logo/Logo.jsx";
import { Waves, Clock, Mail, MapPin, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#080B14] overflow-hidden">
      {/* Oversized brand word in the background */}
      <div className="pointer-events-none select-none absolute -bottom-8 left-1/2 -translate-x-1/2 font-gym font-black text-[22vw] leading-none text-white/[0.025] whitespace-nowrap">
        FIT@UST
      </div>

      <div className="container relative py-12">
        <div className="row g-4 align-items-center">
          {/* Brand */}
          <div className="col-12 col-lg-4">
            <div className="mb-3">
              <Logo size="md" showTagline={false} />
            </div>
            <p className="text-sm text-slate-400 m-0 flex items-center gap-1.5">
              <Waves size={14} className="text-cyan-400" />
              Fit@UST • Campus Recreation & Aquatic Center
            </p>
          </div>

          {/* Timings */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="flex items-start gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-orange-400 shrink-0">
                <Clock size={18} />
              </span>
              <div className="text-sm">
                <div className="font-bold text-white mb-0.5">Open Mon–Sat: 6:00 AM – 10:00 PM</div>
                <div className="text-slate-400">Sunday: 7:00 AM – 2:00 PM</div>
              </div>
            </div>
          </div>

          {/* Wellness desk contact */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="flex items-start gap-3 lg:justify-end">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-cyan-300 shrink-0">
                <Mail size={18} />
              </span>
              <div className="text-sm">
                <div className="font-bold text-white mb-0.5">Wellness Desk</div>
                <a
                  href="mailto:campus-wellness@ust.com"
                  className="text-slate-400 no-underline transition-colors hover:text-cyan-300"
                >
                  campus-wellness@ust.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 m-0 flex items-center gap-1.5">
            <MapPin size={13} /> Trivandrum • Kochi • Bengaluru — exclusively for UST employees
          </p>
          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-300 transition-colors hover:text-white hover:border-white/30"
          >
            Back to top <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
