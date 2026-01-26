# BidForm Component Documentation

## 📦 Overview

A React component for placing bids in an auction system. Built with TypeScript, React hooks (useState), and Tailwind CSS.

**Created for**: Wednesday Task - Bidding UI with Forms & State

---

## 📂 Files Structure

```
my-nextjs-project/src/
├── components/
│   └── BdForm.tsx          # Main bid form component
├── utils/
│   └── bidValidation.ts     # Validation utility functions
└── app/
    └── bid-demo/
        └── page.tsx         # Demo/example page
```

---

## 🚀 Quick Start

### 1. Basic Usage

```tsx
import BidForm from '@/src/components/BdForm';

export default function AuctionPage() {
  return <BidForm />;
}
```

### 2. With Props

```tsx
import BidForm from '@/src/components/BdForm';

export default function AuctionPage() {
  const handleBidSubmit = (bidData) => {
    console.log('Bid placed:', bidData);
    // Add your custom logic here
  };

  return (
    <BidForm
      minBid={1000}
      lotName="Vintage Watch Collection"
      onBidSubmit={handleBidSubmit}
    />
  );
}
```

---

## 📋 Props

| Prop          | Type                      | Default         | Required | Description                             |
| ------------- | ------------------------- | --------------- | -------- | --------------------------------------- |
| `minBid`      | `number`                  | `500`           | No       | Minimum bid amount in PKR               |
| `lotName`     | `string`                  | `"Current Lot"` | No       | Name of the auction lot/item            |
| `onBidSubmit` | `(data: BidData) => void` | `undefined`     | No       | Callback function when bid is submitted |

### BidData Type

```typescript
interface BidData {
  userId: string; // Selected bidder ID (e.g., "PAA-001")
  amount: number; // Bid amount in PKR
  timestamp: Date; // When the bid was placed
}
```

---

## ✅ Features

### Form Fields

- **User Selection**: Dropdown with 5 test bidders (PAA-001 to PAA-005)
- **Bid Amount**: Number input with step of 100

### Validation Rules

1. ✓ Bidder must be selected
2. ✓ Amount must be ≥ minimum bid
3. ✓ Amount must be divisible by 100
4. ✓ Amount must be a valid number
5. ✓ Real-time error messages

### User Experience

- Real-time validation as user types
- Clear error messages under each field
- Success/error feedback after submission
- Form auto-resets after successful bid
- Loading state during submission
- Disabled button during processing

---

## 🔧 Validation Utilities

### Available Functions (from `src/utils/bidValidation.ts`)

```typescript
// Validate bid amount
validateBidAmount(amount: number | string, minBid: number): string | null

// Validate user selection
validateUserSelection(userId: string): string | null

// Validate entire form
validateBidForm(userId: string, amount: number | string, minBid: number)

// Format currency for display
formatCurrency(amount: number): string
```

### Example Usage

```typescript
import { validateBidAmount, formatCurrency } from '@/src/utils/bidValidation';

const error = validateBidAmount(1500, 500);
console.log(error); // null (valid)

const formatted = formatCurrency(2500);
console.log(formatted); // "PKR 2,500"
```

---

## 🎨 Styling

### Tailwind CSS Classes Used

The component uses Tailwind CSS v4 for styling:

- Responsive design (mobile-first)
- Focus states for accessibility
- Hover effects on buttons
- Conditional styling based on validation state
- Error/success message styling

### Customization

You can customize the component by:

1. Modifying Tailwind classes in `BdForm.tsx`
2. Updating colors in `tailwind.config.js`
3. Adding custom CSS in `styles/` folder

---

## 🧪 Testing the Component

### Run the Demo Page

```bash
npm run dev
```

Then visit: `http://localhost:3000/bid-demo`

### Test Cases

1. **Valid Bid**:
   - Select a bidder
   - Enter 1000
   - Click "PLACE BID"
   - Should show success message

2. **Invalid Amount (too low)**:
   - Select a bidder
   - Enter 100 (less than minimum)
   - Should show error: "Bid must be at least PKR 500"

3. **Invalid Amount (not divisible by 100)**:
   - Select a bidder
   - Enter 550
   - Should show error: "Bid amount must be divisible by 100"

4. **No Bidder Selected**:
   - Leave bidder dropdown empty
   - Enter valid amount
   - Should show error: "Please select a bidder"

---

## 📊 State Management

The component uses React's `useState` hook for:

```typescript
// Form input values
const [userId, setUserId] = useState<string>('');
const [amount, setAmount] = useState<string>('');

// Validation errors
const [errors, setErrors] = useState({
  userId: null,
  amount: null,
});

// Submission feedback
const [submitStatus, setSubmitStatus] = useState({
  type: null,
  message: '',
});

// Loading state
const [isSubmitting, setIsSubmitting] = useState(false);
```

---

## 🔄 Flow Diagram

```
User fills form
    ↓
onChange events trigger
    ↓
Clear previous errors
    ↓
User clicks "PLACE BID"
    ↓
Validate all fields
    ↓
  Valid?  ──No──→ Show errors
    ↓
   Yes
    ↓
Set loading state
    ↓
Call onBidSubmit callback
    ↓
Show success message
    ↓
Reset form
```

---

## 🚧 Future Enhancements

Potential improvements for production:

1. **API Integration**:
   - Replace setTimeout with actual API call
   - Handle network errors
   - Add retry logic

2. **Real-time Updates**:
   - WebSocket connection
   - Show other users' bids live
   - Update minimum bid dynamically

3. **Enhanced Validation**:
   - Check bid against current highest bid
   - Add maximum bid limit
   - Prevent duplicate bids

4. **Better UX**:
   - Add loading spinner
   - Animated transitions
   - Bid history inside form
   - Confirmation dialog

5. **Accessibility**:
   - ARIA labels
   - Keyboard navigation
   - Screen reader support

---

## 🐛 Troubleshooting

### Common Issues

**1. Validation not working?**

- Check if `utils/bidValidation.ts` is created
- Ensure import path is correct (`@/utils/bidValidation`)

**2. Styles not applying?**

- Verify Tailwind CSS is configured
- Check `tailwind.config.js` and `globals.css`
- Run `npm run dev` to rebuild

**3. Component not rendering?**

- Make sure it's a Client Component (`'use client'` at top)
- Check browser console for errors
- Verify all imports are correct

**4. Demo page not found?**

- Create `app/bid-demo/page.tsx`
- Restart dev server
- Visit `/bid-demo` route

---

## 📚 Learning Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Next.js App Router](https://nextjs.org/docs/app)

---

## ✅ Deliverable Checklist

- [x] Bid form component created
- [x] User selection dropdown
- [x] Amount input with validation
- [x] Client-side validation (custom)
- [x] React hooks (useState)
- [x] Controlled form
- [x] TypeScript types
- [x] Tailwind CSS styling
- [x] Demo/example page
- [x] Documentation (this file)

---

**Created**: Wednesday Task  
**Author**: Your Name  
**Last Updated**: [Current Date]
