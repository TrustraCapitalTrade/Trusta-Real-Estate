import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import connectDB from './config/db.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const email = "admin@trustrarealty.com";
    
    // Check if admin already exists to prevent duplication
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('✨ Admin account already exists in your MongoDB cluster!');
      process.exit(0);
    }

    // Hash a secure starting password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("TrustraSecure2026!", salt);

    await User.create({
      name: "Trustra Administrator",
      email: email,
      password: hashedPassword,
      role: "admin",
      phoneNumber: "+18782241625"
    });

    console.log('🚀 Admin profile successfully seeded into Cluster0!');
    process.exit(0);
  } catch (error) {
    console.error('🚨 Seeding failed:', error.message);
    process.exit(1);
  }
};

seedAdmin();
