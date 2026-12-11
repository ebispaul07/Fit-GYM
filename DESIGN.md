# DESIGN.md — Visual, Typography & Animation Guidelines

## 1. Visual Direction & Inspiration

- **Aesthetic Inspiration:** High-craft dark-mode landing pages from **Landing.love** combined with clean anatomical exercise cards inspired by **GymVisual**.
- **Mood:** Sleek, athletic, energetic, and high-trust corporate wellness. Deep obsidian dark backgrounds paired with vibrant **Gym Orange** and **Pool Aqua Cyan** highlights.

---

## 2. Typography (Google Fonts Setup)

Add the following `<link>` tags inside `<head>` in `index.html`:

```html
<link rel="preconnect" href="https://googleapis.com" />
<link rel="preconnect" href="https://gstatic.com" crossorigin />
<link href="https://googleapis.com" rel="stylesheet" />
```

### Font Rules (`src/index.css`)

- **Headings / Numbers / Hero Display (`font-gym`):**
  ```css
  .font-gym {
    font-family: "Barlow Condensed", sans-serif;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }
  ```
- **Body / Forms / Corporate Payroll Text:**
  ```css
  body {
    font-family: "Plus Jakarta Sans", sans-serif;
    background-color: #0b0f19;
    color: #f8fafc;
  }
  ```

---

## 3. Color System

| Role                      | Hex Code                    | Tailwind Equivalent                 | Usage                                        |
| :------------------------ | :-------------------------- | :---------------------------------- | :------------------------------------------- |
| **Page Background**       | `#0B0F19`                   | `bg-[#0B0F19]`                      | Main page canvas                             |
| **Card Surface**          | `#131A2A`                   | `bg-[#131A2A]`                      | Facility cards, Exercise cards, Digital Pass |
| **Glass Surface**         | `rgba(19, 26, 42, 0.78)`    | `bg-slate-900/80 backdrop-blur-md`  | Sticky Header & Enroll Modal                 |
| **Gym Primary Accent**    | `#F97316`                   | `text-orange-500` / `bg-orange-500` | Strength training badges, primary CTAs       |
| **Pool Secondary Accent** | `#06B6D4`                   | `text-cyan-400` / `bg-cyan-500`     | Swimming pool cards, aqua highlights         |
| **Active Pass Green**     | `#10B981`                   | `text-emerald-400`                  | Active payroll deduction badge               |
| **Primary Text**          | `#F8FAFC`                   | `text-slate-50`                     | Headings and key metrics                     |
| **Muted Text**            | `#94A3B8`                   | `text-slate-400`                    | Descriptions, shift timings, footnotes       |
| **Card Border**           | `rgba(255, 255, 255, 0.08)` | `border border-white/10`            | Clean separation between dark cards          |

---

## 4. Verified High-Resolution Unsplash Images

Use these exact high-contrast athletic image URLs inside `src/data/gymData.js` and `Hero.jsx` (always layer a dark gradient `linear-gradient(to top, #0B0F19 15%, rgba(11,15,25,0.55) 100%)` over background photos so text stays 100% readable):

- **Hero Full-Screen Gym Background:**
  `https://unsplash.com`
- **Strength & Free Weights Zone:**
  `https://unsplash.com`
- **Cardio & Endurance Floor:**
  `https://unsplash.com`
- **Indoor Lap Swimming Pool (Primary):**
  `https://unsplash.com`
- **Swimming Pool Lanes / Recovery:**
  `https://unsplash.com`

### Exercise Guide Visuals (GymVisual Style)

For `ExerciseGuide.jsx`, pair crisp workout photos with an interactive **GymVisual-style Form Demonstration Panel**:

- **Barbell Deadlift / Lower Back:** `https://unsplash.com`
- **Dumbbell Rows / Posture Fix:** `https://unsplash.com`
- **Core Plank / Desk Stability:** `https://unsplash.com`
- **Kettlebell Swings / Hip Mobility:** `https://unsplash.com`
- **Pull-Ups / Upper Back Decompression:** `https://unsplash.com`
- **Freestyle Lap Swim / Full Body:** `https://unsplash.com`

_Interactive Form Cue Rule:_ When a user clicks **"View Form Cues"** on an exercise card, reveal a clean 3-step posture checklist + animated Framer Motion tempo indicator (`2s Eccentric • 1s Hold • 1s Push`) mimicking GymVisual's instructional clarity.

---

## 5. Animation Blueprint (Anime.js + Framer Motion)

Keep all animations smooth, lightweight, and easy to read in code:

### A. Anime.js (`import anime from 'animejs'`)

1. **Hero Entrance (`Hero.jsx` inside `useEffect`):**
   - Animate `.hero-animate` elements with `translateY: [30, 0]`, `opacity: [0, 1]`, `delay: anime.stagger(120)`, `easing: 'easeOutExpo'`, `duration: 900`.
2. **Animated Price & Stats Counter (`Hero.jsx` & `MembershipCard.jsx`):**
   - Animate `₹700` from `0` to `700` (`round: 1`, `duration: 1400`, `easing: 'easeOutCubic'`) on mount so the corporate perk stands out immediately.

### B. Framer Motion (`import { motion, AnimatePresence } from 'framer-motion'`)

1. **Card Hover Lift (`Facilities.jsx` & `ExerciseGuide.jsx`):**
   - Wrap cards in `<motion.div whileHover={{ y: -6, transition: { duration: 0.2 } }}>`.
2. **Pool Water Pulse Badge:**
   - Subtle ambient glow pulse on the `25m Heated Pool` badge (`animate={{ opacity: [0.75, 1, 0.75] }}`, `transition={{ repeat: Infinity, duration: 2.5 }}`).
3. **Enrollment Modal (`EnrollModal.jsx`):**
   - Use `<AnimatePresence>` with backdrop fade (`opacity: 0 -> 1`) and modal spring scale (`scale: 0.94 -> 1`).

---

## 6. Bootstrap + Tailwind Layout Rules

- Use Bootstrap's `container`, `row`, `g-4`, and `col-12 col-md-6 col-lg-4` for predictable multi-column grids.
- Use Tailwind CSS for all dark backgrounds (`bg-[#131A2A]`), rounded corners (`rounded-2xl`), padding (`p-4 p-md-5`), gradients (`bg-gradient-to-r from-orange-500 to-amber-500`), and hover border transitions (`hover:border-orange-500/50`).
