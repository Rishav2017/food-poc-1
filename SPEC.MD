# SwiftBite - Food Delivery Platform Specification

## 1. Overview

### 1.1 Product Name
**SwiftBite**

### 1.2 Vision
Build a **production-ready, scalable food delivery platform** that connects customers, restaurants, and delivery partners with a fast, reliable, and delightful user experience.

### 1.3 Goals
- Enable users to discover restaurants and order food easily
- Provide restaurants with tools to manage menus, orders, and payouts
- Provide delivery partners with optimized delivery workflows
- Ensure high performance, reliability, and security at scale

### 1.4 Non-Goals (v1)
- Grocery delivery
- Cloud kitchen management
- International payments (USD only)
- Scheduled/future orders
- Multi-language support

---

## 2. Target Users

### 2.1 Customers
- Urban users ordering meals
- Age: 18-50
- Mobile-first experience

### 2.2 Restaurants
- Small to mid-sized restaurants
- Cloud kitchens
- Fast food to casual dining

### 2.3 Delivery Partners
- Independent delivery drivers
- Part-time / full-time
- Various vehicle types (car, bike, scooter)

### 2.4 Admin Team
- Operations
- Support (tiered levels)
- Finance

---

## 3. Platforms & Technology

| Platform             | Technology                             |
| -------------------- | -------------------------------------- |
| Customer App         | Next.js (Web-first, PWA-ready)        |
| Delivery Partner App | Next.js (Web-first)                   |
| Restaurant Dashboard | Next.js                                |
| Admin Dashboard      | Next.js                                |
| Backend              | Supabase (PostgreSQL + Auth + Realtime)|
| State Management     | Redux Toolkit + RTK Query              |
| Cache                | Supabase + Client-side (Redux Persist) |
| Maps                 | Google Maps API                        |
| Payments             | Stripe (pre-authorization model)       |
| Auth                 | Supabase Auth (Phone OTP only)         |
| Notifications        | Email (transactional + re-engagement)  |
| Image Storage        | Cloudflare R2 (direct CDN upload)      |
| Real-time Updates    | Supabase Realtime                      |

---

## 4. Design Philosophy

### 4.1 Visual Direction
- **Style**: Vibrant and playful (DoorDash-inspired)
- **Colors**: Bold, energetic palette with food imagery
- **Typography**: Clean, readable, modern sans-serif
- **Animations**: Framer Motion for smooth transitions

### 4.2 Dark Mode
- **Default**: Follow system preference
- **Override**: Manual toggle available in settings
- **Persistence**: Remember user preference

### 4.3 Error Messaging
- **Philosophy**: Actionable and clear
- Explain what happened
- Provide specific action user can take
- Never show raw technical errors to users

---

## 5. Core Features - Customer

### 5.1 Authentication
- **Method**: Phone OTP only (via Supabase Auth)
- **Flow**: Enter phone → Receive OTP → Verify → Create/access account
- **Session**: Persistent login with refresh tokens

### 5.2 Discovery & Search
**Ranking Algorithm (Priority Order)**:
1. Pure relevance (query match to restaurant/dish names)
2. Personalization (past orders, cuisine preferences)
3. Speed optimization (current delivery estimates)
4. Promoted listings (clearly labeled as "Sponsored")

**Filters Available**:
- Rating
- Price range
- Delivery time
- Cuisine type
- Dietary restrictions (veg/vegan/allergens)

### 5.3 Restaurant Page
- Menu organized by categories
- **Modifiers**: Required + optional groups
  - Required: Must select (e.g., size, protein choice)
  - Optional: Add-ons with prices
- **Dietary Info**: Detailed allergen matrix per item
  - Nuts, dairy, gluten, soy, shellfish, etc.
  - Visual icons + text warnings
- **Operating Hours**: Weekly schedule with real-time override capability

