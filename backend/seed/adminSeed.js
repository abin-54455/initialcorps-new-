require("dotenv").config();

const bcrypt = require("bcrypt");
const connectDB = require("../config/db");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    await connectDB();

    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    await User.create({
      fullName: "System Admin",
      email: "admin@gmail.com",
      phone: "9999999999",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin created");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

createAdmin();