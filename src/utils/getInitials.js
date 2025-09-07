// src/utils/getInitials.js

/**
 * Generate initials from first, middle, and last name
 * @param {string} firstName
 * @param {string} lastName
 * @param {string} [middleName]
 * @returns {string} Initials (e.g., "JRD")
 */
export const getInitials = (firstName, lastName, middleName = "") => {
  if (!firstName || !lastName) return "?";

  const first = firstName.trim()[0].toUpperCase();
  const last = lastName.trim()[0].toUpperCase();
  const middle = middleName?.trim()[0]?.toUpperCase() || "";

  return `${first}${middle}${last}`;
};

/**
 * Generate consistent color based on user's name
 * @param {string} firstName
 * @param {string} lastName
 * @returns {string} Hex color
 */
export const getInitialsColor = (firstName, lastName) => {
  if (!firstName || !lastName) return "#9ca3af";

  const seed = (firstName + lastName).toUpperCase();
  const colors = [
    "#2563eb", // blue
    "#16a34a", // green
    "#c2410c", // orange
    "#9333ea", // purple
    "#be123c", // rose
    "#1e40af", // dark blue
    "#ea580c", // amber
    "#7c2d12", // red-orange
  ];

  let sum = 0;
  for (let i = 0; i < seed.length; i++) {
    sum += seed.charCodeAt(i);
  }
  return colors[sum % colors.length];
};