### 5.4 Cart Behavior
- **Single Restaurant Policy**: One restaurant per cart
  - Adding from different restaurant prompts: "Clear cart and add?"
- **Restaurant Goes Offline**:
  - Cart preserved
  - Checkout blocked
  - Banner: "Restaurant currently unavailable"
  - Resume checkout when back online

### 5.5 Checkout Flow
1. Review cart items
2. Select/add delivery address
   - Google Places autocomplete (required)
   - Manual entry fallback with pin adjustment
3. Add tip (pre-delivery, final amount)
4. Apply promo code
5. Review order total
6. **Payment**: Pre-authorize full amount via Stripe
7. Payment confirmed → Order sent to restaurant

**Order Minimums**: Set by each restaurant individually

### 5.6 Order Confirmation
- Animated celebration (confetti/success animation)
- Order summary with number
- Estimated delivery time
- **Upsell prompt**: "Add drinks?" or "Order for a friend?"
- Transition to tracking screen

### 5.7 Order Tracking
- **GPS Updates**: Continuous (every 5-10 seconds)
- **Map View**: Real-time driver location with smooth animation
- **Status Milestones**:
  - Order placed
  - Restaurant accepted
  - Preparing
  - Ready for pickup
  - Driver picked up
  - On the way
  - Delivered
- **Communication**: In-app chat + masked phone calls

### 5.8 Order History
- Chronological list of past orders
- Order details: items, total, date, restaurant
- **One-tap reorder**: Add same items to cart
- **Invoice**: Auto-email receipt after each order

### 5.9 Ratings & Reviews
- **Eligibility**: Only verified purchasers (within 7 days)
- **Scope**: Rate restaurant only (not individual items)
- **Format**: 1-5 stars + optional text comment

---

## 6. Core Features - Restaurant Dashboard

### 6.1 Onboarding
**Tiered Verification**:
- **Basic** (for listing):
  - Business name and description
  - Menu upload
  - Bank account for payouts
- **Enhanced** (for featured/promoted status):
  - Business license upload
  - Food permit verification
  - Manual review (1-3 business days)

### 6.2 Default Landing View
**Today's Dashboard** showing:
- Total orders today
- Revenue today
- Average rating
- Quick link to pending orders

### 6.3 Menu Management
- CRUD operations for menu items
- Category organization
- **Modifiers**: Required + optional groups
- **Allergen Matrix**: Set per item
- **Availability Toggle**: Real-time enable/disable
- **Image Upload**: Direct to Cloudflare R2 CDN

### 6.4 Order Management
- Real-time incoming orders (Supabase Realtime)
- Accept / Reject orders
- Update order status
- **Prep Time**: Category-based defaults
  - Fast food: 10-15 min
  - Casual dining: 20-30 min
  - Fine dining: 40-50 min

### 6.5 Capacity Management
- **Auto-throttle**: Platform auto-pauses restaurant when order queue exceeds threshold
- Manual pause/resume capability
- **Operating Hours**: Weekly schedule with real-time override

### 6.6 Analytics
**Time-based Trends**:
- Daily/weekly/monthly revenue
- Order volume trends
- Average order value
- Rating trends over time

### 6.7 Payouts
- **Commission**: Flat percentage (platform-defined, e.g., 15-20%)
- Payout schedule: Weekly
- Transaction history

---

## 7. Core Features - Delivery Partner

### 7.1 Onboarding
**Tiered Verification**:
- Identity verification
- Vehicle details (type affects assignments)
- Driver's license
- Background check consent

### 7.2 Order Assignment
- **Model**: Driver bidding system
- Order broadcast to nearby drivers
- First to accept wins
- **Visibility before accepting**:
  - Base pay
  - Distance (pickup to dropoff)
  - Minimum guaranteed earnings

### 7.3 Vehicle Type Logic
- Large orders → Cars only
- Small orders → Any vehicle (car, bike, scooter)
- Platform decides based on order contents

