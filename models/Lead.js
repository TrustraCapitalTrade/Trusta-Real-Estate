import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  message: { 
    type: String, 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'qualified', 'lost'], 
    default: 'new' 
  }
}, { timestamps: true });

// FIXED: Using export default instead of module.exports
const Lead = mongoose.model('Lead', leadSchema);
export default Lead;
