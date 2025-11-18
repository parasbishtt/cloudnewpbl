import express from 'express';
import { createMessage, getMessages } from '../controllers/testController.js';
const router = express.Router();
router.post('/', createMessage);
router.get('/', getMessages);
export default router;
