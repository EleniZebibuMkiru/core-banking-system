import express from 'express';
import { processTransaction } from '../controllers/transaction.js';

const router = express.Router();

router.post('/process', processTransaction);

export default router;