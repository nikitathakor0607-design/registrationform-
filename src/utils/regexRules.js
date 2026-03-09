export const REGEX = {
  // Letters and spaces only, 3 to 50 characters
  NAME: /^[a-zA-Z\s]{3,50}$/,
  
  // Standard email format
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  
  // Starts with 6-9 and exactly 10 digits total (Indian Standard)
  PHONE: /^[6-9]\d{9}$/,
  
  // Date format (YYYY-MM-DD) - basic check
  DATE: /^\d{4}-\d{2}-\d{2}$/,
  
  // Zip/Postal Code (6 digits)
  POSTAL: /^\d{6}$/
};