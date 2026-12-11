# CONTENT.md — Brand Voice & Real Website Copy

## 1. Brand Voice & Tone

- **Voice:** Energetic, sharp, and built specifically for **UST IT Professionals**.
- **Style:** Action-oriented tech/fitness phrasing (_"Debug your posture," "Recharge after sprint releases," "Zero-friction payroll pass"_). Avoid cheesy bodybuilder jargon or aggressive sales fluff.
- **Clarity Rule:** Always highlight that **₹700/month** covers **BOTH the Gym and the Swimming Pool**, deducted seamlessly from the employee's monthly UST salary.

---

## 2. Section-by-Section Website Copy

### A. Sticky Header (`Header.jsx`)

- **Brand Name:** `UST FIT`
- **Sub-tag:** `CAMPUS GYM & AQUATICS`
- **Navigation Links:**
  - `Facilities`
  - `Swimming Pool`
  - `Desk Workouts`
  - `₹700 Plan`
- **CTA Button (Guest):** `Join @ ₹700/mo`
- **CTA Badge (Enrolled):** `Active Pass • {employeeId}`

---

### B. Hero Section (`Hero.jsx`)

- **Top Pill Badge:** `EXCLUSIVE FOR UST EMPLOYEES • CAMPUS WELLNESS`
- **Main Headline:** `DEBUG YOUR BODY. RECHARGE AFTER WORK.`
- **Subheadline:** `Full access to our Campus Strength Arena and 25-Meter Indoor Swimming Pool for just ₹700/month—auto-debited directly from your monthly UST salary.`
- **Primary Button:** `Activate ₹700/mo Salary Pass`
- **Secondary Button:** `Explore Gym & Pool`

#### Hero Animated Stats Bar

1. **`₹700`** — `Flat Monthly Payroll Deduction`
2. **`25m`** — `Temperature-Controlled Pool`
3. **`6 AM – 10 PM`** — `Shift-Friendly Open Hours`
4. **`₹0`** — `Registration or Hidden Fees`

---

### C. Active Digital Pass (`Dashboard.jsx` — Shown when enrolled)

- **Header Label:** `UST EMPLOYEE DIGITAL ACCESS PASS`
- **Status Pill:** `PAYROLL ACTIVE • ₹700/MO`
- **Fields Displayed:**
  - `Employee Name`
  - `UST Employee ID`
  - `Active Shift Slot`
  - `Facility Access`
  - `Next Payroll Auto-Debit` (e.g., `Last working day of the month`)
- **Action Buttons:**
  - `Update Shift Slot`
  - `Pause / Cancel Membership`

---

### D. Facilities Showcase (`Facilities.jsx`)

- **Section Eyebrow:** `WORLD-CLASS CAMPUS INFRASTRUCTURE`
- **Section Title:** `TWO ZONES. ONE ALL-ACCESS PASS.`
- **Section Subtitle:** `Whether you want to lift heavy after a long coding sprint or swim 20 laps before stand-up, your ₹700 monthly pass unlocks both.`

#### Facility Cards Data (Put in `src/data/gymData.js`)

1. **Strength & Powerlifting Zone** (`Category: Gym`)
   - _Description:_ `Olympic squat racks, calibrated competition plates, benches, and dumbbells up to 40 kg.`
   - _Highlight Tag:_ `Certified Floor Trainers`
2. **Cardio & Endurance Deck** (`Category: Gym`)
   - _Description:_ `Shock-absorbing treadmills, Concept2 rowing ergometers, air bikes, and stair climbers.`
   - _Highlight Tag:_ `Heart-Rate Synced`
3. **25m Indoor Lap Swimming Pool** (`Category: Pool`)
   - _Description:_ `4-lane ozone-treated crystal-clear pool maintained at an optimal temperature year-round.`
   - _Highlight Tag:_ `Lifeguard On Duty`
4. **Aquatics Locker & Rain Showers** (`Category: Pool`)
   - _Description:_ `RFID smart lockers, heated rain showers, swimsuit dryers, and dedicated women-only swim hours.`
   - _Highlight Tag:_ `Hygiene Certified`

#### Pool Timings & Quick Rules Callout (Inside `Facilities.jsx`)

- **Morning Swim:** `6:00 AM – 9:30 AM (All Employees)`
- **Women-Exclusive Hour:** `4:00 PM – 5:00 PM (Daily)`
- **Evening Lap Swim:** `5:00 PM – 9:30 PM (All Employees)`
- **Pool Note:** `Swim cap & nylon/lycra swimwear mandatory. Shower before entering the deck.`

