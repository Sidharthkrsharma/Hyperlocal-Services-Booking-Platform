require("dotenv").config();
const mongoose = require("mongoose");
const Provider = require("../src/models/Provider");
const User = require("../src/models/User");

const fixAllProviders = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Set all providers to approved and Bangalore location
    const res = await Provider.updateMany({}, {
      $set: {
        status: "approved",
        "location.coordinates": [77.5946, 12.9716]
      }
    });

    console.log(`Updated ${res.modifiedCount} providers.`);

    // Delete the original seeded dummy provider
    const seedUser = await User.findOne({ email: "provider@localfix.com" });
    if (seedUser) {
      await Provider.deleteOne({ user: seedUser._id });
      await User.deleteOne({ _id: seedUser._id });
      console.log("Deleted dummy seed provider.");
    }

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixAllProviders();
