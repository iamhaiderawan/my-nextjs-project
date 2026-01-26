// utils/bidValidation.ts
// Pure validation functions for bid form

/**
 * Validates if bid amount meets minimum requirement
 * @param amount - The bid amount to validate
 * @param minBid - Minimum required bid
 * @returns error message or null if valid
 */
export const validateBidAmount = (
  amount: number | string,
  minBid: number
): string | null => {
  // Check if amount is empty
  if (!amount || amount === '') {
    return 'Bid amount is required';
  }

  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;

  // Check if it's a valid number
  if (isNaN(numAmount)) {
    return 'Please enter a valid number';
  }

  // Check if less than minimum
  if (numAmount < minBid) {
    return `Bid must be at least PKR ${minBid.toLocaleString()}`;
  }

  // Check if divisible by 100 (based on old system rules)
  if (numAmount % 100 !== 0) {
    return 'Bid amount must be divisible by 100 (e.g., 500, 600, 1000)';
  }

  return null; // Valid
};

/**
 * Validates if a user/bidder is selected
 * @param userId - The selected user ID
 * @returns error message or null if valid
 */
export const validateUserSelection = (userId: string): string | null => {
  if (!userId || userId === '') {
    return 'Please select a bidder';
  }
  return null; // Valid
};

/**
 * Validates the entire bid form
 * @param userId - Selected user ID
 * @param amount - Bid amount
 * @param minBid - Minimum required bid
 * @returns object with validation errors or null if all valid
 */
export const validateBidForm = (
  userId: string,
  amount: number | string,
  minBid: number
): { userId: string | null; amount: string | null } => {
  return {
    userId: validateUserSelection(userId),
    amount: validateBidAmount(amount, minBid),
  };
};

/**
 * Format currency for display
 * @param amount - Amount to format
 * @returns formatted string (e.g., "PKR 2,500")
 */
export const formatCurrency = (amount: number): string => {
  return `PKR ${amount.toLocaleString()}`;
};
