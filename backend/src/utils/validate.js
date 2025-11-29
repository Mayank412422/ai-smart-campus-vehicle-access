export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidPassword = (password) => {
  return typeof password === "string" && password.length >= 6;
};

export const cleanPlateNumber = (text) => {
  if (!text) return "";
  const upper = text.toUpperCase();
  const cleaned = upper.replace(/[^A-Z0-9]/g, "");
  return cleaned;
};
