import React, { useEffect, useRef } from "react";
import anime from "animejs";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown, BadgeCheck, Zap } from "lucide-react";
import Magnet from "../Magnet/Magnet.jsx";
import GlowCursor from "../GlowCursor/GlowCursor.jsx";
import { heroImage, imageOverlay, heroStats, tickerPhrases } from "../../data/gymData.js";

// How close (in px) the cursor must get before a headline letter reacts
const letterReactRadius = 160;

const headlineLines = [
  { words: ["Debug", "your", "body."], style: "text-white" },
  { words: ["Recharge", "after", "work."], style: "text-gradient-gym" },
];

const Hero = ({ member, onOpenModal }) => {
  const heroRef = useRef(null);
  const counterRefs = useRef([]);

  // Slow parallax drift on the background photo while scrolling
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const backgroundShift = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Cursor-driven effects: parallax orbs and reactive headline letters
  const letterRefs = useRef([]);
  const frameRequestRef = useRef(null);
  const mouseOffsetX = useMotionValue(0);
  const mouseOffsetY = useMotionValue(0);
  const orbShiftX = useSpring(useTransform(mouseOffsetX, [-0.5, 0.5], [-60, 60]), { stiffness: 50, damping: 20 });
  const orbShiftY = useSpring(useTransform(mouseOffsetY, [-0.5, 0.5], [-40, 40]), { stiffness: 50, damping: 20 });
  const orbShiftXReverse = useTransform(orbShiftX, (value) => -value * 1.3);
  const orbShiftYReverse = useTransform(orbShiftY, (value) => -value * 1.3);
  const photoShiftX = useSpring(useTransform(mouseOffsetX, [-0.5, 0.5], [14, -14]), { stiffness: 60, damping: 20 });

  // Lift and glow each headline letter based on how close the cursor is
  const updateLetterProximity = (pointerX, pointerY) => {
    letterRefs.current.forEach((letterElement) => {
      if (!letterElement) {
        return;
      }
      const letterBounds = letterElement.getBoundingClientRect();
      const letterCenterX = letterBounds.left + letterBounds.width / 2;
      const letterCenterY = letterBounds.top + letterBounds.height / 2;
      const distance = Math.hypot(pointerX - letterCenterX, pointerY - letterCenterY);
      const closeness = Math.max(0, 1 - distance / letterReactRadius);

      letterElement.style.transform = `translateY(${(-closeness * 14).toFixed(1)}px) scale(${(1 + closeness * 0.18).toFixed(3)})`;
      if (closeness > 0) {
        letterElement.style.filter = `drop-shadow(0 0 ${(closeness * 18).toFixed(1)}px rgba(249,115,22,0.75))`;
      } else {
        letterElement.style.filter = "none";
      }
    });
  };

  const handleHeroMouseMove = (e) => {
    const heroBounds = e.currentTarget.getBoundingClientRect();
    const pointerX = e.clientX;
    const pointerY = e.clientY;

    mouseOffsetX.set((pointerX - heroBounds.left) / heroBounds.width - 0.5);
    mouseOffsetY.set((pointerY - heroBounds.top) / heroBounds.height - 0.5);

    // Only measure letters once per animation frame to keep scrolling smooth
    if (frameRequestRef.current) {
      return;
    }
    frameRequestRef.current = requestAnimationFrame(() => {
      updateLetterProximity(pointerX, pointerY);
      frameRequestRef.current = null;
    });
  };

  const handleHeroMouseLeave = () => {
    mouseOffsetX.set(0);
    mouseOffsetY.set(0);
    updateLetterProximity(-9999, -9999);
  };

  // Running counter so every headline letter gets its own ref slot
  let letterIndex = 0;

  // Flag on <html> whether the hero is on screen, so the site-wide splash ink can hide here
  useEffect(() => {
    const heroElement = heroRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        document.documentElement.classList.toggle("hero-in-view", entries[0].intersectionRatio >= 0.35);
      },
      { threshold: 0.35 },
    );
    observer.observe(heroElement);
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("hero-in-view");
    };
  }, []);

  // Run the hero entrance timeline and number roll-ups once on mount
  useEffect(() => {
    const entranceTimeline = anime.timeline({ easing: "easeOutExpo" });

    entranceTimeline
      .add({
        targets: ".hero-badge",
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 700,
        delay: 250,
      })
      .add(
        {
          targets: ".reveal-word",
          translateY: ["110%", "0%"],
          duration: 1100,
          delay: anime.stagger(70),
        },
        "-=400",
      )
      .add(
        {
          targets: ".hero-animate",
          translateY: [30, 0],
          opacity: [0, 1],
          duration: 900,
          delay: anime.stagger(120),
        },
        "-=800",
      );

    // Once the headline has revealed, remove the clipping mask so letters can lift freely on hover
    entranceTimeline.finished.then(() => {
      document.querySelectorAll(".reveal-line").forEach((lineElement) => {
        lineElement.style.overflow = "visible";
      });
    });

    // Roll each stat from its start value to its final value
    const counterAnimations = heroStats.map((stat, index) => {
      const counterState = { value: stat.from };
      return anime({
        targets: counterState,
        value: [stat.from, stat.to],
        round: 1,
        duration: 1400,
        delay: 1300 + index * 150,
        easing: "easeOutCubic",
        update: () => {
          const counterElement = counterRefs.current[index];
          if (counterElement) {
            counterElement.textContent = `${stat.prefix}${counterState.value}${stat.suffix}`;
          }
        },
      });
    });

    // Safety net: on very busy or low-power devices animation frames can stall,
    // so after a few seconds snap anything unfinished straight to its final state
    const fallbackTimer = setTimeout(() => {
      if (!entranceTimeline.completed) {
        document.querySelectorAll(".hero-badge, .hero-animate, .reveal-word").forEach((element) => {
          element.style.opacity = "1";
          element.style.transform = "none";
        });
        document.querySelectorAll(".reveal-line").forEach((lineElement) => {
          lineElement.style.overflow = "visible";
        });
      }
      heroStats.forEach((stat, index) => {
        const counterElement = counterRefs.current[index];
        if (counterElement && !counterAnimations[index].completed) {
          counterAnimations[index].pause();
          counterElement.textContent = `${stat.prefix}${stat.to}${stat.suffix}`;
        }
      });
    }, 4200);

    return () => {
      clearTimeout(fallbackTimer);
      entranceTimeline.pause();
      counterAnimations.forEach((animation) => animation.pause());
    };
  }, []);

  const scrollToFacilities = () => {
    const facilitiesSection = document.getElementById("facilities");
    if (facilitiesSection) {
      facilitiesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToPass = () => {
    const passSection = document.getElementById("dashboard");
    if (passSection) {
      passSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Doubled list so the ticker can loop seamlessly
  const tickerItems = [...tickerPhrases, ...tickerPhrases];

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Background photo with slow zoom + scroll parallax + slight cursor drift */}
      <motion.div style={{ y: backgroundShift, x: photoShiftX }} className="absolute -inset-x-8 -top-[10%] h-[120%]">
        <motion.div
          initial={{ scale: 1.18 }}
          animate={{ scale: 1.04 }}
          transition={{ duration: 3.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
      </motion.div>
      <div className="absolute inset-0" style={{ background: imageOverlay }} />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/70 to-transparent" />
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      {/* React Bits glow cursor: orange light that pours from the cursor inside the hero */}
      <div className="absolute inset-0 pointer-events-none">
        <GlowCursor
          color="#F97316"
          secondaryColor="#EA580C"
          intensity={1.7}
          hotspot={0.45}
          trailWidth={7}
          linger={2.4}
          glow={1.8}
          followSpeed={0.5}
          clickBurst
          quality="high"
        />
      </div>

      {/* Floating ambient glow orbs that also drift toward the cursor */}
      <motion.div style={{ x: orbShiftX, y: orbShiftY }} className="absolute top-1/4 right-[8%] pointer-events-none">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="w-72 h-72 rounded-full bg-orange-500/25 blur-[110px]"
        />
      </motion.div>
      <motion.div
        style={{ x: orbShiftXReverse, y: orbShiftYReverse }}
        className="absolute bottom-1/4 right-[28%] pointer-events-none"
      >
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="w-80 h-80 rounded-full bg-cyan-500/20 blur-[120px]"
        />
      </motion.div>

      <motion.div style={{ opacity: contentFade }} className="relative z-10 flex-1 flex items-center pt-32 pb-16">
        <div className="container">
          <div className="row">
            <div className="col-12 col-xl-10">
              {/* Top pill badge */}
              <div className="hero-badge opacity-0 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-2 mb-7">
                <Sparkles size={14} className="text-amber-400" />
                <span className="text-[0.68rem] sm:text-xs font-bold tracking-[0.18em] text-slate-200">
                  EXCLUSIVE FOR UST EMPLOYEES • CAMPUS WELLNESS
                </span>
              </div>

              {/* Masked word-by-word headline */}
              <h1 className="font-gym font-black leading-[0.9] text-[3.2rem] sm:text-7xl lg:text-[6rem] mb-7">
                {headlineLines.map((line) => (
                  <span key={line.words.join("-")} className="reveal-line">
                    {line.words.map((word) => (
                      <span key={word} className="reveal-word mr-[0.22em]">
                        {word.split("").map((letter, position) => {
                          const currentIndex = letterIndex;
                          letterIndex += 1;
                          return (
                            <span
                              key={`${word}-${position}`}
                              ref={(element) => {
                                letterRefs.current[currentIndex] = element;
                              }}
                              className={`hero-letter ${line.style}`}
                            >
                              {letter}
                            </span>
                          );
                        })}
                      </span>
                    ))}
                  </span>
                ))}
              </h1>

              <p className="hero-animate text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-2xl mb-9">
                Full access to our Campus Strength Arena and{" "}
                <span className="text-cyan-300 font-semibold">25-Meter Indoor Swimming Pool</span> for just{" "}
                <span className="text-white font-bold">₹700/month</span>—auto-debited directly from your monthly UST
                salary.
              </p>

              {/* Call-to-action buttons */}
              <div className="hero-animate flex flex-col sm:flex-row gap-3 mb-14">
                {!member && (
                  <Magnet strength={0.25}>
                    <motion.button
                      type="button"
                      onClick={onOpenModal}
                      whileHover={{ scale: 1.03, boxShadow: "0 20px 50px -10px rgba(249,115,22,0.6)" }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full group relative overflow-hidden flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-4 font-bold text-white shadow-xl shadow-orange-500/30"
                    >
                      <Zap size={18} className="fill-white" />
                      Activate ₹700/mo Salary Pass
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </motion.button>
                  </Magnet>
                )}

                {member && (
                  <motion.button
                    type="button"
                    onClick={scrollToPass}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-7 py-4 font-bold text-white shadow-xl shadow-emerald-500/25"
                  >
                    <BadgeCheck size={18} />
                    View My Digital Pass
                  </motion.button>
                )}

                <Magnet strength={0.25}>
                  <motion.button
                    type="button"
                    onClick={scrollToFacilities}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10 hover:border-white/30"
                  >
                    Explore Gym & Pool
                  </motion.button>
                </Magnet>
              </div>

              {/* Animated key metrics strip */}
              <div className="hero-animate grid grid-cols-2 lg:grid-cols-4 max-w-4xl rounded-2xl border border-white/10 bg-slate-950/50 backdrop-blur-md overflow-hidden">
                {heroStats.map((stat, index) => {
                  let accentColor = "text-white";
                  if (stat.id === "fee") {
                    accentColor = "text-orange-400";
                  }
                  if (stat.id === "pool") {
                    accentColor = "text-cyan-300";
                  }
                  return (
                    <div
                      key={stat.id}
                      className="relative p-4 sm:p-5 border-white/10 [&:not(:last-child)]:border-r max-lg:[&:nth-child(2)]:border-r-0 max-lg:[&:nth-child(-n+2)]:border-b"
                    >
                      <div
                        ref={(element) => {
                          counterRefs.current[index] = element;
                        }}
                        className={`font-gym font-extrabold text-[1.65rem] sm:text-4xl leading-none mb-1.5 whitespace-nowrap ${accentColor}`}
                      >
                        {`${stat.prefix}${stat.from}${stat.suffix}`}
                      </div>
                      <div className="text-[0.7rem] sm:text-xs text-slate-400 font-medium leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.button
        type="button"
        onClick={scrollToFacilities}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:flex relative z-10 mx-auto mb-6 flex-col items-center gap-1 text-slate-400 hover:text-white transition-colors"
        aria-label="Scroll to facilities"
      >
        <span className="text-[0.65rem] tracking-[0.3em] font-semibold">SCROLL</span>
        <ChevronDown size={18} />
      </motion.button>

      {/* Infinite ticker strip */}
      <div className="ticker-wrap relative z-10 border-y border-white/10 bg-orange-500 py-3 overflow-hidden -rotate-[0.6deg] scale-[1.02]">
        <div className="ticker-track">
          {tickerItems.map((phrase, index) => (
            <span
              key={`${phrase}-${index}`}
              className="font-gym text-lg sm:text-xl font-extrabold text-[#0B0F19] px-6 whitespace-nowrap flex items-center gap-6"
            >
              {phrase}
              <span className="text-white text-base">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
