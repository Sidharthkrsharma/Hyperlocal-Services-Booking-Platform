require("dotenv").config();
const mongoose = require("mongoose");
const Provider = require("../src/models/Provider");
const User = require("../src/models/User");

const testRegister = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Create User
    const user = await User.create({
      name: "Test Provider",
      email: "testprovider@example.com",
      phone: "1234567890",
      password: "password123",
      role: "provider"
    });
    
    console.log("User created", user._id);
    
    // Create Provider
    try {
      const provider = await Provider.create({
        user: user._id,
        serviceCategory: new mongoose.Types.ObjectId(), // Fake category for testing
        description: "Test",
        experience: 5,
        address: "Test",
        status: "pending",
        documents: [{ url: "http://example.com/id.jpg", public_id: "test_" + Date.now() }],
        location: {
          type: "Point",
          coordinates: [77.5946, 12.9716],
        }
      });
      console.log("Provider created", provider._id);
    } catch (err) {
      console.error("Provider creation failed:", err.message, err.errors);
    }
    
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
testRegister();