### 7.4 Idle State
- Simple "Waiting for orders..." screen
- Connection status indicator
- Basic earnings summary visible

### 7.5 Active Delivery
- Navigation to restaurant
- Pickup confirmation
- Navigation to customer
- Delivery confirmation
- **Issue Handling**: If no movement for 10 minutes, auto-reassign to new driver

### 7.6 Earnings
- Daily earnings summary
- Completed deliveries count
- Weekly payout schedule

### 7.7 Communication
- In-app chat with customer (masked)
- Masked phone calls for urgent situations

---

## 8. Core Features - Admin Dashboard

### 8.1 User Management
- View all users (customers, restaurants, drivers)
- Search and filter
- Role management
- Ban/suspend accounts

### 8.2 Order Monitoring
- Platform-wide order view
- Filter by status, date, restaurant
- Order details and timeline

### 8.3 Dispute Resolution
**Tiered Refund Authority**:
| Level | Refund Limit |
|-------|--------------|
| Support Agent | Up to $25 |
| Senior Support | Up to $100 |
| Admin | Unlimited |

### 8.4 Restaurant Management
- Pending approval queue
- Verification status
- Commission settings
- Suspend/activate restaurants

### 8.5 Driver Management
- Pending verification queue
- Performance metrics
- Suspend/activate drivers

### 8.6 Support System
- **Model**: Ticket/form system
- Customer submits issue
- Email response within 24 hours
- No live chat in v1

---

## 9. Pricing & Fees

### 9.1 Delivery Fee
**Distance-based Calculation**:
```
Delivery Fee = Base Fee + (Distance in km * Per-km Rate)
Example: $1.99 + (5km * $0.50) = $4.49
```

### 9.2 Platform Commission
- Flat percentage on food subtotal (e.g., 15-20%)
- Defined at platform level
- Applied to all restaurants equally

### 9.3 Tips
- **Timing**: Pre-delivery only (during checkout)
- **Amount**: Customer chooses, amount is final
- **Distribution**: 100% to driver

### 9.4 Order Minimum
- Set individually by each restaurant
- Displayed on restaurant page
- Checkout blocked if not met

---

## 10. Payment Flow

### 10.1 Customer Payment
1. Customer completes checkout
2. Stripe **pre-authorizes** full amount (subtotal + delivery + tip + tax)
3. Payment confirmed before order reaches restaurant
4. Payment captured after delivery completion

### 10.2 Payment Failure Handling
- **Policy**: No order reaches restaurant unless payment is confirmed
- Failed authorization → Order not created
- Clear error message to customer with retry option

### 10.3 Refund Policy
**Cancellation Windows**:
| Stage | Refund |
|-------|--------|
| Before restaurant accepts | 100% refund |
| After restaurant accepts | No refund |

**Item Stockout Handling**:
- If item unavailable after payment → Cancel entire order
- Full refund issued
- Customer notified to reorder

---

## 11. Promo Codes

### 11.1 Code Types
- **Exclusive codes**: Cannot combine with other promos
- **Stackable codes**: Can combine with other stackable codes
- Platform defines type per code

### 11.2 Restrictions
- Minimum order amount
- First-time user only
- Specific restaurants only
- Usage limits (per user / total)
- Validity dates

---

## 12. Loyalty System

### 12.1 Dual System
- **Platform-wide points**: Earn on all orders, redeem anywhere
- **Restaurant-specific rewards**: Each restaurant can add their own perks

### 12.2 Platform Points (Example)
- Earn 1 point per $1 spent
- 100 points = $5 credit
- Points expire after 12 months

---

## 13. Notifications

### 13.1 Strategy
**Transactional + Re-engagement**:

**Transactional (Always)**:
- Order confirmation
- Order accepted
- Driver assigned
- Order picked up
- Delivery arriving soon
- Order delivered

**Re-engagement**:
- "Haven't ordered in a while" (after 7 days inactivity)
- Based on user preferences

