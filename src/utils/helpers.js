// src/utils/helpers.js
// ─────────────────────────────────────────────────────────────────────────────
// Shared utility functions used across multiple components.
// ─────────────────────────────────────────────────────────────────────────────

// Format a JS Date into a readable time string (e.g. "3:45 PM")
export const formatTime = (date) => {
  if (!date) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

// Format a JS Date into a short date string (e.g. "Mar 21")
export const formatDate = (date) => {
  if (!date) return "";
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
};

// Check if two Date objects fall on different calendar days.
// Used to render date separators in the message list.
export const isDifferentDay = (date1, date2) => {
  if (!date1 || !date2) return false;
  return (
    date1.getFullYear() !== date2.getFullYear() ||
    date1.getMonth() !== date2.getMonth() ||
    date1.getDate() !== date2.getDate()
  );
};

// Generate initials from a display name (e.g. "John Doe" → "JD")
export const getInitials = (name = "") => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Deterministic color from a string (for avatar backgrounds)
export const getAvatarColor = (str = "") => {
  const colors = [
    "#E63946", "#457B9D", "#2A9D8F", "#E9C46A",
    "#F4A261", "#264653", "#A8DADC", "#6D6875",
  ];
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

// Validate email format
export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Image file validation (type + size ≤ 5 MB)
export const isValidImageFile = (file) => {
  const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
  const maxSize = 5 * 1024 * 1024; // 5 MB
  if (!validTypes.includes(file.type)) return { valid: false, error: "Only JPG, PNG, GIF, or WEBP images are allowed." };
  if (file.size > maxSize) return { valid: false, error: "Image must be smaller than 5 MB." };
  return { valid: true };
};