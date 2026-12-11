// All static content for the Fit@UST portal lives here.
// Edit copy, slots, or exercises in this file without touching component logic.

// Small helper so every Unsplash image is requested with the same quality settings
const unsplash = (photoId, width = 1200) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=75`;

export const heroImage = unsplash("1534438327276-14e5300c3a48", 2000);
export const membershipImage = unsplash("1593079831268-3381b0db4a77", 1600);

// Shared overlay so white text always stays readable on top of photos
export const imageOverlay =
  "linear-gradient(to top, #0B0F19 15%, rgba(11,15,25,0.55) 100%)";

// Hero animated stats strip
export const heroStats = [
  { id: "fee", prefix: "₹", from: 0, to: 700, suffix: "", label: "Flat Monthly Payroll Deduction" },
  { id: "pool", prefix: "", from: 0, to: 25, suffix: "m", label: "Temperature-Controlled Pool" },
  { id: "hours", prefix: "", from: 0, to: 6, suffix: " AM – 10 PM", label: "Shift-Friendly Open Hours" },
  { id: "joining", prefix: "₹", from: 500, to: 0, suffix: "", label: "Registration or Hidden Fees" },
];

// Scrolling ticker phrases under the hero
export const tickerPhrases = [
  "Debug your posture",
  "Recharge after sprint releases",
  "Zero-friction payroll pass",
  "25m heated lap pool",
  "Lift before stand-up",
  "₹700 covers gym + pool",
];

export const facilityFilters = [
  { id: "All", label: "All Access" },
  { id: "Gym", label: "Strength & Cardio Gym" },
  { id: "Pool", label: "Swimming Pool" },
];

export const facilitiesData = [
  {
    id: 1,
    title: "Strength & Powerlifting Zone",
    category: "Gym",
    description:
      "Olympic squat racks, calibrated competition plates, benches, and dumbbells up to 40 kg.",
    tag: "Certified Floor Trainers",
    image: unsplash("1517836357463-d25dfeac3438"),
    highlights: ["Olympic Racks", "2.5–40 kg Dumbbells", "Mobility Corner"],
  },
  {
    id: 2,
    title: "Cardio & Endurance Deck",
    category: "Gym",
    description:
      "Shock-absorbing treadmills, Concept2 rowing ergometers, air bikes, and stair climbers.",
    tag: "Heart-Rate Synced",
    image: unsplash("1571902943202-507ec2618e8f"),
    highlights: ["Treadmills", "Rowing Ergs", "Air Bikes"],
  },
  {
    id: 3,
    title: "25m Indoor Lap Swimming Pool",
    category: "Pool",
    description:
      "4-lane ozone-treated crystal-clear pool maintained at an optimal temperature year-round.",
    tag: "Lifeguard On Duty",
    image: unsplash("1560090995-01632a28895b"),
    highlights: ["4 Lanes", "Heated Water", "Certified Lifeguards"],
  },
  {
    id: 4,
    title: "Aquatics Locker & Rain Showers",
    category: "Pool",
    description:
      "RFID smart lockers, heated rain showers, swimsuit dryers, and dedicated women-only swim hours.",
    tag: "Hygiene Certified",
    image: unsplash("1519315901367-f34ff9154487"),
    highlights: ["RFID Lockers", "Rain Showers", "Suit Dryers"],
  },
];

export const poolTimings = [
  { id: "morning", label: "Morning Swim", time: "6:00 AM – 9:30 AM", note: "All Employees" },
  { id: "women", label: "Women-Exclusive Hour", time: "4:00 PM – 5:00 PM", note: "Daily" },
  { id: "evening", label: "Evening Lap Swim", time: "5:00 PM – 9:30 PM", note: "All Employees" },
];

export const poolNote =
  "Swim cap & nylon/lycra swimwear mandatory. Shower before entering the deck.";

export const muscleFilters = ["All", "Back & Posture", "Core", "Full Body"];

// Tempo steps are split into seconds so the animated tempo bar can size each segment
export const exercisesData = [
  {
    id: 1,
    name: "Chest-Supported Dumbbell Row",
    target: "Upper Back & Posture",
    group: "Back & Posture",
    setsReps: "3 Sets × 12 Reps",
    tempo: "2s Lower • 1s Squeeze • 1s Lift",
    tempoSteps: [
      { label: "Lower", seconds: 2 },
      { label: "Squeeze", seconds: 1 },
      { label: "Lift", seconds: 1 },
    ],
    cues: [
      "Keep chest glued to incline bench",
      "Pull elbows toward hips",
      "Avoid shrugging shoulders",
    ],
    image: unsplash("1583454110551-21f2fa2afe61", 900),
  },
  {
    id: 2,
    name: "Trap-Bar / Barbell Deadlift",
    target: "Lower Back & Glutes",
    group: "Back & Posture",
    setsReps: "4 Sets × 8 Reps",
    tempo: "2s Descent • 0s Floor • 1s Drive",
    tempoSteps: [
      { label: "Descent", seconds: 2 },
      { label: "Floor", seconds: 0.4 },
      { label: "Drive", seconds: 1 },
    ],
    cues: [
      "Brace core like taking a punch",
      "Push floor away with heels",
      "Keep spine neutral",
    ],
    image: unsplash("1605296867304-46d5465a13f1", 900),
  },
  {
    id: 3,
    name: "RKC Hardstyle Forearm Plank",
    target: "Deep Core & Spine",
    group: "Core",
    setsReps: "3 Sets × 45 Sec",
    tempo: "Steady Isometric Tension",
    tempoSteps: [{ label: "Hold", seconds: 4 }],
    cues: [
      "Tuck pelvis slightly under",
      "Squeeze glutes hard",
      "Pull elbows toward toes — keep breathing",
    ],
    image: unsplash("1566241142559-40e1dab266c6", 900),
  },
  {
    id: 4,
    name: "Kettlebell Hip-Hinge Swing",
    target: "Hip Flexors & Conditioning",
    group: "Core",
    setsReps: "4 Sets × 15 Reps",
    tempo: "Explosive Hip Snap",
    tempoSteps: [
      { label: "Hinge", seconds: 1 },
      { label: "Snap", seconds: 0.5 },
      { label: "Float", seconds: 0.8 },
    ],
    cues: [
      "Hinge at hips rather than squatting",
      "Snap hips forward explosively",
      "Float bell to chest height",
    ],
    image: unsplash("1517963879433-6ad2b056d712", 900),
  },
  {
    id: 5,
    name: "Scapular Pull-Ups & Dead Hang",
    target: "Shoulder Decompression",
    group: "Back & Posture",
    setsReps: "3 Sets × 10 Reps",
    tempo: "2s Hold at Top",
    tempoSteps: [
      { label: "Pull", seconds: 1 },
      { label: "Hold", seconds: 2 },
      { label: "Release", seconds: 1 },
    ],
    cues: [
      "Hang with straight arms to decompress spine",
      "Depress shoulder blades away from ears",
      "Pause 2 seconds at the top",
    ],
    image: unsplash("1541534741688-6078c6bfb5c5", 900),
  },
  {
    id: 6,
    name: "200m Freestyle Recovery Swim",
    target: "Full Body & Lung Capacity",
    group: "Full Body",
    setsReps: "4 Laps × 50m",
    tempo: "Smooth 3-Stroke Bilateral Breathing",
    tempoSteps: [
      { label: "Stroke", seconds: 1 },
      { label: "Stroke", seconds: 1 },
      { label: "Stroke", seconds: 1 },
      { label: "Breathe", seconds: 1 },
    ],
    cues: [
      "Keep eyes looking down at pool floor",
      "Rotate hips with each stroke",
      "Exhale steadily underwater",
    ],
    image: unsplash("1530549387789-4c1017266635", 900),
    isPool: true,
  },
];

export const shiftSlots = [
  "Morning Shift (6:00 AM – 9:00 AM)",
  "Lunch Break (12:00 PM – 2:00 PM)",
  "Evening Post-Work (5:00 PM – 9:30 PM)",
];

export const facilityOptions = [
  { value: "Gym + Pool Combo", label: "Gym + Pool Combo", note: "Recommended" },
  { value: "Gym Floor Only", label: "Gym Floor Only", note: "₹700/mo" },
  { value: "Swimming Pool Only", label: "Swimming Pool Only", note: "₹700/mo" },
];

export const membershipPerks = [
  "Unlimited access to Strength, Cardio & Mobility Zones",
  "Full access to the 25m Indoor Swimming Pool & Lockers",
  "Free monthly InBody body-composition scan",
  "Flexible shift switching (Morning, Lunch, or Evening)",
  "Cancel or pause anytime before the 20th of the month",
];

export const navLinks = [
  { href: "#facilities", label: "Facilities" },
  { href: "#pool", label: "Swimming Pool" },
  { href: "#workouts", label: "Desk Workouts" },
  { href: "#membership", label: "₹700 Plan" },
];
