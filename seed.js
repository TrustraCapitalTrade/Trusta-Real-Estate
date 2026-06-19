import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Property from './models/Property.js';

dotenv.config();

const sampleProperties = [
  {
    title: "The Zenith Penthouse",
    description: "Experience luxury living in this sprawling high-rise penthouse featuring panoramic skyline views, premium marble finishes, and a private wraparound terrace.",
    price: 1250000,
    address: {
      street: "742 Evergreen Terrace",
      city: "Miami",
      state: "FL",
      zipCode: "33101"
    },
    type: "condo",
    status: "for-sale",
    bedrooms: 3,
    bathrooms: 3.5,
    sqft: 2850,
    features: ["Skyline View", "Private Elevator", "Marble Floors", "24/7 Concierge"],
    images: [{ url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80", public_id: "seed_1" }]
  },
  {
    title: "Modernist Desert Oasis",
    description: "A mid-century masterpiece architectural marvel boasting clean geometric lines, indoor-outdoor infinity flow, and fully sustainable smart-home automation system integrations.",
    price: 890000,
    address: {
      street: "1048 Canyon Rim Road",
      city: "Austin",
      state: "TX",
      zipCode: "78701"
    },
    type: "house",
    status: "for-sale",
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3400,
    features: ["Infinity Pool", "Solar Powered", "Smart Home", "Chef's Kitchen"],
    images: [{ url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80", public_id: "seed_2" }]
  },
  {
    title: "Pacific Cascades Estate",
    description: "Nestled quietly among mature evergreens, this masterfully crafted timber-frame home offers vaulted cathedral ceilings, natural stone hearth fires, and pristine river frontage access.",
    price: 645000,
    address: {
      street: "2190 Whisper Creek Way",
      city: "Seattle",
      state: "WA",
      zipCode: "98101"
    },
    type: "townhouse",
    status: "pending",
    bedrooms: 2,
    bathrooms: 2.5,
    sqft: 1950,
    features: ["Waterfront Access", "Stone Fireplace", "Heated Floors", "Detached Workshop"],
    images: [{ url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80", public_id: "seed_3" }]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("📡 Connected to database to execute seed operation...");
    
    // Clear out any stale test items
    await Property.deleteMany();
    console.log("🧹 Flushed stale listings data.");

    // Inject our professional seed bundle
    await Property.insertMany(sampleProperties);
    console.log("🎉 Successfully seeded 3 professional property profiles!");
    
    process.exit(0);
  } catch (error) {
    console.error("🚨 Seeding routine failed:", error);
    process.exit(1);
  }
};

seedDB();
