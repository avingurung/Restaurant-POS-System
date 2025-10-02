# Restaurant POS System - Setup Guide

## System Overview

A comprehensive restaurant Point of Sale system built with React, TypeScript, Tailwind CSS, and Supabase. Features include:

- **POS Terminal** - Take orders, manage cart, send to kitchen
- **Kitchen Display System** - Real-time order tracking and status updates
- **Table Management** - Visual table status and management
- **Dashboard** - Sales analytics and key metrics
- **Inventory Tracking** - Stock levels and alerts
- **Multi-user Support** - Role-based access control

## Quick Start

### 1. Database Setup

The database schema has been automatically created with two migrations:
- `create_core_schema` - All tables, indexes, and RLS policies
- `seed_demo_data` - Sample menu items, tables, and inventory

### 2. Create Demo User

You need to create a user account through Supabase:

1. Open your Supabase dashboard: https://supabase.com/dashboard
2. Navigate to **Authentication** → **Users**
3. Click **Add User** → **Create New User**
4. Use these credentials:
   - **Email:** `demo@restaurant.com`
   - **Password:** `demo123` (or your choice)
5. Click **Create User**

### 3. Link User to System

After creating the auth user, you need to add them to the `users` table:

1. Go to **SQL Editor** in Supabase dashboard
2. Run this query (replace the UUID with the actual user ID from step 2):

```sql
INSERT INTO users (id, organization_id, location_id, email, full_name, role, is_active)
VALUES (
  'YOUR_USER_UUID_HERE',  -- Replace with actual user ID from auth.users
  '00000000-0000-0000-0000-000000000001',  -- Demo organization
  '00000000-0000-0000-0000-000000000002',  -- Downtown location
  'demo@restaurant.com',
  'Demo Manager',
  'manager',
  true
);
```

### 4. Start the Application

The development server should already be running. If not:

```bash
npm run dev
```

### 5. Login

Visit the application and login with:
- **Email:** `demo@restaurant.com`
- **Password:** `demo123` (or whatever you set)

## System Features

### POS Terminal

**Purpose:** Primary interface for taking orders

**Features:**
- Browse menu by category
- Add items to cart
- Adjust quantities
- Send orders to kitchen
- Process payments

**How to Use:**
1. Select order type (Dine In, Takeout, Delivery)
2. Click menu items to add to cart
3. Adjust quantities using +/- buttons
4. Click "Send to Kitchen" to fire order

### Kitchen Display System

**Purpose:** Real-time order tracking for kitchen staff

**Features:**
- View all active orders
- See order details and special instructions
- Update item status (Pending → Preparing → Ready)
- Time tracking for each order
- Color-coded urgency (green < 10min, yellow < 15min, red > 15min)

**How to Use:**
1. New orders appear automatically
2. Click "Start Preparing" on individual items
3. Click "Mark Ready" when item is complete
4. Click "Complete Order" when all items ready

### Table Management

**Purpose:** Track table availability and status

**Features:**
- Visual table grid
- Real-time status updates
- Capacity tracking
- Section organization
- Quick status changes

**Table Statuses:**
- 🟢 **Available** - Ready for new guests
- 🔴 **Occupied** - Guests seated
- 🟡 **Reserved** - Future reservation
- 🔵 **Cleaning** - Being cleaned

**How to Use:**
1. Click "Seat Guests" on available table
2. Click "Clear Table" when guests leave
3. Click "Mark Available" after cleaning
4. Add new tables with "Add Table" button

### Dashboard

**Purpose:** Overview of daily operations and metrics

**Displays:**
- Daily sales total
- Number of orders
- Average ticket size
- Low stock alerts

## Demo Data Included

### Menu Items (16 total)

**Appetizers:**
- Buffalo Wings - $10.99
- Mozzarella Sticks - $8.99
- Caesar Salad - $9.99
- Nachos Supreme - $11.99

**Entrees:**
- Classic Burger - $14.99
- Grilled Chicken - $16.99
- NY Strip Steak - $26.99
- Margherita Pizza - $13.99
- Salmon Fillet - $22.99

