export const validateEmail = (email) => {
  if (!email) return false;
  // simple regex for email validation
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isRequired = (val) => val !== null && val !== undefined && String(val).trim() !== '';
