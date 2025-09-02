# Jane Austen Potato

A vehicle for the best pastime ever, making fun of Mr. Collins and his Patroness: Lady Catherine de Bourgh.  
Nominally an exercise in TypeScript, Bulma, Claude Code, Austen lore, and using the TodaQ Micro client side JavaScript/TypeScript library for accepting Micropayments. 
It workes in the ende!

# React + TodaQ Micropayment Integration

This React TypeScript document implements a donation page for Pemberley Estate using TodaQ's micropayment system. The page loads payment elements via npm package and handles payment success events with React Router navigation.

## Prerequisites

- Node.js 18+
- Vite + React TypeScript project
- React Router DOM for navigation

## Installation

Install the TodaQ payment package:

```bash
npm install @todaqmicro/payment-js
```

### Development Dependencies

Install the events package (only dependency needed for v0.3.3+):

```bash
npm install --save-dev events
```

## Vite Configuration

Update your `vite.config.ts` with the following minimal configuration:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'events': 'events' // Alias events module for browser compatibility
    }
  }
})
```

## Implementation Details

### 1. Environment Variable Configuration

Required environment variables in `.env` file:

```env
VITE_TODAQ_PUBLIC_SECRET=unique_public_secret
VITE_TODAQ_HASH_5=unique_hash_for_5_dollars
VITE_TODAQ_HASH_50_CENTS=unique_hash_for_50_cents
VITE_TODAQ_HASH_5_CENTS=unique_hash_for_5_cents
```

### 2. React useEffect Hook - Equivalent to DOM Content Loaded

```typescript
useEffect(() => {
  const initialize = async () => {
    try {
      const paymentEngine = await loadMicroPayments(
        import.meta.env.VITE_TODAQ_PUBLIC_SECRET,
        {
          apiVersion: "main",
        }
      );
      setEngine(paymentEngine);
    } catch (error) {
      console.error("Failed to initialize payment engine:", error);
    }
  };
  initialize();
}, []);
```

### 3. loadMicroPayments() Function

Returns promise that resolves to a micro object containing the payment engine instance

```typescript
const paymentEngine = await loadMicroPayments(
  import.meta.env.VITE_TODAQ_PUBLIC_SECRET, // Merchant Public Key | Public Secret
  { apiVersion: 'main' }                     // API Configuration
);
```

### 4. elements() Method

```typescript
const elements = paymentEngine.elements();
```

Returns an elements object with methods to create different payment UI components 

### 5. Payment Element Initialization

The script creates three payment elements with different amounts using environment variables: 

**$5 Donation Element**

```typescript
const element = await elements.create('payment', {
  hash: import.meta.env.VITE_TODAQ_HASH_5, // Unique payment identifier from env
  theme: "light",
  styles: {
    colorPrimary: '#000000',
    colorBackground: '#a39f96ff', // Light background
    borderRadius: '1rem',         // Rounded corners
  },
});
const container = document.getElementById(containerId);
if (container) element.mount(container);
```

Repeats for $0.50 Donation Element + $0.05 Donation Element, each uses a different hash from environment variables, and retains identical styling for consistency

### 6. Payment Event Handling

```typescript
// Global event listener for successful payments
document.addEventListener('payment', async (event) => {
  navigate(`/thank-you?amount=${amount}`); // Redirect to thank you page with amount
});
```

### 7. PaymentButton Component Props Usage

The PaymentButton component receives props from Donation.tsx with environment variables and configuration:

```typescript
<PaymentButton
  amount={5.0}
  hash={HASH_5}
  engine={engine}
  title="Grand Benefactor"
  description="Depollution of the Shades of Pemberley"
  buttonClass="is-success"
/>
```

**Props Explanation:**
- `amount`: The donation amount in dollars
- `hash`: Unique payment identifier from environment variables  
- `engine`: Initialized payment engine instance
- `title`: Display title for the donation tier
- `description`: Descriptive text for the donation option
- `buttonClass`: Bulma CSS class for styling

## Key Implementation Patterns

- **Environment Variables**: All payment configuration uses environment variables
  - `VITE_TODAQ_PUBLIC_SECRET` for merchant identification  
  - `VITE_TODAQ_HASH_*` for unique payment identifiers
- **Initialization Flow**: 
  - Wait for component mount with useEffect
  - Initialize MicroPayments with merchant public secret from environment
  - Create elements with unique hashes from environment variables
  - Mount elements to specific DOM containers
- **Event Handling**:
  - Listens for global payment events
  - Redirects to thank-you page with amount parameter on successful payment
- **Styling Consistency**:
  - Black text on light background 
  - Rounded borders
  - Light theme

## Considerations

- Loading state management during payment engine initialization
- Error handling for payment initialization failures
- Environment variables provide security and configuration flexibility
- React Router navigation for page transitions

## Dependencies

- `@todaqmicro/payment-js` npm package (v0.3.3+)
- Vite environment variable support (`import.meta.env`)
- React hooks for state management
- React Router DOM for navigation
- DOM event listeners for payment success handling
