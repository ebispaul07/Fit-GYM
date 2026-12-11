import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, BadgeCheck, ArrowRight } from "lucide-react";
import Magnet from "../Magnet/Magnet.jsx";
import Logo from "../Logo/Logo.jsx";
import { navLinks } from "../../data/gymData.js";

const Header = ({ member, onOpenModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Thin orange progress bar that fills as the visitor scrolls the page
  const { scrollYProgress } = useScroll();
  const progressWidth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  // Make the header more solid once the visitor scrolls past the hero top
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPass = () => {
    const passSection = document.getElementById("dashboard");
    if (passSection) {
      passSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleMobileLinkClick = () => {
    setIsMenuOpen(false);
  };

  const handleMobileJoin = () => {
    setIsMenuOpen(false);
    onOpenModal();
  };

  let headerSurface = "bg-transparent border-transparent py-4";
  if (isScrolled) {
    headerSurface = "bg-slate-950/75 backdrop-blur-xl border-white/10 py-2.5 shadow-2xl shadow-black/30";
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${headerSurface}`}
    >
      <div className="container">
        <div className="flex items-center justify-between gap-3">
          {/* Brand logo */}
          <a href="#top" className="no-underline" aria-label="Fit@UST home">
            <Logo size="md" animateIn />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-semibold text-slate-300 no-underline rounded-full transition-colors hover:text-white hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Show the active pass badge for members, otherwise the join button */}
            {member && (
              <button
                type="button"
                onClick={scrollToPass}
                className="relative flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-3.5 py-2 text-xs sm:text-sm font-bold text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.25)] transition hover:bg-emerald-500/20"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <BadgeCheck size={16} className="hidden sm:block" />
                <span className="whitespace-nowrap">Active Pass • {member.employeeId}</span>
              </button>
            )}

            {!member && (
              <Magnet strength={0.3}>
                <motion.button
                  type="button"
                  onClick={onOpenModal}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="hidden sm:flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-[1.25rem] py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/30"
                >
                  Join @ ₹700/mo
                  <ArrowRight size={16} />
                </motion.button>
              </Magnet>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden grid place-items-center w-10 h-10 rounded-xl border border-white/10 bg-white/5 text-white"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen && <X size={20} />}
              {!isMenuOpen && <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="lg:hidden overflow-hidden bg-slate-950/95 backdrop-blur-xl border-t border-white/10 mt-2"
          >
            <div className="container py-4 flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleMobileLinkClick}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.06 }}
                  className="font-gym text-2xl font-bold text-slate-200 no-underline py-2 hover:text-orange-400"
                >
                  {link.label}
                </motion.a>
              ))}
              {!member && (
                <button
                  type="button"
                  onClick={handleMobileJoin}
                  className="mt-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-[1.25rem] py-3 font-bold text-white"
                >
                  Join @ ₹700/mo
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progressWidth }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400"
      />
    </motion.header>
  );
};

export default Header;
