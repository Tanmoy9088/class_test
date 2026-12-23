require("dotenv").config();

const mongoose = require("mongoose");

const DbConnection = async () => {
  try {
    const connection = mongoose.connect(process.env.MONGO_URL);
    if (!connection) {
      console.log("failed to connect database");
    } else {
      console.log("database connected successfully");
    }
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
};

module.exports = DbConnection;
