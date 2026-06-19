import express from 'express';
import { 
  getProperties, 
  getProperty, 
  createProperty 
} from '../controllers/propertyController.js';
import upload from '../utils/upload.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Route: /api/properties
// GET: Public (Anyone can browse listings)
// POST: Protected (Only verified admins or agents can upload listings and media)
router.route('/')
  .get(getProperties)
  .post(protect, authorize('admin', 'agent'), upload.single('image'), createProperty);

// Route: /api/properties/:id
// GET: Public (Anyone can read specific listing details)
router.route('/:id')
  .get(getProperty);

export default router;