---

### E. Desk-to-Deadlift Exercise Guide (`ExerciseGuide.jsx`)

- **Section Eyebrow:** `BUILT FOR IT PROFESSIONALS`
- **Section Title:** `DESK-TO-DEADLIFT FORM GUIDE`
- **Section Subtitle:** `Undo 9 hours of screen time. Tap any movement to inspect posture cues and tempo.`

#### 6 Curated Exercises (Put in `src/data/gymData.js`)

1. **Chest-Supported Dumbbell Row**
   - _Target:_ `Upper Back & Posture`
   - _Sets/Reps:_ `3 Sets × 12 Reps`
   - _Tempo:_ `2s Lower • 1s Squeeze • 1s Lift`
   - _Form Cues:_ `Keep chest glued to incline bench; pull elbows toward hips; avoid shrugging shoulders.`
2. **Trap-Bar / Barbell Deadlift**
   - _Target:_ `Lower Back & Glutes`
   - _Sets/Reps:_ `4 Sets × 8 Reps`
   - _Tempo:_ `2s Descent • 0s Floor • 1s Drive`
   - _Form Cues:_ `Brace core like taking a punch; push floor away with heels; keep spine neutral.`
3. **RKC Hardstyle Forearm Plank**
   - _Target:_ `Deep Core & Spine`
   - _Sets/Reps:_ `3 Sets × 45 Sec`
   - _Tempo:_ `Steady Isometric Tension`
   - _Form Cues:_ `Tuck pelvis slightly under; squeeze glutes; pull elbows toward toes without holding breath.`
4. **Kettlebell Hip-Hinge Swing**
   - _Target:_ `Hip Flexors & Conditioning`
   - _Sets/Reps:_ `4 Sets × 15 Reps`
   - _Tempo:_ `Explosive Hip Snap`
   - _Form Cues:_ `Hinge at hips rather than squatting; snap hips forward to float bell to chest height.`
5. **Scapular Pull-Ups & Dead Hang**
   - _Target:_ `Shoulder Decompression`
   - _Sets/Reps:_ `3 Sets × 10 Reps`
   - _Tempo:_ `2s Hold at Top`
   - _Form Cues:_ `Hang with straight arms to decompress spine; depress shoulder blades down away from ears.`
6. **200m Freestyle Recovery Swim**
   - _Target:_ `Full Body & Lung Capacity`
   - _Sets/Reps:_ `4 Laps × 50m`
   - _Tempo:_ `Smooth 3-Stroke Bilateral Breathing`
   - _Form Cues:_ `Keep eyes looking down at pool floor; rotate hips with each stroke; exhale steadily underwater.`

---

### F. Membership & Salary Deduction Section (`MembershipCard.jsx`)

- **Section Eyebrow:** `ZERO PAPERWORK • INSTANT ACTIVATION`
- **Section Title:** `ONE SIMPLE CORPORATE PLAN`
- **Plan Name:** `UST All-Access Campus Pass`
- **Price:** `₹700` `/ month`
- **Billing Note:** `Auto-debited from your UST monthly salary slip`
- **Included Perks:**
  - `Unlimited access to Strength, Cardio & Mobility Zones`
  - `Full access to the 25m Indoor Swimming Pool & Lockers`
  - `Free monthly InBody body-composition scan`
  - `Flexible shift switching (Morning, Lunch, or Evening)`
  - `Cancel or pause anytime before the 20th of the month`
- **CTA Button:** `Enroll via UST Employee ID`

---

### G. Enrollment Modal Copy (`EnrollModal.jsx`)

- **Modal Title:** `ACTIVATE UST PAYROLL PASS`
- **Modal Subtitle:** `Enter your UST details below. ₹700/month will be deducted from your upcoming monthly salary.`
- **Checkbox Label:** `I authorize UST Payroll to deduct ₹700/month from my monthly salary for campus gym & swimming pool access.`
- **Submit Button:** `Confirm ₹700/mo Payroll Enrollment`

---

### H. Footer (`Footer.jsx`)

- **Left Text:** `UST FIT • Campus Recreation & Aquatic Center`
- **Center Text:** `Open Mon–Sat: 6:00 AM – 10:00 PM • Sunday: 7:00 AM – 2:00 PM`
- **Right Text:** `Wellness Desk: campus-wellness@ust.com`
