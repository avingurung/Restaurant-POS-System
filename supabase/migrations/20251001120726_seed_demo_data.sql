/*
  # Seed Demo Data for Restaurant POS System

  ## Purpose
  This migration creates demo data for testing and demonstration purposes.

  ## Data Created
  
  ### Organization & Location
  - 1 demo organization: "Demo Restaurant Group"
  - 1 demo location: "Downtown Location"
  
  ### Demo User
  - Email: demo@restaurant.com
  - Password: demo123 (to be set via Supabase dashboard)
  - Role: manager
  
  ### Menu Structure
  - 4 categories: Appetizers, Entrees, Beverages, Desserts
  - 16 menu items with realistic pricing
  
  ### Tables
  - 8 tables with varying capacities
  
  ### Inventory
  - 10 sample inventory items
  
  ## Notes
  - User must be created via Supabase Auth UI first
  - This is demo data only - not for production use
*/

-- Insert demo organization
INSERT INTO organizations (id, name, email, phone, settings)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Demo Restaurant Group',
  'info@demorestaurant.com',
  '555-0100',
  '{"currency": "USD", "tax_rate": 0.08}'::jsonb
) ON CONFLICT (id) DO NOTHING;

-- Insert demo location
INSERT INTO locations (id, organization_id, name, phone, timezone, is_active, settings)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000001',
  'Downtown Location',
  '555-0101',
  'America/New_York',
  true,
  '{"open_time": "09:00", "close_time": "22:00"}'::jsonb
) ON CONFLICT (id) DO NOTHING;

-- Insert categories
INSERT INTO categories (id, location_id, name, description, display_order, is_active) VALUES
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'Appetizers', 'Start your meal right', 1, true),
  ('10000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', 'Entrees', 'Main courses', 2, true),
  ('10000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'Beverages', 'Drinks and refreshments', 3, true),
  ('10000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000002', 'Desserts', 'Sweet endings', 4, true)
ON CONFLICT (id) DO NOTHING;

-- Insert menu items
INSERT INTO menu_items (id, location_id, category_id, name, description, base_price, cost_price, is_available, preparation_time, display_order) VALUES
  -- Appetizers
  ('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Buffalo Wings', 'Spicy chicken wings with ranch dipping sauce', 10.99, 4.50, true, 15, 1),
  ('20000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Mozzarella Sticks', 'Golden fried mozzarella with marinara', 8.99, 3.20, true, 12, 2),
  ('20000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Caesar Salad', 'Crisp romaine with parmesan and croutons', 9.99, 3.80, true, 8, 3),
  ('20000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 'Nachos Supreme', 'Loaded tortilla chips with cheese, jalapeños, and sour cream', 11.99, 4.20, true, 10, 4),
  
  -- Entrees
  ('20000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Classic Burger', 'Half-pound beef patty with lettuce, tomato, and fries', 14.99, 6.50, true, 18, 1),
  ('20000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Grilled Chicken', 'Herb-marinated chicken breast with vegetables', 16.99, 7.20, true, 20, 2),
  ('20000000-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'NY Strip Steak', '12oz aged beef with mashed potatoes', 26.99, 12.50, true, 25, 3),
  ('20000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Margherita Pizza', 'Fresh mozzarella, basil, and tomato sauce', 13.99, 5.80, true, 15, 4),
  ('20000000-0000-0000-0000-000000000009', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Salmon Fillet', 'Grilled Atlantic salmon with asparagus', 22.99, 10.20, true, 22, 5),
  
  -- Beverages
  ('20000000-0000-0000-0000-000000000010', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000003', 'Soft Drink', 'Coke, Sprite, or Fanta', 2.99, 0.50, true, 2, 1),
  ('20000000-0000-0000-0000-000000000011', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000003', 'Iced Tea', 'Freshly brewed sweet or unsweet', 2.99, 0.40, true, 2, 2),
  ('20000000-0000-0000-0000-000000000012', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000003', 'Lemonade', 'House-made lemonade', 3.49, 0.60, true, 2, 3),
  ('20000000-0000-0000-0000-000000000013', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000003', 'Coffee', 'Freshly brewed coffee', 2.49, 0.30, true, 3, 4),
  
  -- Desserts
  ('20000000-0000-0000-0000-000000000014', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000004', 'Chocolate Cake', 'Rich chocolate layer cake', 7.99, 2.80, true, 5, 1),
  ('20000000-0000-0000-0000-000000000015', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000004', 'Ice Cream Sundae', 'Vanilla ice cream with your choice of toppings', 6.99, 2.20, true, 5, 2),
  ('20000000-0000-0000-0000-000000000016', '00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000004', 'Cheesecake', 'New York style cheesecake', 8.99, 3.20, true, 5, 3)
ON CONFLICT (id) DO NOTHING;

-- Insert tables
INSERT INTO tables (id, location_id, table_number, capacity, section, status) VALUES
  ('30000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', '1', 2, 'Main Dining', 'available'),
  ('30000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', '2', 4, 'Main Dining', 'available'),
  ('30000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', '3', 4, 'Main Dining', 'available'),
  ('30000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000002', '4', 6, 'Main Dining', 'available'),
  ('30000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000002', '5', 6, 'Main Dining', 'available'),
  ('30000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000002', '6', 2, 'Patio', 'available'),
  ('30000000-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000002', '7', 4, 'Patio', 'available'),
  ('30000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000002', '8', 8, 'Private Room', 'available')
ON CONFLICT (id) DO NOTHING;

-- Insert inventory items
INSERT INTO inventory_items (id, location_id, name, unit, current_quantity, reorder_level, reorder_quantity, unit_cost, supplier_name) VALUES
  ('40000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'Ground Beef', 'lbs', 50.0, 20.0, 50.0, 4.99, 'Local Meat Co'),
  ('40000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000002', 'Chicken Breast', 'lbs', 40.0, 15.0, 40.0, 3.99, 'Local Meat Co'),
  ('40000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000002', 'Lettuce', 'heads', 25.0, 10.0, 30.0, 1.49, 'Fresh Produce Inc'),
  ('40000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000002', 'Tomatoes', 'lbs', 30.0, 12.0, 35.0, 2.29, 'Fresh Produce Inc'),
  ('40000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000002', 'Mozzarella Cheese', 'lbs', 15.0, 8.0, 20.0, 6.99, 'Dairy Suppliers'),
  ('40000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000002', 'Salmon Fillet', 'lbs', 10.0, 5.0, 15.0, 14.99, 'Ocean Fresh Seafood'),
  ('40000000-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000002', 'NY Strip Steak', 'lbs', 20.0, 8.0, 25.0, 18.99, 'Premium Meats'),
  ('40000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000002', 'French Fries', 'bags', 18.0, 10.0, 25.0, 3.99, 'Food Service Supply'),
  ('40000000-0000-0000-0000-000000000009', '00000000-0000-0000-0000-000000000002', 'Soft Drinks', 'cases', 12.0, 5.0, 15.0, 8.99, 'Beverage Distributors'),
  ('40000000-0000-0000-0000-000000000010', '00000000-0000-0000-0000-000000000002', 'Coffee Beans', 'lbs', 8.0, 4.0, 10.0, 12.99, 'Coffee Roasters Co')
ON CONFLICT (id) DO NOTHING;
