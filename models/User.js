import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a full name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please provide an email address'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email address']
  },
  password: {
    type: String,
    required: [true, 'Please provide a secure password'],
    minlength: [6, 'Password must be at least 6 characters long'],
    select: false // Automatically hides the password field from database query results for extra safety
  },
  role: {
    type: String,
    enum: ['agent', 'admin'],
    default: 'agent'
  },
  phoneNumber: {
    type: String,
    trim: true
  }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;
