// components/BdForm.tsx
'use client';

import { useState, FormEvent } from 'react';
import { validateBidForm, formatCurrency } from '@/src/utils/bidValidation';

// Define the test users (bidders)
const TEST_BIDDERS = [
  { id: 'PAA-001', name: 'Bidder PAA-001' },
  { id: 'PAA-002', name: 'Bidder PAA-002' },
  { id: 'PAA-003', name: 'Bidder PAA-003' },
  { id: 'PAA-004', name: 'Bidder PAA-004' },
  { id: 'PAA-005', name: 'Bidder PAA-005' },
];

// Define the props for BidForm component
interface BidFormProps {
  minBid?: number; // Optional, defaults to 500
  lotName?: string; // Optional lot name to display
  onBidSubmit?: (data: BidData) => void; // Callback when bid is placed
}

// Define the bid data structure
export interface BidData {
  userId: string;
  amount: number;
  timestamp: Date;
}

export default function BidForm({
  minBid = 500,
  lotName = 'Current Lot',
  onBidSubmit,
}: BidFormProps) {
  // State for form inputs
  const [userId, setUserId] = useState<string>('');
  const [amount, setAmount] = useState<string>('');

  // State for validation errors
  const [errors, setErrors] = useState<{
    userId: string | null;
    amount: string | null;
  }>({
    userId: null,
    amount: null,
  });

  // State for submission feedback
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({
    type: null,
    message: '',
  });

  // State for loading/disabled button
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle form submission
   */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent page reload

    // Reset previous messages
    setSubmitStatus({ type: null, message: '' });

    // Validate form
    const validationErrors = validateBidForm(userId, amount, minBid);
    setErrors(validationErrors);

    // Check if there are any errors
    const hasErrors = Object.values(validationErrors).some(
      (error) => error !== null
    );

    if (hasErrors) {
      return; // Stop submission if validation fails
    }

    // If valid, process the bid
    setIsSubmitting(true);

    // Simulate API call delay (remove this in production)
    setTimeout(() => {
      const bidData: BidData = {
        userId,
        amount: parseFloat(amount),
        timestamp: new Date(),
      };

      // Log to console (for testing)
      console.log('✅ Bid placed successfully:', bidData);

      // Call parent callback if provided
      if (onBidSubmit) {
        onBidSubmit(bidData);
      }

      // Show success message
      setSubmitStatus({
        type: 'success',
        message: `Bid of ${formatCurrency(parseFloat(amount))} placed successfully!`,
      });

      // Reset form after successful submission
      setUserId('');
      setAmount('');
      setErrors({ userId: null, amount: null });
      setIsSubmitting(false);
    }, 500);
  };

  /**
   * Handle real-time validation when user types
   */
  const handleAmountChange = (value: string) => {
    setAmount(value);
    // Clear error when user starts typing
    if (errors.amount) {
      setErrors({ ...errors, amount: null });
    }
  };

  const handleUserChange = (value: string) => {
    setUserId(value);
    // Clear error when user selects
    if (errors.userId) {
      setErrors({ ...errors, userId: null });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Place Your Bid
        </h2>
        <p className="text-sm text-gray-600">
          Lot: <span className="font-semibold">{lotName}</span>
        </p>
        <p className="text-sm text-gray-600">
          Minimum Bid:{' '}
          <span className="font-semibold text-green-600">
            {formatCurrency(minBid)}
          </span>
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* User/Bidder Selection */}
        <div>
          <label
            htmlFor="userId"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Select Bidder <span className="text-red-500">*</span>
          </label>
          <select
            id="userId"
            value={userId}
            onChange={(e) => handleUserChange(e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              errors.userId
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500'
            }`}
          >
            <option value="">-- Select a Bidder --</option>
            {TEST_BIDDERS.map((bidder) => (
              <option key={bidder.id} value={bidder.id}>
                {bidder.name}
              </option>
            ))}
          </select>
          {errors.userId && (
            <p className="mt-1 text-sm text-red-600">{errors.userId}</p>
          )}
        </div>

        {/* Bid Amount Input */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Bid Amount (PKR) <span className="text-red-500">*</span>
          </label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            placeholder="e.g., 500, 1000, 2500"
            step="100"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              errors.amount
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500'
            }`}
          />
          {errors.amount && (
            <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            💡 Tip: Amount must be divisible by 100
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
            isSubmitting
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
          }`}
        >
          {isSubmitting ? 'Placing Bid...' : 'PLACE BID'}
        </button>

        {/* Success/Error Message */}
        {submitStatus.type && (
          <div
            className={`p-4 rounded-lg ${
              submitStatus.type === 'success'
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            <p className="text-sm font-medium">
              {submitStatus.type === 'success' ? '✅ Success!' : '❌ Error'}
            </p>
            <p className="text-sm mt-1">{submitStatus.message}</p>
          </div>
        )}
      </form>
    </div>
  );
}
