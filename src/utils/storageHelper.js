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
