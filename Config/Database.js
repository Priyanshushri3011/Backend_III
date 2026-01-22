const mongoose = require("mongoose");

const Connection = async () => {
  try {
    await mongoose.connect(process.env.mongoose_url);
    console.log("Database Connected Successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = Connection;
