-- SQL migration to add order tracking and payment fields to the orders table.
-- Run this in your MySQL database.
-- Example: mysql -u root -p aa2000 < scripts/add-order-tracking-fields.sql

ALTER TABLE orders 
ADD COLUMN payment_method VARCHAR(50) DEFAULT 'credit_card',
ADD COLUMN estimated_delivery DATE NULL;
