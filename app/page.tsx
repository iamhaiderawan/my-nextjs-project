// app/bid-demo/page.tsx
'use client';

import { useState } from 'react';
import BidForm, { BidData } from '@/src/components/BdForm';

export default function BidDemoPage() {
  // State to store submitted bids (for demonstration)
  const [submittedBids, setSubmittedBids] = useState<BidData[]>([]);

  /**
   * Handle when a bid is successfully submitted
   */
  const handleBidSubmit = (bidData: BidData) => {
    console.log('Bid received in parent component:', bidData);

    // Add to the list of submitted bids
    setSubmittedBids((prev) => [...prev, bidData]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 flex flex-col">
      <div className="max-w-6xl mx-auto flex-grow">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🔨 Live Auction Bidding System
          </h1>
          <p className="text-gray-600 text-lg">
            Pakistan Airports Authority - Lost & Found Auction
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side: Bid Form */}
          <div>
            <BidForm
              minBid={500}
              lotName="Smart Watch (Zero Luna)"
              onBidSubmit={handleBidSubmit}
            />
          </div>

          {/* Right Side: Submitted Bids History & Validation Rules */}
          <div className="space-y-6">
            {/* Submitted Bids History */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                📊 Submitted Bids History
              </h3>

              {submittedBids.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <svg
                    className="w-16 h-16 mx-auto mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <p className="text-lg">No bids yet</p>
                  <p className="text-sm">Place a bid to see it here!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {submittedBids.map((bid, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-800">
                          Bid #{submittedBids.length - index}
                        </span>
                        <span className="text-xs text-gray-500">
                          {bid.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-gray-600">Bidder:</span>
                          <p className="font-medium text-gray-800">
                            {bid.userId}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-600">Amount:</span>
                          <p className="font-medium text-green-600">
                            PKR {bid.amount.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Validation Rules */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                🛡️ Validation Rules
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Bidder must be selected</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Amount must be greater than minimum bid</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Amount must be divisible by 100</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Amount must be a valid number</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-500 mr-2">•</span>
                  <span>Real-time validation on input change</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer with Copyright */}
      <footer className="mt-12 pt-8 border-t border-gray-300">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-3">
            <p className="text-gray-700 font-semibold text-lg">
              Pakistan Airports Authority
            </p>
            <p className="text-gray-600 text-sm">
              Civil Aviation Authority Complex, Jinnah International Airport
            </p>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Pakistan Airports Authority. All rights
            reserved.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Lost & Found Auction Management System
          </p>
        </div>
      </footer>
    </div>
  );
}