### 13.2 Delivery Method
- Email receipts (auto-sent after each order)
- Push notifications for order updates (future: FCM/APNs)

---

## 14. Communication

### 14.1 Customer ↔ Driver
- In-app chat (masked, no phone numbers exposed)
- Masked phone calls for urgent situations
- Communication disabled after delivery complete

### 14.2 Customer ↔ Restaurant
- Not direct in v1
- Through support tickets if needed

---

## 15. Offline & Connectivity

### 15.1 Customer App
- **Strategy**: Minimal offline support
- Lost connection → "No connection" screen
- Require refresh on reconnect
- No offline cart persistence (rely on Redux Persist for session)

### 15.2 Driver App
- Show last known location on map
- Queue status updates for sync on reconnect

---

## 16. Service Areas

### 16.1 Geographic Scope
- **v1**: Single city launch
- **Model**: Zone-based delivery areas
  - Platform defines delivery zones
  - Restaurants select which zones they serve

### 16.2 Delivery Radius
- Defined by zones, not restaurant-specific radius
- Prevents overlap confusion

---

## 17. Data & Privacy

### 17.1 Data Retention
**Tiered by Data Type**:
| Data Type | Retention |
|-----------|-----------|
| Order records | 7 years (tax compliance) |
| PII (personal info) | 2 years, then delete |
| Analytics data | Anonymized, kept forever |

### 17.2 User Data Rights
- Right to deletion (GDPR-style)
- Export user data on request
- Clear data deletion confirmation

---

## 18. Localization

### 18.1 v1 Scope
- **Currency**: USD only
- **Language**: English only
- **Timezone**: Based on city zone

### 18.2 Future Consideration
- Build with i18n in mind for easy expansion
- Use locale-aware number/date formatting

---

## 19. Image Handling

### 19.1 Upload Flow
- Direct upload to Cloudflare R2 CDN
- Accepted formats: JPEG, PNG, WebP
- Max size: 5MB
- Auto-resize for thumbnails

### 19.2 Moderation
- No pre-moderation in v1
- Flagging system for inappropriate content
- Admin can remove images

---

## 20. Restaurant Offboarding

### 20.1 Closure Handling
- **Soft delete**: Hide from search immediately
- Data preserved for compliance (7 years)
- Reactivation possible

### 20.2 Historical Orders
- Customer order history preserved
- Shows "Restaurant closed" badge

---

## 21. Security

### 21.1 Authentication
- Phone OTP via Supabase Auth
- JWT access + refresh tokens
- Session management

### 21.2 Authorization
- Role-based access control (RBAC)
- Row Level Security (RLS) in Supabase
- API route protection

### 21.3 Data Protection
- HTTPS everywhere
- Input validation (Zod schemas)
- SQL injection prevention (Supabase parameterized queries)
- Rate limiting on auth endpoints

---

## 22. Performance & Scalability

### 22.1 Caching Strategy
- Client-side: Redux Persist for cart/user
- RTK Query cache for API responses
- Supabase edge caching

### 22.2 Real-time Updates
- Supabase Realtime for:
  - Order status changes
  - Driver location (continuous 5-10 sec)
  - Restaurant availability

### 22.3 Image Optimization
- CDN delivery (Cloudflare R2)
- Next.js Image component with lazy loading
- WebP format preference

---

## 23. Database Schema (Core Tables)

### Users / Profiles
```
profiles
- id (uuid, PK)
- phone (unique)
- name
- email
- role (customer | restaurant_owner | driver | admin)
- created_at
- is_banned
- ban_reason
```

### Restaurants
```
restaurants
- id (uuid, PK)
- owner_id (FK → profiles)
- name
- slug (unique)
- description
- logo_url
- cuisine_type
- address
- coordinates (lat, lng)
- rating
- is_active
- operating_hours (JSONB)
- minimum_order
- zone_ids (array)
- verification_tier (basic | enhanced)
- status (pending | active | rejected | suspended)
- created_at
```

