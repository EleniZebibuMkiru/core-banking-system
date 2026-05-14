import type { Request, Response } from 'express';
import db from '../config/db.js'; // Ensure .js is here for nodenext

/**
 * 1. Open Account
 * Uses the updated logic where the procedure returns the message directly.
 */
export const openAccount = async (req: Request, res: Response) => {
    // Note: We use the names from your frontend payload
    const { p_ClientId, p_ProductId, p_BranchId, p_InitialDeposit } = req.body;
    
    try {
        // Calling sp_CreateAccount (the name we used in the SQL step)
        const [rows]: any = await db.query('CALL sp_CreateAccount(?, ?, ?, ?)', [
            p_ClientId, 
            p_ProductId, 
            p_BranchId, 
            p_InitialDeposit || 0
        ]);
        
        // Accessing the 'message' column from the first row of the first result set
        const statusMessage = rows[0][0].message;

        res.status(statusMessage.includes('REJECTED') ? 400 : 201).json({ 
            message: statusMessage 
        });
    } catch (error: any) {
        console.error("Account Opening Error:", error.message);
        res.status(500).json({ error: "Internal Database Error" });
    }
};

/**
 * 2. Post Transaction
 * Handles Ledger entries (Cash or Transfers).
 */
export const postTransaction = async (req: Request, res: Response) => {
    const { p_AccNum, p_Type, p_Category, p_Amount, p_RelatedAcc } = req.body;

    try {
        // Calling the procedure that handles the START TRANSACTION logic
        await db.query('CALL sp_HandleTransaction(?, ?, ?, ?, ?)', [
            p_AccNum, 
            p_Type, 
            p_Category, 
            p_Amount, 
            p_RelatedAcc || null
        ]);

        res.status(200).json({ 
            success: true, 
            message: `Successfully posted ${p_Category} transaction.` 
        });
    } catch (error: any) {
        console.error("Transaction Error:", error.message);
        res.status(400).json({ error: error.message });
    }
};

/**
 * 3. Get Dashboard Detailed Statistics
 * Perfectly maps to your 4-part SQL result sets (A, B, C, D, E).
 */
export const getDashboardStats = async (req: Request, res: Response) => {
    try {
        // Using the detailed procedure we just created
        const [rows]: any = await db.query('CALL sp_GetDashboardDetailed()');
        
        /**
         * Mapping according to your SQL structure:
         * rows[0] -> Growth (Week/Month)
         * rows[1] -> Split (Cash/Transfer)
         * rows[2] -> Top 5 Transactions
         * rows[3] -> Top 5 Accounts
         */
        res.json({
            clientGrowth: rows[0][0],       // Guideline A
            transactionActivity: rows[1][0], // Guidelines B & C
            topTransactions: rows[2],       // Guideline D
            highValueAccounts: rows[3]      // Guideline E
        }); 
    } catch (error: any) {
        console.error("Dashboard Error:", error.message);
        res.status(500).json({ error: "Could not retrieve dashboard data." });
    }
};