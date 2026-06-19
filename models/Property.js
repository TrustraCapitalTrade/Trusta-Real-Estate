import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  address: {
    street: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true }
  },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: [Number]
  },
  type: { type: String, enum: ['house', 'condo', 'townhouse', 'land', 'commercial'], required: true },
  status: { type: String, enum: ['for-sale', 'pending', 'sold'], default: 'for-sale' },
  bedrooms: Number,
  bathrooms: Number,
  sqft: Number,
  images: [{ url: String, public_id: String }],
  features: [String],
  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Property', propertySchema);
