# ARCHITECTURE.md — Code Structure, Data Flow & `localStorage` Blueprint

## 1. System Overview

- **Architecture Style:** Simple, flat, component-based React SPA (Single Page Application) written in pure JavaScript (`.jsx` / `.js`).
- **State Strategy:** Top-down props from `src/App.jsx` paired with browser `localStorage` persistence. No Redux, no Context boilerplate, no backend API calls.

---

## 2. Exact Project Directory Tree

Claude Code MUST generate and maintain this exact folder layout:

```text
ust-gym-portal/
├── index.html                   # Includes Google Fonts (Barlow Condensed & Plus Jakarta Sans)
├── package.json                 # Dependencies: react, bootstrap, tailwindcss, animejs, framer-motion, lucide-react
├── CLAUDE.md                    # Master coding rules (rafce, arrow functions, human-readable)
├── PRD.md                       # Product features & user flows
├── DESIGN.md                    # Colors, Unsplash images, Anime.js & Framer Motion rules
├── CONTENT.md                   # Exact copy, headlines, exercises & pool timings
├── ARCHITECTURE.md              # This file (schema, props tree, helper blueprint)
└── src/
    ├── assets/
    │   └── images/              # Optional local fallback images
    ├── components/
    │   ├── Header/
    │   │   └── Header.jsx
    │   ├── Hero/
    │   │   └── Hero.jsx
    │   ├── Dashboard/
    │   │   └── Dashboard.jsx
    │   ├── Facilities/
    │   │   └── Facilities.jsx
    │   ├── ExerciseGuide/
    │   │   └── ExerciseGuide.jsx
    │   ├── MembershipCard/
    │   │   └── MembershipCard.jsx
    │   ├── EnrollModal/
    │   │   └── EnrollModal.jsx
    │   └── Footer/
    │       └── Footer.jsx
    ├── data/
    │   └── gymData.js           # Static arrays for facilities, exercises, and shift slots
    ├── utils/
    │   └── storageHelper.js     # Clean localStorage CRUD arrow functions
    ├── App.jsx                  # Root state container & section layout
    ├── index.css                # @tailwind directives + .font-gym helper class
    └── main.jsx                 # Entry point: imports Bootstrap first, then index.css
```

---

## 3. `localStorage` Schema & Helper (`src/utils/storageHelper.js`)

### Storage Key

```javascript
const STORAGE_KEY = "ust_campus_gym_member";
```

### Saved Employee JSON Object

```json
{
  "fullName": "Arjun Nair",
  "employeeId": "UST88412",
  "email": "arjun.nair@ust.com",
  "preferredSlot": "Evening Post-Work (5:00 PM – 9:30 PM)",
  "facilityType": "Gym + Pool Combo",
  "monthlyFee": 700,
  "payrollAuthorized": true,
  "joinedDate": "2026-11-27"
}
```

### Exact `src/utils/storageHelper.js` Implementation

```javascript
const STORAGE_KEY = "ust_campus_gym_member";

// Read saved UST employee membership from localStorage
export const getMemberData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error("Error reading membership from localStorage:", error);
    return null;
  }
};

// Save new or updated UST employee membership to localStorage
export const saveMemberData = (memberObj) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memberObj));
  } catch (error) {
    console.error("Error saving membership to localStorage:", error);
  }
};

// Remove membership when employee cancels/pauses
export const clearMemberData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error clearing membership from localStorage:", error);
  }
};
```

---

## 4. Component Hierarchy & Props Contract (`src/App.jsx`)

`App.jsx` manages only two pieces of state:

1. `const [member, setMember] = useState(null);` (loaded from `getMemberData()` inside `useEffect` on mount)
2. `const [isModalOpen, setIsModalOpen] = useState(false);`

### Exact Props Passed to Each Component

1. **`<Header />`**
   - `member` (`Object | null`) — displays either `"Join @ ₹700/mo"` or `"Active Pass • USTXXXXX"`
   - `onOpenModal` (`Function`) — opens `EnrollModal`
2. **`<Hero />`**
   - `member` (`Object | null`) — adjusts primary CTA text if already enrolled
   - `onOpenModal` (`Function`) — opens `EnrollModal`
3. **`<Dashboard />`** _(Rendered only when `member !== null`)_
   - `member` (`Object`) — renders employee ID pass, active slot, and ₹700 payroll status
   - `onUpdateSlot` (`Function`) — updates `preferredSlot` in state and `localStorage`
   - `onCancelMembership` (`Function`) — confirms cancellation and clears `localStorage`
4. **`<Facilities />`**
   - Self-contained component reading `facilitiesData` and `poolTimings` from `src/data/gymData.js`.
   - Uses local `useState('All')` for `All` / `Gym` / `Pool` filter tabs.
5. **`<ExerciseGuide />`**
   - Self-contained component reading `exercisesData` from `src/data/gymData.js`.
   - Uses local `useState(null)` to expand/collapse GymVisual-style form cues on individual cards.
6. **`<MembershipCard />`**
   - `member` (`Object | null`) — disables or updates CTA if employee already has an active pass
   - `onOpenModal` (`Function`) — opens `EnrollModal`
7. **`<EnrollModal />`**
   - `isOpen` (`Boolean`) — controls Framer Motion `AnimatePresence` visibility
   - `onClose` (`Function`) — closes modal
   - `onSaveMember` (`Function`) — receives validated form object, calls `saveMemberData()`, updates `member` state, and closes modal
8. **`<Footer />`**
   - Static presentational component with UST Campus Gym & Pool timings and support email.

---

## 5. CSS Import Order (`src/main.jsx`)

To prevent Bootstrap's reboot styles from overriding Tailwind utility classes, `src/main.jsx` MUST import CSS in this exact order:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

---

## 6. First-Run Terminal Setup Checklist

Before or during Claude Code execution, ensure the project dependencies are installed:

```bash
npm create vite@latest ust-gym-portal -- --template react
cd ust-gym-portal
npm install bootstrap tailwindcss @tailwindcss/vite animejs framer-motion lucide-react
```

_(Note: If using Tailwind v3 instead of `@tailwindcss/vite`, configure `tailwind.config.js` and `postcss.config.js` standardly so `bg-[#0B0F19]` and custom utilities compile cleanly.)_
