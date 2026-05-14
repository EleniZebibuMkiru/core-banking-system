import type { Request, Response } from 'express';
import db from '../config/db';

/**
 * Controller to handle opening a new bank account.
 * Calls the updated sp_CreateAccount procedure.
 */
export const createAccount = async (req: Request, res: Response) => {
    const { 
        p_ClientId, 
        p_ProductId, 
        p_BranchId, 
        p_InitialDeposit 
    } = req.body;

    try {
        const sql = `CALL sp_CreateAccount(?, ?, ?, ?)`;
        
        const [rows]: any = await db.query(sql, [
            p_ClientId, 
            p_ProductId, 
            p_BranchId, 
            p_InitialDeposit
        ]);

        // Accessing the first result set and the first row
        // Our procedure returns "SELECT p_Status AS message"
        const result = rows[0][0];

        if (!result || !result.message) {
            throw new Error("Invalid response from database procedure.");
        }

        const statusMessage = result.message;

        // Check for 'REJECTED' or 'ERROR' tags from the procedure
        if (statusMessage.includes('REJECTED') || statusMessage.includes('ERROR')) {
            return res.status(400).json({ 
                success: false, 
                error: statusMessage 
            });
        }

        // Successfully created!
        res.status(201).json({ 
            success: true, 
            message: statusMessage 
        });
    } catch (error: any) {
        console.error("Account Creation Error:", error.message);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};