import express from 'express';
import { createAccount } from '../controllers/account.js'; 

const router = express.Router();

// POST /api/accounts/create
router.post('/create', createAccount);

export default router;