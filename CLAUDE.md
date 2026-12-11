# CLAUDE.md — Master System Instructions & Strict Coding Rules

## 1. Project Identity

- **Project Name:** UST Campus Fit & Aquatic Club (`FIT@UST`)
- **Location / Campus Context:** UST Campus (Trivandrum / Kochi / Bangalore IT Park Wellness Portal)
- **Purpose:** Internal corporate Gym & Swimming Pool portal exclusively for **UST IT Employees**.
- **Membership Pricing:** Flat **₹700/month**, auto-debited directly from the employee's monthly UST salary.
- **Included Access:** Unlimited Strength & Cardio Gym Floor + Temperature-Controlled Swimming Pool.

---

## 2. Mandatory Tech Stack (NO DEVIATIONS)

- **Language:** **JavaScript ONLY** (`.jsx` and `.js` files). **Strictly NO TypeScript** (`.ts` or `.tsx` files are forbidden).
- **Framework:** React (Vite).
- **CSS Frameworks (Hybrid Setup):**
  - **Bootstrap 5** (`bootstrap`) for responsive grid layouts (`container`, `row`, `col-*`), modals, badges, and form controls.
  - **Tailwind CSS** (`tailwindcss`) for modern dark-mode backgrounds, glassmorphism, spacing, gradients, and hover utilities.
- **Animations:**
  - **Anime.js** (`animejs`) for timeline sequences, staggered hero typography reveals, and smooth number counters (`₹700` fee, `25m` pool length, gym stats).
  - **Framer Motion** (`framer-motion`) for smooth card hover lifts, modal transitions (`AnimatePresence`), and subtle water-wave / pulse loops.
- **Icons:** `lucide-react` ONLY.
- **Database / Storage:** Browser `localStorage` ONLY. Do NOT install Firebase, Supabase, MongoDB, or create a backend server.

---

## 3. "Human-Written Code" Philosophy (CRITICAL STRICTNESS)

Write code as if a clean, thoughtful mid-level React developer wrote it by hand—so any developer on the team can open a file and understand it in 10 seconds:

1. **RAFCE Pattern Everywhere:** Every single React component MUST follow the exact `rafce` (React Arrow Function Component Export) structure:

   ```jsx
   import React from "react";

   const Header = ({ member, onOpenModal }) => {
     return <header>{/* JSX here */}</header>;
   };

   export default Header;
   ```

2. **Arrow Functions ONLY:** Always use arrow functions (`const handleSave = () => { ... }`). Never write `function myFunction()` or `export default function()`.
3. **No Over-Engineering:**
   - Do NOT create custom hooks (`useLocalStorage`, `useAnimation`, etc.) for simple logic. Keep `useState` and `useEffect` directly inside the component where they are easy to read.
   - Do NOT use Redux, Zustand, or Context API. Pass data cleanly from `App.jsx` down to children using standard **props**.
   - Avoid deeply nested ternary operators (`a ? b : c ? d : e`). Use clean `if/else` statements or simple `&&` checks.
4. **Clear, Descriptive Naming:** Use plain English variable names (`employeeId`, `isEnrollOpen`, `selectedSlot`, `monthlyDeduction`). Avoid single-letter variables like `e`, `x`, `d` (except standard `(e)` in `onChange={(e) => ...}`).
5. **Human Comments:** Add short, natural comments above major blocks explaining _what_ the code does (e.g., `// Check if UST employee is already registered in localStorage`).

---

## 4. Strict Folder & File Structure

Every component MUST have its own dedicated folder inside `src/components/`, and the file inside MUST match the folder name:

```text
src/
├── assets/
│   └── images/                  # Local fallback images if needed
├── components/
│   ├── Header/
│   │   └── Header.jsx           # Sticky navbar, UST FIT logo, nav links, Join/Pass CTA
│   ├── Hero/
│   │   └── Hero.jsx             # Full-screen gym/pool hero, Anime.js text & stats reveal
│   ├── Facilities/
│   │   └── Facilities.jsx       # Gym Floor & Swimming Pool tabs/cards
│   ├── ExerciseGuide/
│   │   └── ExerciseGuide.jsx    # GymVisual-style interactive workout cards for IT desk posture
│   ├── MembershipCard/
│   │   └── MembershipCard.jsx   # ₹700/month salary-deduction breakdown & CTA
│   ├── EnrollModal/
│   │   └── EnrollModal.jsx      # Payroll authorization form modal -> saves to localStorage
│   ├── Dashboard/
│   │   └── Dashboard.jsx        # Active UST Digital Gym & Pool Pass (shown when enrolled)
│   └── Footer/
│       └── Footer.jsx           # Campus wellness contact & timings
├── data/
│   └── gymData.js               # Static arrays for exercises, gym zones, and pool timings
├── utils/
│   └── storageHelper.js         # Simple localStorage get/save/clear arrow functions
├── App.jsx                      # Holds main state (member, isModalOpen) & passes props
├── index.css                    # Tailwind directives + custom gym font classes
└── main.jsx                     # Imports Bootstrap CSS & index.css, renders App
```

**Strict Enforcement Rules:**

- NEVER put two components inside one file.
- NEVER place `.jsx` files directly inside `src/components/` without their own named folder.
- Keep `src/data/gymData.js` separate from UI components so content is easy to update.

---

## 5. Typography & Visual Standards

- **Fonts (Loaded via Google Fonts in `index.html`):**
  - Display / Headings: `'Barlow Condensed', sans-serif` (Bold/ExtraBold, Uppercase, athletic gym aesthetic).
  - Body / UI: `'Plus Jakarta Sans', sans-serif` (Crisp readability for corporate payroll details).
- **Theme:** Dark Athletic Mode (`#0B0F19` background, `#131A2A` cards) with **Vibrant Orange (`#F97316`)** for Gym/Strength and **Electric Cyan (`#06B6D4`)** for Swimming Pool.
- **Images:** Use verified Unsplash gym & swimming pool URLs with dark gradient overlays so white text has high contrast. Never leave broken `<img>` tags or placeholder boxes.

---

## 6. Execution Workflow for Claude Code

When asked to build or update this project:

1. Always read `@PRD.md`, `@DESIGN.md`, `@CONTENT.md`, and `@ARCHITECTURE.md` before generating code.
2. Build one component folder at a time cleanly, ensuring imports match the exact folder paths.
3. Verify that `bootstrap/dist/css/bootstrap.min.css` is imported BEFORE `./index.css` in `src/main.jsx` so Tailwind utilities can override Bootstrap defaults cleanly when needed.
4. Double-check every file before finishing to confirm:
   - Zero TypeScript syntax.
   - 100% `rafce` arrow-function components.
   - Working `localStorage` persistence for the ₹700/month UST payroll enrollment.