**Beverages:**
- Soft Drink - $2.99
- Iced Tea - $2.99
- Lemonade - $3.49
- Coffee - $2.49

**Desserts:**
- Chocolate Cake - $7.99
- Ice Cream Sundae - $6.99
- Cheesecake - $8.99

### Tables (8 total)
- Tables 1-5: Main Dining (2-6 seats)
- Tables 6-7: Patio (2-4 seats)
- Table 8: Private Room (8 seats)

### Inventory (10 items)
Sample ingredients with reorder levels

## User Roles

The system supports 5 role types:

1. **Admin** - Full system access
2. **Manager** - Operations and reporting
3. **Server** - POS and table management
4. **Kitchen** - Kitchen display only
5. **Cashier** - Payment processing

## Testing the System

### Complete Order Flow:

1. **POS Terminal** - Create an order
   - Navigate to "POS Terminal"
   - Select "Dine In" and enter table number
   - Add items (e.g., Burger, Fries, Coke)
   - Click "Send to Kitchen"

2. **Kitchen Display** - Process the order
   - Navigate to "Kitchen Display"
   - See your order appear automatically
   - Click "Start Order" then "Start Preparing" on items
   - Mark items as "Ready" when complete

3. **Table Management** - Manage tables
   - Navigate to "Table Management"
   - Change table status
   - Add new tables

4. **Dashboard** - View metrics
   - Navigate to "Dashboard"
   - See updated sales and order counts

## Real-time Features

The system uses Supabase Realtime for live updates:

- **Orders** - New orders appear instantly in Kitchen Display
- **Table Status** - Status changes sync across all users
- **Inventory** - Stock levels update in real-time

## Customization

### Adding Menu Items

```sql
INSERT INTO menu_items (location_id, category_id, name, description, base_price, is_available)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  'YOUR_CATEGORY_ID',
  'New Item Name',
  'Description',
  19.99,
  true
);
```

### Adding Tables

Use the "Add Table" button in Table Management or:

```sql
INSERT INTO tables (location_id, table_number, capacity, section, status)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  '9',
  4,
  'Main Dining',
  'available'
);
```

### Adding Users

1. Create auth user in Supabase dashboard
2. Insert into users table with appropriate role
3. Link to organization and location

## Security Features

- **Row Level Security (RLS)** - All tables protected
- **Organization Isolation** - Data separated by organization
- **Role-based Access** - Permissions by user role
- **Encrypted Passwords** - Supabase Auth handles security
- **JWT Authentication** - Secure session management

## Technical Architecture

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

### Backend
- **Supabase PostgreSQL** - Database
- **Supabase Auth** - Authentication
- **Supabase Realtime** - Live updates
- **Row Level Security** - Data protection

### Database Structure
- 18 tables covering all operations
- Comprehensive indexes for performance
- Foreign key constraints for data integrity
- JSONB fields for flexible configuration

## Support & Documentation

For detailed technical specifications, see:
- `POS_SYSTEM_SPECIFICATION.md` - Complete technical documentation

## Troubleshooting

### "No items in menu"
- Verify demo data migration ran successfully
- Check that user's location_id matches demo location

### "Cannot create order"
- Ensure user is authenticated
- Verify user has correct location_id in users table
- Check browser console for errors

### "Tables not showing"
- Confirm user linked to location
- Verify demo data loaded
- Check RLS policies allow user access

### Real-time not working
- Check network connection
- Verify Supabase project is active
- Ensure proper environment variables

## Next Steps

### Production Deployment

1. **Remove Demo Data** - Clear seed data before production
2. **Add Real Menu** - Create actual menu items
3. **Configure Tables** - Set up real table layout
4. **Create Staff Users** - Add actual staff accounts
5. **Set Up Stripe** - Configure payment processing
6. **Enable Backups** - Configure automated backups
7. **SSL Certificate** - Ensure HTTPS in production

### Recommended Enhancements

- Customer loyalty program integration
- Reservation system implementation
- Employee time tracking
- Advanced reporting and analytics
- Mobile app for staff
- Online ordering integration
- Receipt printing via cloud print
- Kitchen printer integration

## License

This is a demonstration project. Customize as needed for your restaurant.
