require("dotenv").config();
const { Client } = require("pg");

const SQL = `
-- Clear existing tables
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS categories;

-- Create categories table
CREATE TABLE categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

-- Create items table
CREATE TABLE items (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert new categories
INSERT INTO categories (name, description)
VALUES
('Interior Accessories', 'Enhancements for vehicle interior comfort and style'),
('Exterior Accessories', 'Add-ons to improve vehicle exterior appearance'),
('Lighting', 'Headlights, taillights, and interior lighting'),
('Cooling System', 'Radiators, fans, and cooling components'),
('Tools & Equipment', 'Automotive repair tools and kits'),
('Performance Parts', 'Upgrades to improve vehicle performance');

-- Insert items

-- Interior Accessories
INSERT INTO items (name, description, price, quantity, category_id)
VALUES
('Leather Seat Cover Set', 'Premium leather covers for all seats', 129.99, 20, 1),
('Steering Wheel Cover', 'Comfort grip steering cover', 19.99, 50, 1),
('Car Floor Mats (Set of 4)', 'All-weather durable floor mats', 39.99, 35, 1);

-- Exterior Accessories
INSERT INTO items (name, description, price, quantity, category_id)
VALUES
('Car Cover Waterproof', 'Protects vehicle from weather damage', 59.99, 25, 2),
('Rear Spoiler', 'Enhances aerodynamics and style', 89.99, 15, 2),
('Side Mirror Covers', 'Stylish protective mirror covers', 24.99, 40, 2);

-- Lighting
INSERT INTO items (name, description, price, quantity, category_id)
VALUES
('LED Headlight Bulbs', 'High brightness LED bulbs', 49.99, 45, 3),
('Fog Lights Kit', 'Improves visibility in foggy conditions', 69.99, 30, 3),
('Interior LED Strip', 'Ambient lighting kit for interiors', 29.99, 50, 3);

-- Cooling System
INSERT INTO items (name, description, price, quantity, category_id)
VALUES
('Radiator', 'High-efficiency engine radiator', 199.99, 10, 4),
('Cooling Fan', 'Electric cooling fan for engine', 89.99, 18, 4),
('Thermostat Valve', 'Maintains optimal engine temperature', 24.99, 35, 4);

-- Tools & Equipment
INSERT INTO items (name, description, price, quantity, category_id)
VALUES
('Car Jack 2 Ton', 'Hydraulic jack for lifting vehicles', 79.99, 20, 5),
('Socket Wrench Set', 'Complete wrench set for repairs', 59.99, 25, 5),
('OBD2 Scanner', 'Diagnostic tool for vehicle errors', 99.99, 15, 5);

-- Performance Parts
INSERT INTO items (name, description, price, quantity, category_id)
VALUES
('Cold Air Intake Kit', 'Improves engine airflow and power', 149.99, 12, 6),
('Performance Exhaust System', 'Boosts horsepower and sound', 299.99, 8, 6),
('Turbocharger Kit', 'High-performance turbo upgrade', 499.99, 5, 6);`;

async function main() {
    const client = new Client ({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: process.env.PORT
    });

    await client.connect();
    console.log("Connected. Populating database...");
    await client.query(SQL);
    console.log("Database populated successfully.");
    await client.end();
}

main().catch((err) => {
  console.error("Error in database:", err);
  process.exit(1);
});