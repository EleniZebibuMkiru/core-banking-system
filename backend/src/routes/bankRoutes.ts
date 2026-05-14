import express from 'express';
import { 
    openAccount, 
    postTransaction, 
    getDashboardStats 
} from '../controllers/bank.js'; // Ensure the .js extension and correct filename

const router = express.Router();

/**
 * @route   POST /api/bank/accounts/open
 * @desc    Calls sp_CreateAccount
 */
router.post('/accounts/open', openAccount);

/**
 * @route   POST /api/bank/transactions/post
 * @desc    Calls sp_HandleTransaction (Handles Cash & Transfers)
 */
router.post('/transactions/post', postTransaction);

/**
 * @route   GET /api/bank/stats
 * @desc    Calls sp_GetDashboardDetailed
 */
router.get('/stats', getDashboardStats);

export default router;