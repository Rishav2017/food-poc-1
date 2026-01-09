# Testing Razorpay UPI Payment

## Quick Test Guide

### Step 1: Verify Environment Variables
Make sure your `.env` file has:
```bash
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_secret_key_here
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Test the Payment Flow

1. **Add Items to Cart**
   - Go to any restaurant page
   - Add items to your cart
   - Click "Proceed to Checkout"

2. **Select Payment Method**
   - On checkout page, you'll see "UPI Payment" option
   - Click on it to select (you'll see a checkmark)
   - The button will change to "Pay with UPI • $XX.XX"

3. **Initiate Payment**
   - Click "Pay with UPI • $XX.XX" button
   - Razorpay checkout modal will open

4. **Test Payment (Test Mode)**
   - **For Success**: Enter UPI ID `success@razorpay`
   - **For Failure**: Enter UPI ID `failure@razorpay`
   - Or use any UPI ID (will work in test mode)
   - Click "Pay"

5. **Complete Payment**
   - In test mode, payment will auto-complete
   - You'll be redirected to order confirmation page
   - Order will be created with `payment_status: "paid"`

## Test UPI IDs (Test Mode Only)

| UPI ID | Result |
|--------|--------|
| `success@razorpay` | ✅ Payment succeeds |
| `failure@razorpay` | ❌ Payment fails |
| Any other UPI ID | ✅ Payment succeeds (test mode) |

## What to Check

### ✅ Success Indicators
- Razorpay modal opens correctly
- Payment completes successfully
- Redirects to order confirmation page
- Order shows `payment_status: "paid"` in database
- Cart is cleared after payment

### ❌ Common Issues

**Issue: "Failed to initialize payment"**
- Check: Are your Razorpay keys correct in `.env`?
- Check: Did you restart the dev server after adding keys?
- Check: Browser console for detailed error

**Issue: Razorpay modal doesn't open**
- Check: Browser console for script loading errors
- Check: Network tab for API call failures
- Check: Is Razorpay script loading? (check Network tab)

**Issue: Payment verification fails**
- Check: Server logs for verification errors
- Check: Is `RAZORPAY_KEY_SECRET` correct?
- Check: Payment signature verification in server logs

**Issue: Order not created**
- Check: Are you logged in?
- Check: Browser console for order creation errors
- Check: Network tab for `/api/orders` call

## Debugging Tips

### Check Browser Console
Open browser DevTools (F12) and check:
- Any JavaScript errors
- Network requests to `/api/payments/razorpay/*`
- Razorpay script loading

### Check Server Logs
Watch your terminal for:
- Razorpay order creation logs
- Payment verification logs
- Any error messages

### Test API Routes Directly

**Test Order Creation:**
```bash
curl -X POST http://localhost:3000/api/payments/razorpay/create-order \
  -H "Content-Type: application/json" \
  -d '{"amount": 100, "currency": "INR", "orderId": "test-order-123"}'
```

**Expected Response:**
```json
{
  "id": "order_xxxxx",
  "amount": 10000,
  "currency": "INR",
  "key": "rzp_test_xxxxx"
}
```

## Expected Flow

```
1. User clicks "Pay with UPI"
   ↓
2. Order created in database (status: pending, payment_status: pending)
   ↓
3. Razorpay order created
   ↓
4. Razorpay checkout modal opens
   ↓
5. User enters UPI ID and pays
   ↓
6. Payment handler called
   ↓
7. Payment verified on server
   ↓
8. Order updated (payment_status: paid)
   ↓
9. Cart cleared
   ↓
10. Redirect to order confirmation page
```

## Next Steps After Testing

1. ✅ Test successful payment flow
2. ✅ Test failed payment flow
3. ✅ Verify order creation in database
4. ✅ Check payment status updates
5. ✅ Test on mobile device (Razorpay works great on mobile)

## Production Checklist

Before going live:
- [ ] Switch to Live Keys (`rzp_live_...`)
- [ ] Complete Razorpay KYC verification
- [ ] Test with real UPI apps
- [ ] Set up webhook for payment status updates
- [ ] Test refund flow
- [ ] Monitor payment success rate

## Need Help?

- Check Razorpay Dashboard: https://dashboard.razorpay.com
- View payment logs in Razorpay dashboard
- Check server logs for detailed errors
- Review `RAZORPAY_SETUP.md` for setup details
