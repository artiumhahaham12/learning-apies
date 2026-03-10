const mongoose = require("mongoose");

async function connectDB(uri) {
  try {
    await mongoose.connect(uri || "");
    console.log("mongoDB connected");
  } catch (error) {
    console.error("mongoDB connection failed", error.message);
    process.exit(1);
  }
}
module.exports = connectDB;
