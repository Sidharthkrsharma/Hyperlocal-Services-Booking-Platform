require("dotenv").config();
const mongoose = require("mongoose");
const Provider = require("../src/models/Provider");
const User = require("../src/models/User");

const debugProviders = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const providers = await Provider.find({}).populate("user", "name email");
    console.log(JSON.stringify(providers, null, 2));
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
debugProviders();
