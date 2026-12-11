// Small mouse helpers shared by cards. They write CSS variables straight onto
// the element, so moving the cursor never triggers a React re-render.

// Move the glowing spotlight to wherever the cursor is inside the card
export const updateSpotlight = (e) => {
  const card = e.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--spot-x", `${e.clientX - bounds.left}px`);
  card.style.setProperty("--spot-y", `${e.clientY - bounds.top}px`);
};

