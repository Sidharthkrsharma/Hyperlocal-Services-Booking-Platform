require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    // Create Admin
    const adminPassword = await bcrypt.hash("admin123", 10);
    const admin = await User.findOneAndUpdate(
      { email: "admin@localfix.com" },
      {
        name: "Super Admin",
        email: "admin@localfix.com",
        phone: "1234567890",
        password: adminPassword,
        role: "admin",
      },
      { upsert: true, new: true }
    );
    console.log("Admin created: admin@localfix.com / admin123");

    // Create Provider
    const providerPassword = await bcrypt.hash("provider123", 10);
    const provider = await User.findOneAndUpdate(
      { email: "provider@localfix.com" },
      {
        name: "Test Provider",
        email: "provider@localfix.com",
        phone: "0987654321",
        password: providerPassword,
        role: "provider",
      },
      { upsert: true, new: true }
    );
    console.log("Provider created: provider@localfix.com / provider123");

    console.log("Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
