require("dotenv").config();
const mongoose = require("mongoose");
const Provider = require("../src/models/Provider");

const fixProviders = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for fixing providers...");

    // Update all providers to be approved and located in Bangalore
    const result = await Provider.updateMany({}, {
      $set: {
        status: "approved",
        "location.coordinates": [77.5946, 12.9716]
      }
    });

    console.log(`Successfully updated ${result.modifiedCount} providers.`);
    process.exit(0);
  } catch (error) {
    console.error("Error fixing providers:", error);
    process.exit(1);
  }
};

fixProviders();
