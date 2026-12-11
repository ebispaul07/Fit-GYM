# PRD.md — Product Requirements Document

## 1. Product Overview

- **Product Name:** UST Campus Fit & Aquatic Club (`FIT@UST`)
- **Objective:** Build an internal corporate fitness & swimming pool portal for **UST IT Employees** (such as Thiruvananthapuram, Kochi, and Bengaluru campus teams).
- **Core Value Proposition:** Unlimited access to the campus Strength & Cardio Gym + Temperature-Controlled Swimming Pool for a flat **₹700/month**, automatically debited from the employee's monthly UST salary—no cash, no UPI renewals, no external gym hassle.

---

## 2. Target Audience & User Personas

1. **The Desk-Bound Developer:** Sits 8–10 hours a day; wants quick 45-minute strength/posture workouts before or after shifts.
2. **The Stress-Relief Swimmer:** Prefers low-impact swimming laps in the morning or evening to unwind after sprint releases.
3. **The Convenience Seeker:** Wants one-click onboarding using their UST Employee ID (`USTXXXXX`) with automatic monthly payroll deduction.

---

## 3. Core Functional Requirements

### F1. Sticky Navigation Header (`Header.jsx`)

- **Brand Logo:** `UST FIT` with a subtle dumbbell/wave icon.
- **Navigation Links:** Smooth-scroll anchor links to `#facilities`, `#pool`, `#workouts`, and `#membership`.
- **Dynamic Action Button:**
  - _State A (Not Enrolled):_ Displays **"Join @ ₹700/mo"** button (opens `EnrollModal`).
  - _State B (Enrolled in `localStorage`):_ Displays a glowing green/cyan pill badge **"Active Pass • UST-XXXX"** that scrolls smoothly to the `Dashboard` section.

### F2. Hero Section (`Hero.jsx`)

- Full-viewport dark athletic hero section with high-contrast gym/pool background imagery.
- **Anime.js Entrance:** Staggered slide-up reveal for the headline, subheadline, and CTA buttons.
- **Animated Key Metrics Strip:** Uses Anime.js number roll-up on page load:
  - `₹700` / month (Salary Auto-Debit)
  - `25m` Indoor Lap Pool
  - `6 AM – 10 PM` Shift-Friendly Hours
  - `0` Joining Fee

### F3. Dual-Zone Facilities Showcase (`Facilities.jsx`)

- Built using Bootstrap responsive grid (`row`, `col-lg-6`) + Tailwind dark cards.
- **Interactive Filter / Toggle:** `All Access` | `Strength & Cardio Gym` | `Swimming Pool`.
- **Zone 1 — Strength & Cardio Arena:**
  - Highlights: Olympic Squat Racks, Calibrated Dumbbells (2.5kg–40kg), Rowing Machines, Treadmills, and Post-Desk Mobility Corner.
- **Zone 2 — Aquatic Recovery & Lap Pool:**
  - Highlights: 4-Lane 25m Temperature-Controlled Pool, Certified Lifeguards, Heated Rain Showers, Digital Smart Lockers, and Women-Only / General Swim Slots.

### F4. Desk-to-Deadlift Exercise Guide (`ExerciseGuide.jsx`)

- Curated 6-card workout library designed specifically to fix IT employee posture (neck stiffness, lower back tightness, rounded shoulders).
- **GymVisual-Inspired Interactive Preview:**
  - Each card shows an athletic exercise visual, target muscle group badge (e.g., `Upper Back & Posture`, `Core & Spine`), recommended `Sets × Reps`, and an interactive **"Preview Form Cues"** toggle or hover animation powered by Framer Motion.
- **Muscle Filter Pills:** `All`, `Back & Posture`, `Core`, `Full Body`.

### F5. ₹700/Month Payroll Membership Section (`MembershipCard.jsx`)

- Clear, transparent single-tier pricing card (no confusing tiers—one all-inclusive corporate perk).
- Displays **₹700 / month** with a clear explanation: _"Deducted automatically on the last working day of each month via UST Payroll."_
- Lists included benefits + cutoff rule (_"Cancel or pause anytime before the 20th of the month to skip next month's deduction"_).

### F6. Salary Deduction Enrollment Modal (`EnrollModal.jsx`)

- Opens via Framer Motion `AnimatePresence` overlay when clicking any "Join" or "Activate Pass" button.
- **Form Inputs (Controlled React State):**
  1. **Full Name** (Text, required)
  2. **UST Employee ID** (Text, required, e.g., `UST45210` — auto-uppercased)
  3. **UST Official Email** (Email, required, must contain `@ust.com`)
  4. **Preferred Shift Slot** (Dropdown: `Morning Shift (6:00 AM – 9:00 AM)`, `Lunch Break (12:00 PM – 2:00 PM)`, `Evening Post-Work (5:00 PM – 9:30 PM)`)
  5. **Primary Focus** (Radio/Pill select: `Gym + Pool Combo (Recommended)`, `Gym Floor Only`, `Swimming Pool Only` — all ₹700/mo)
  6. **Mandatory Payroll Consent Checkbox:** _"I authorize UST Payroll to deduct ₹700/month from my monthly salary until I pause or cancel."_
- **Validation & Submission:**
  - Shows clean inline error text if fields are missing or email doesn't end with `@ust.com`.
  - On valid submit: Saves member object to browser `localStorage`, closes modal, and immediately reveals the `Dashboard` Digital Pass.

### F7. Employee Digital Gym & Pool Pass (`Dashboard.jsx`)

- Conditionally rendered near the top of the page whenever `member` exists in `localStorage`.
- Styled like a sleek corporate NFC/QR access badge showing:
  - Employee Name & UST ID
  - Active Status (`PAYROLL ACTIVE • ₹700/MO`)
  - Selected Shift Slot & Facility Access
  - Next Salary Deduction Date (auto-calculated as the last day of the current month)
- **Quick Actions:**
  - **"Switch Slot"** dropdown/button (updates `localStorage` live).
  - **"Cancel Membership"** button (asks `window.confirm`, clears `localStorage`, and resets UI to guest view).

---

## 4. Non-Functional Requirements

- **Zero Backend Dependency:** Must work 100% offline/client-side after initial asset load using `localStorage`.
- **Responsive Design:** Must look crisp on both 1440px laptop screens (office monitors) and 375px mobile screens (checking pool timings at the gym reception).
- **Maintainability:** Strict `rafce` component structure so any developer can edit copy, slots, or exercises inside `src/data/gymData.js` without touching component logic.
