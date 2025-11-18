import express from 'express';
import upload from '../utils/upload.js';
import { uploadMedia, getAllMedia } from '../controllers/mediaController.js';
import auth from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/upload', auth, upload.single('file'), uploadMedia);
router.get('/', auth, getAllMedia);
export default router;
