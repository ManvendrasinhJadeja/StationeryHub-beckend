 const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const DB_uri = process.env.DATABASE;
    await mongoose.connect(DB_uri);
    console.log("Database connected successfully!");
  } catch (err) {
    console.error("Database connection error:", err);
    process.exit(1); // Stop the server if DB fails to connect
  }
};

module.exports = connectDB;