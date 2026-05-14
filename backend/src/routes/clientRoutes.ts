import express from 'express';
import { registerClient } from '../controllers/client'; // Import from your new controller

const router = express.Router();

// Define the POST endpoint
router.post('/register', registerClient);

export default router;