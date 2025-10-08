// seeder.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import connectDB from "./config/db.js";

dotenv.config();
await connectDB();

const products = [
  // 1. Air Conditioner
  { category: "Air Conditioner", type: "Split AC", name: "LG Split AC" },
  { category: "Air Conditioner", type: "Window AC", name: "Voltas Window AC" },
  { category: "Air Conditioner", type: "Inverter AC", name: "Daikin Inverter AC" },

  // 2. Computer & Accessories
  { category: "Computer & Accessories", type: "Laptop", name: "Dell Laptop" },
  { category: "Computer & Accessories", type: "Desktop", name: "HP Desktop" },
  { category: "Computer & Accessories", type: "Monitor", name: "Samsung Monitor" },

  // 3. Refrigerator
  { category: "Refrigerator", type: "Single Door", name: "LG Single Door" },
  { category: "Refrigerator", type: "Double Door", name: "Whirlpool Double Door" },
  { category: "Refrigerator", type: "Side-by-Side", name: "Samsung Side-by-Side" },

  // 4. Mobile & Tablets
  { category: "Mobile & Tablets", type: "Smartphone", name: "Samsung Galaxy" },
  { category: "Mobile & Tablets", type: "Tablet", name: "Apple iPad" },

  // 5. Fan
  { category: "Fan", type: "Ceiling Fan", name: "Crompton Ceiling Fan" },
  { category: "Fan", type: "Table Fan", name: "Usha Table Fan" },
  { category: "Fan", type: "Pedestal Fan", name: "Havells Pedestal Fan" },

  // 6. Geyser
  { category: "Geyser", type: "Instant", name: "Bajaj Instant Geyser" },
  { category: "Geyser", type: "Storage", name: "Racold Storage Geyser" },
  { category: "Geyser", type: "Gas", name: "AO Smith Gas Geyser" },
  { category: "Geyser", type: "Solar", name: "Tata Solar Geyser" },

  // 7. Heater
  { category: "Heater", type: "Room Heater", name: "Usha Room Heater" },
  { category: "Heater", type: "Oil-filled Heater", name: "Havells Oil-filled" },
  { category: "Heater", type: "Fan Heater", name: "Crompton Fan Heater" },

  // 8. Kitchen Appliances
  { category: "Kitchen Appliances", type: "Microwave", name: "Samsung Microwave" },
  { category: "Kitchen Appliances", type: "Mixer", name: "Philips Mixer" },
  { category: "Kitchen Appliances", type: "Induction", name: "Prestige Induction" },

  // 9. Television
  { category: "Television", type: "LED TV", name: "Sony LED TV" },
  { category: "Television", type: "LCD TV", name: "Panasonic LCD TV" },
  { category: "Television", type: "OLED TV", name: "LG OLED TV" },
  { category: "Television", type: "Smart TV", name: "OnePlus Smart TV" },

  // 10. Washing Machine
  { category: "Washing Machine", type: "Front Load", name: "LG Front Load" },
  { category: "Washing Machine", type: "Top Load", name: "Whirlpool Top Load" },
  { category: "Washing Machine", type: "Semi-Automatic", name: "Godrej Semi Auto" },
];

const importData = async () => {
  try {
    await Product.deleteMany(); // Clear old data
    await Product.insertMany(products); // Insert new
    console.log("✅ Data Imported!");
    process.exit();
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

importData();
