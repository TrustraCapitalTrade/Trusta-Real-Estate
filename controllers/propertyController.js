import Property from '../models/Property.js';
import cloudinary from '../config/cloudinary.js';

// @desc    Get all properties matching search queries
// @route   GET /api/properties
export const getProperties = async (req, res, next) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: properties.length, properties });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single property profile
// @route   GET /api/properties/:id
export const getProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ success: false, message: 'Property asset profile not found.' });
    }
    res.status(200).json({ success: true, property });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a brand new property profile with asset streaming links
// @route   POST /api/properties
export const createProperty = async (req, res, next) => {
  try {
    const { title, price, type, status, description, bedrooms, bathrooms, sqft, address } = req.body;

    let imagesArray = [];

    // Process the RAM buffer since we are using multer.memoryStorage()
    if (req.file) {
      const uploadToCloudinary = () => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            {
              folder: 'TrustraRealty_Assets',
              transformation: [{ width: 1200, height: 800, crop: 'limit', quality: 'auto' }]
            },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );
          // Pass the memory buffer directly out into Cloudinary's stream api
          stream.end(req.file.buffer);
        });
      };

      const cloudinaryResponse = await uploadToCloudinary();
      
      imagesArray.push({
        url: cloudinaryResponse.secure_url,
        public_id: cloudinaryResponse.public_id
      });
    }

    // Spawn the structural database record mapping data explicitly
    const property = await Property.create({
      title,
      price: Number(price),
      type,
      status,
      description,
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      sqft: Number(sqft),
      address: {
        city: address?.city,
        state: address?.state,
        zipCode: address?.zipCode
      },
      images: imagesArray,
      owner: req.user?._id
    });

    res.status(201).json({
      success: true,
      message: 'Asset profile fully injected via RAM buffer streaming!',
      property
    });
  } catch (error) {
    console.error("🚨 Ingestion Pipeline Failure:", error);
    next(error);
  }
};
