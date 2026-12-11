import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, ShieldCheck, Check, AlertCircle, Dumbbell, Waves, Layers } from "lucide-react";
import { shiftSlots, facilityOptions } from "../../data/gymData.js";

const emptyForm = {
  fullName: "",
  employeeId: "",
  email: "",
  preferredSlot: "",
  facilityType: "Gym + Pool Combo",
  payrollAuthorized: false,
};

const facilityIcons = {
  "Gym + Pool Combo": Layers,
  "Gym Floor Only": Dumbbell,
  "Swimming Pool Only": Waves,
};

const EnrollModal = ({ isOpen, onClose, onSaveMember }) => {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Lock page scroll and allow closing with Escape while the modal is open
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const updateField = (fieldName, value) => {
    setFormData({ ...formData, [fieldName]: value });
    // Clear the error for this field as soon as the employee edits it
    if (errors[fieldName]) {
      setErrors({ ...errors, [fieldName]: "" });
    }
  };

  // Check every field and return an object of error messages
  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }
    if (!formData.employeeId.trim()) {
      newErrors.employeeId = "Your UST Employee ID is required.";
    } else if (!/^UST\d{3,7}$/.test(formData.employeeId.trim())) {
      newErrors.employeeId = "Use the format UST followed by digits, e.g. UST45210.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Your official UST email is required.";
    } else if (!formData.email.trim().toLowerCase().endsWith("@ust.com")) {
      newErrors.email = "Please use your official @ust.com email address.";
    }
    if (!formData.preferredSlot) {
      newErrors.preferredSlot = "Pick the shift slot that suits you best.";
    }
    if (!formData.payrollAuthorized) {
      newErrors.payrollAuthorized = "Payroll consent is required to activate your pass.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Build the member object in the exact shape stored in localStorage
    const newMember = {
      fullName: formData.fullName.trim(),
      employeeId: formData.employeeId.trim(),
      email: formData.email.trim().toLowerCase(),
      preferredSlot: formData.preferredSlot,
      facilityType: formData.facilityType,
      monthlyFee: 700,
      payrollAuthorized: true,
      joinedDate: new Date().toISOString().slice(0, 10),
    };

    // Show a short success animation before revealing the digital pass
    setIsSubmitted(true);
    setTimeout(() => {
      onSaveMember(newMember);
      setFormData(emptyForm);
      setErrors({});
      setIsSubmitted(false);
    }, 1300);
  };

  const renderError = (fieldName) => {
    return (
      <AnimatePresence>
        {errors[fieldName] && (
          <motion.p
            initial={{ opacity: 0, height: 0, x: 0 }}
            animate={{ opacity: 1, height: "auto", x: [0, -6, 6, -3, 3, 0] }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="flex items-center gap-1.5 text-xs font-semibold text-rose-400 mt-1.5 mb-0"
          >
            <AlertCircle size={13} /> {errors[fieldName]}
          </motion.p>
        )}
      </AnimatePresence>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enroll-title"
            initial={{ scale: 0.94, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 24 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[92vh] flex flex-col rounded-3xl border border-white/10 bg-slate-900/90 backdrop-blur-xl shadow-2xl shadow-black/60 overflow-hidden"
          >
            {/* Accent bar along the top */}
            <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-cyan-400" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close enrollment form"
              className="absolute top-4 right-4 z-10 grid place-items-center w-9 h-9 rounded-full bg-white/5 border border-white/10 text-slate-300 transition hover:bg-white/15 hover:text-white hover:rotate-90"
            >
              <X size={18} />
            </button>

            <AnimatePresence mode="wait">
              {/* Success state */}
              {isSubmitted && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center px-8 py-20"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                    className="relative grid place-items-center w-24 h-24 rounded-full bg-emerald-500/15 mb-6"
                  >
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0.8 }}
                      animate={{ scale: 1.8, opacity: 0 }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full border-2 border-emerald-400"
                    />
                    <Check size={46} className="text-emerald-400" strokeWidth={3} />
                  </motion.div>
                  <h3 className="font-gym text-4xl font-black mb-2">Pass activated!</h3>
                  <p className="text-slate-400 m-0">Generating your UST digital access pass…</p>
                </motion.div>
              )}

              {/* Enrollment form */}
              {!isSubmitted && (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  exit={{ opacity: 0, x: -20 }}
                  className="thin-scroll overflow-y-auto p-[1.25rem] sm:p-8"
                >
                  <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-orange-400 mb-2">
                    <Zap size={14} className="fill-orange-400" /> ₹700 / MONTH • GYM + POOL
                  </div>
                  <h3 id="enroll-title" className="font-gym text-4xl sm:text-[2.6rem] font-black leading-none mb-2 pr-10">
                    Activate UST payroll pass
                  </h3>
                  <p className="text-slate-400 text-sm mb-6">
                    Enter your UST details below. ₹700/month will be deducted from your upcoming monthly salary.
                  </p>

                  <div className="row g-3">
                    <div className="col-12">
                      <label htmlFor="fullName" className="form-label text-xs font-bold tracking-wider text-slate-300">
                        FULL NAME
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        className={`form-control gym-input ${errors.fullName ? "is-invalid" : ""}`}
                        placeholder="e.g. Arjun Nair"
                        value={formData.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        autoFocus
                      />
                      {renderError("fullName")}
                    </div>

                    <div className="col-12 col-sm-6">
                      <label htmlFor="employeeId" className="form-label text-xs font-bold tracking-wider text-slate-300">
                        UST EMPLOYEE ID
                      </label>
                      <input
                        id="employeeId"
                        type="text"
                        className={`form-control gym-input font-mono ${errors.employeeId ? "is-invalid" : ""}`}
                        placeholder="UST45210"
                        value={formData.employeeId}
                        onChange={(e) => updateField("employeeId", e.target.value.toUpperCase().replace(/\s/g, ""))}
                      />
                      {renderError("employeeId")}
                    </div>

                    <div className="col-12 col-sm-6">
                      <label htmlFor="email" className="form-label text-xs font-bold tracking-wider text-slate-300">
                        UST OFFICIAL EMAIL
                      </label>
                      <input
                        id="email"
                        type="email"
                        className={`form-control gym-input ${errors.email ? "is-invalid" : ""}`}
                        placeholder="name@ust.com"
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                      />
                      {renderError("email")}
                    </div>

                    <div className="col-12">
                      <label htmlFor="preferredSlot" className="form-label text-xs font-bold tracking-wider text-slate-300">
                        PREFERRED SHIFT SLOT
                      </label>
                      <select
                        id="preferredSlot"
                        className={`form-select gym-input ${errors.preferredSlot ? "is-invalid" : ""}`}
                        value={formData.preferredSlot}
                        onChange={(e) => updateField("preferredSlot", e.target.value)}
                      >
                        <option value="">Select your slot…</option>
                        {shiftSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {renderError("preferredSlot")}
                    </div>

                    {/* Primary focus pill selector */}
                    <div className="col-12">
                      <span className="form-label d-block text-xs font-bold tracking-wider text-slate-300">
                        PRIMARY FOCUS
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {facilityOptions.map((option) => {
                          const OptionIcon = facilityIcons[option.value];
                          const isSelected = formData.facilityType === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => updateField("facilityType", option.value)}
                              className={`relative text-left rounded-xl border p-3 transition-colors ${
                                isSelected
                                  ? "border-orange-500/70 bg-orange-500/10"
                                  : "border-white/10 bg-white/[0.03] hover:border-white/25"
                              }`}
                            >
                              <OptionIcon size={18} className={isSelected ? "text-orange-400" : "text-slate-400"} />
                              <div className="text-sm font-bold text-white mt-1.5 leading-tight">{option.label}</div>
                              <div
                                className={`text-[0.65rem] font-bold mt-0.5 ${
                                  option.note === "Recommended" ? "text-emerald-400" : "text-slate-500"
                                }`}
                              >
                                {option.note}
                              </div>
                              {isSelected && (
                                <motion.span
                                  layoutId="focus-check"
                                  className="absolute top-2 right-2 grid place-items-center w-5 h-5 rounded-full bg-orange-500"
                                >
                                  <Check size={12} className="text-white" strokeWidth={3} />
                                </motion.span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Mandatory payroll consent */}
                    <div className="col-12">
                      <div
                        className={`rounded-xl border p-3.5 transition-colors ${
                          errors.payrollAuthorized ? "border-rose-500/50 bg-rose-500/5" : "border-white/10 bg-white/[0.03]"
                        }`}
                      >
                        <div className="form-check m-0 flex gap-3 ps-0">
                          <input
                            id="payrollAuthorized"
                            type="checkbox"
                            className="form-check-input gym-check m-0 shrink-0 mt-0.5"
                            checked={formData.payrollAuthorized}
                            onChange={(e) => updateField("payrollAuthorized", e.target.checked)}
                          />
                          <label htmlFor="payrollAuthorized" className="form-check-label text-sm text-slate-300 cursor-pointer">
                            I authorize UST Payroll to deduct <span className="font-bold text-white">₹700/month</span> from
                            my monthly salary for campus gym & swimming pool access.
                          </label>
                        </div>
                      </div>
                      {renderError("payrollAuthorized")}
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6 w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-4 font-bold text-white shadow-xl shadow-orange-500/30"
                  >
                    <ShieldCheck size={18} />
                    Confirm ₹700/mo Payroll Enrollment
                  </motion.button>
                  <p className="text-center text-xs text-slate-500 mt-3 mb-0">
                    Cancel or pause anytime before the 20th to skip next month's deduction.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EnrollModal;
