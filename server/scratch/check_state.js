require("dotenv").config();
const mongoose = require("mongoose");
const Provider = require("../src/models/Provider");
const User = require("../src/models/User");

const checkState = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const providers = await Provider.find({}).populate("user", "name email");
    console.log("PROVIDERS IN DB:", JSON.stringify(providers, null, 2));
    
    const users = await User.find({ role: "provider" }).select("name email");
    console.log("PROVIDER USERS IN DB:", JSON.stringify(users, null, 2));
    
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
checkState();
