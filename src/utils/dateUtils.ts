/**
 * Format a date to YYYY-MM-DD string
 * @param date - The date to format
 * @returns Formatted date string
 */
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Format a date for display (e.g., "Aug 4")
 * @param date - The date to format
 * @returns Formatted display string
 */
export const formatDisplayDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });
};

/**
 * Format a date for compact display (e.g., "4")
 * @param date - The date to format
 * @returns Formatted compact string
 */
export const formatCompactDate = (date: Date): string => {
  return date.getDate().toString();
};

/**
 * Get all days in a month
 * @param date - The date representing the month
 * @returns Array of dates for all days in the month
 */
export const getDaysInMonth = (date: Date): Date[] => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days: Date[] = [];

  for (let day = 1; day <= lastDay.getDate(); day++) {
    days.push(new Date(year, month, day));
  }

  return days;
};

/**
 * Get 7 days starting from a given date (for week view)
 * @param startDate - The starting date
 * @returns Array of 7 dates
 */
export const getWeekDays = (startDate: Date): Date[] => {
  const days: Date[] = [];
  const start = new Date(startDate);
  
  // Adjust to start of week (Monday)
  // getDay() returns 0 for Sunday, 1 for Monday, etc.
  // We want Monday (1) to be the first day, so we adjust accordingly
  const dayOfWeek = start.getDay();
  const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek; // If Sunday (0), go back 6 days to Monday
  start.setDate(start.getDate() + daysToMonday);
  
  // Reset time to avoid timezone issues
  start.setHours(0, 0, 0, 0);

  for (let i = 0; i < 7; i++) {
    const day = new Date(start);
    day.setDate(start.getDate() + i);
    days.push(day);
  }

  return days;
};

/**
 * Add or subtract months from a date
 * @param date - The base date
 * @param months - Number of months to add (positive) or subtract (negative)
 * @returns New date with months added/subtracted
 */
export const addMonths = (date: Date, months: number): Date => {
  const result = new Date(date);
  result.setMonth(result.getMonth() + months);
  return result;
};

/**
 * Get the month name and year (e.g., "August 2024")
 * @param date - The date to get month name for
 * @returns Formatted month and year string
 */
export const getMonthName = (date: Date): string => {
  return date.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric' 
  });
};

/**
 * Check if a date is today
 * @param date - The date to check
 * @returns True if the date is today
 */
export const isToday = (date: Date): boolean => {
  if (typeof window === 'undefined') {
    // Server-side: always return false to avoid hydration mismatch
    return false;
  }
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Check if a date is in the past
 * @param date - The date to check
 * @returns True if the date is in the past
 */
export const isPastDate = (date: Date): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  return checkDate < today;
};

/**
 * Get the start of the week for a given date
 * @param date - The date to get week start for
 * @returns Date representing the start of the week (Sunday)
 */
export const getWeekStart = (date: Date): Date => {
  const result = new Date(date);
  const dayOfWeek = result.getDay();
  result.setDate(result.getDate() - dayOfWeek);
  result.setHours(0, 0, 0, 0);
  return result;
};

/**
 * Get the end of the week for a given date
 * @param date - The date to get week end for
 * @returns Date representing the end of the week (Saturday)
 */
export const getWeekEnd = (date: Date): Date => {
  const result = new Date(date);
  const dayOfWeek = result.getDay();
  result.setDate(result.getDate() + (6 - dayOfWeek));
  result.setHours(23, 59, 59, 999);
  return result;
};

/**
 * Get the start of the month for a given date
 * @param date - The date to get month start for
 * @returns Date representing the start of the month
 */
export const getMonthStart = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

/**
 * Get the end of the month for a given date
 * @param date - The date to get month end for
 * @returns Date representing the end of the month
 */
export const getMonthEnd = (date: Date): Date => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
};

/**
 * Check if two dates are the same day
 * @param date1 - First date
 * @param date2 - Second date
 * @returns True if both dates are the same day
 */
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
};

/**
 * Get the number of days between two dates
 * @param startDate - Start date
 * @param endDate - End date
 * @returns Number of days between the dates
 */
export const getDaysBetween = (startDate: Date, endDate: Date): number => {
  const timeDiff = endDate.getTime() - startDate.getTime();
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
};

/**
 * Create a date from a YYYY-MM-DD string
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns Date object
 */
export const createDateFromString = (dateString: string): Date => {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};