### Menu Categories
```
menu_categories
- id (uuid, PK)
- restaurant_id (FK)
- name
- sort_order
```

### Menu Items
```
menu_items
- id (uuid, PK)
- category_id (FK)
- name
- description
- price
- image_url
- is_available
- modifiers (JSONB) // required + optional groups
- allergens (JSONB) // detailed matrix
- prep_time_category (fast_food | casual | fine_dining)
```

### Orders
```
orders
- id (uuid, PK)
- customer_id (FK → profiles)
- restaurant_id (FK)
- driver_id (FK → profiles, nullable)
- status (pending | accepted | preparing | ready | picked_up | delivered | cancelled | rejected)
- items (JSONB)
- subtotal
- delivery_fee
- tip
- tax
- total
- delivery_address (JSONB)
- special_instructions
- placed_at
- accepted_at
- picked_up_at
- delivered_at
- cancelled_at
- cancellation_reason
```

### Addresses
```
addresses
- id (uuid, PK)
- user_id (FK → profiles)
- label (home | work | other)
- street
- city
- state
- zip_code
- coordinates (lat, lng)
- is_default
```

### Driver Locations
```
driver_locations
- id (uuid, PK)
- driver_id (FK → profiles)
- coordinates (lat, lng)
- vehicle_type (car | bike | scooter)
- is_online
- updated_at
```

### Promo Codes
```
promo_codes
- id (uuid, PK)
- code (unique)
- discount_type (percentage | fixed)
- discount_value
- min_order_amount
- max_uses
- used_count
- valid_from
- valid_until
- is_stackable
- is_active
```

### Disputes
```
disputes
- id (uuid, PK)
- order_id (FK)
- customer_id (FK)
- reason
- status (open | investigating | resolved | rejected)
- resolution
- refund_amount
- handled_by (FK → profiles)
- created_at
- resolved_at
```

---

## 24. Order Status Flow

```
PENDING → ACCEPTED → PREPARING → READY_FOR_PICKUP → PICKED_UP → DELIVERED
              ↘ REJECTED
     ↘ CANCELLED (by customer, before ACCEPTED only)
```

---

## 25. API Structure

### 25.1 Route Groups
```
app/
├── (auth)/              # Phone OTP login
├── (customer)/          # Customer-facing pages
├── (restaurant)/        # Restaurant dashboard
├── (driver)/            # Driver app
├── (admin)/             # Admin dashboard
└── api/
    ├── webhooks/stripe/ # Payment webhooks
    └── upload/          # Image upload to R2
```

### 25.2 RTK Query Endpoints
- Restaurant discovery & search
- Menu fetching
- Order CRUD
- User profile & addresses
- Driver location updates
- Admin operations

---

## 26. Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=
R2_PUBLIC_URL=
```

---

## 27. Milestones

### Phase 1 (MVP)
- Customer web app (discovery, ordering, tracking)
- Restaurant dashboard (menu, orders)
- Phone OTP authentication
- Stripe payments
- Basic admin panel

### Phase 2
- Driver web app
- Live GPS tracking
- In-app chat
- Promo codes

### Phase 3
- Loyalty program
- Advanced analytics
- Scheduled orders
- Multi-city expansion

---

## 28. Success Metrics

### Customer
- Order completion rate > 95%
- Average delivery time < 35 min
- Customer rating > 4.5 stars

### Restaurant
- Order acceptance rate > 90%
- Prep time accuracy within 5 min

### Driver
- Acceptance rate > 80%
- Delivery completion rate > 98%

### Platform
- Uptime > 99.9%
- Payment success rate > 99%

---

## 29. Open Questions for Future

- Multi-city rollout strategy
- Surge pricing implementation
- Subscription plans (SwiftBite Plus)
- Group ordering feature
- Restaurant-side mobile app

---

**End of SPEC.md**
