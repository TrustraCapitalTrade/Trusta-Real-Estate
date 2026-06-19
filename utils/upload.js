import multer from 'multer';

// Use memory storage so we don't clog up your local Termux disk space
// Files will be buffered into RAM momentarily before streaming to Cloudinary
const storage = multer.memoryStorage();

// Operational file filter to guarantee users only upload image extensions
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type! Please submit images only (.jpg, .png, .webp)'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { 
    fileSize: 5 * 1024 * 1024 // 5MB Maximum safety cap per image file
  } 
});

export default upload;
