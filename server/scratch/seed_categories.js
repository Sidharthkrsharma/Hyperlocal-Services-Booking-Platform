require("dotenv").config();
const mongoose = require("mongoose");
const Category = require("../src/models/Category");

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding categories...");

    const categories = [
      { name: "Plumbing", description: "Expert plumbers for repairs and installations." },
      { name: "Electrical", description: "Certified electricians for all electrical needs." },
      { name: "Cleaning", description: "Professional home and office cleaning services." },
      { name: "Carpentry", description: "Skilled carpenters for furniture and woodwork." },
      { name: "AC Repair", description: "Air conditioning repair and maintenance." },
    ];

    for (const cat of categories) {
      await Category.findOneAndUpdate({ name: cat.name }, cat, { upsert: true, new: true });
    }

    console.log("Categories seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding categories:", error);
    process.exit(1);
  }
};

seedCategories();
