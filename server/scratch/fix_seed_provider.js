require("dotenv").config();
const mongoose = require("mongoose");
const Provider = require("../src/models/Provider");
const User = require("../src/models/User");
const Category = require("../src/models/Category");

const fixSeedProvider = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Find the provider user
    const user = await User.findOne({ email: "provider@localfix.com" });
    if (!user) {
      console.log("No provider user found.");
      return process.exit(0);
    }
    
    // Find a category
    const cat = await Category.findOne({ name: "Plumbing" });
    
    // Upsert the Provider document
    const provider = await Provider.findOneAndUpdate(
      { user: user._id },
      {
        user: user._id,
        serviceCategory: cat._id,
        status: "approved",
        isAvailable: true,
        verificationStatus: "approved",
        experience: 5,
        description: "Expert plumber with 5 years of experience",
        location: { type: "Point", coordinates: [77.5946, 12.9716] }
      },
      { upsert: true, new: true }
    );
    
    console.log("Successfully created/updated Provider profile for seeded user.", provider._id);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixSeedProvider();
