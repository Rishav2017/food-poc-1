# Razorpay Setup Guide

## How to Get Your Razorpay Credentials

### Step 1: Create a Razorpay Account
1. Go to https://razorpay.com
2. Sign up for a free account
3. Complete the verification process

### Step 2: Get Your API Keys

1. **Login to Razorpay Dashboard**
   - Go to https://dashboard.razorpay.com
   - Login with your credentials

2. **Navigate to API Keys**
   - Click on **Settings** (gear icon) in the left sidebar
   - Click on **API Keys** from the settings menu

3. **Generate Test Keys** (for development)
   - Click on **Generate Test Keys** button
   - Copy the **Key ID** (starts with `rzp_test_...`)
   - Copy the **Key Secret** (long random string)

4. **Generate Live Keys** (for production)
   - After completing KYC verification
   - Click on **Generate Live Keys**
   - Copy both Key ID and Key Secret

### Step 3: Add to Your Environment Variables

Add these to your `.env` file:

```bash
# Razorpay Configuration
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_key_secret_here
```

## Understanding the Environment Variables

### `RAZORPAY_KEY_ID`
- **What it is**: Your Razorpay public key ID
- **Format**: `rzp_test_xxxxxxxxxxxxx` (test) or `rzp_live_xxxxxxxxxxxxx` (live)
- **Security**: ✅ Safe to expose to client-side code (it's public)
- **Usage**: Used in both server-side (API routes) and sent to client for Razorpay checkout
- **Where to use**: 
  - Server-side: Initialize Razorpay SDK
  - Client-side: Passed to Razorpay checkout widget

### `RAZORPAY_KEY_SECRET`
- **What it is**: Your Razorpay private/secret key
- **Format**: Long random string (e.g., `abc123def456...`)
- **Security**: 🔒 **NEVER expose to client-side code** (server-only!)
- **Usage**: Only used in server-side API routes for:
  - Creating Razorpay orders
  - Verifying payment signatures
- **Where to use**: Only in API routes (`/api/payments/razorpay/*`)

## Why Only One Key ID Variable?

In this implementation, we only use `RAZORPAY_KEY_ID` (not `NEXT_PUBLIC_RAZORPAY_KEY_ID`) because:

1. **Server-side**: We use `RAZORPAY_KEY_ID` to initialize the Razorpay SDK
2. **Client-side**: We return the Key ID from the API route, so we don't need `NEXT_PUBLIC_` prefix
3. **Security**: The Key ID is public anyway, but keeping it server-side and returning it via API is cleaner

## Test Mode vs Live Mode

### Test Mode (Development)
- Use keys starting with `rzp_test_...`
- No real money transactions
- Use test UPI IDs: `success@razorpay` or `failure@razorpay`
- Perfect for development and testing

### Live Mode (Production)
- Use keys starting with `rzp_live_...`
- Real money transactions
- Requires KYC verification
- Use only after thorough testing

## Testing UPI Payments

### Test UPI IDs (Test Mode Only)
- **Success**: `success@razorpay`
- **Failure**: `failure@razorpay`
- **Any UPI ID**: Will work in test mode

### Test Flow
1. Add items to cart
2. Go to checkout
3. Select "UPI Payment"
4. Click "Pay with UPI"
5. Enter test UPI ID: `success@razorpay`
6. Complete payment (will succeed automatically in test mode)

## Security Best Practices

✅ **DO:**
- Keep `RAZORPAY_KEY_SECRET` in `.env` file only
- Never commit `.env` to git (already in `.gitignore`)
- Use test keys during development
- Verify payment signatures server-side (already implemented)

❌ **DON'T:**
- Never expose `RAZORPAY_KEY_SECRET` to client-side code
- Never commit secrets to version control
- Never use live keys in development
- Never skip payment verification

## Troubleshooting

### "Invalid Key ID" Error
- Check if you copied the full Key ID (including `rzp_test_` or `rzp_live_` prefix)
- Ensure there are no extra spaces in your `.env` file
- Restart your development server after adding env variables

### "Payment Failed" Error
- In test mode, use `success@razorpay` as UPI ID
- Check Razorpay dashboard for detailed error logs
- Verify your Key Secret is correct

### Payment Not Verifying
- Check server logs for verification errors
- Ensure `RAZORPAY_KEY_SECRET` is correct
- Verify the signature verification logic is working

## Additional Resources

- [Razorpay Documentation](https://razorpay.com/docs/)
- [Razorpay Dashboard](https://dashboard.razorpay.com)
- [Razorpay API Reference](https://razorpay.com/docs/api/)
