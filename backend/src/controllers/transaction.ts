import type { Request, Response } from 'express';
import db from '../config/db.js';

export const processTransaction = async (req: Request, res: Response) => {
    const { 
        p_AccNum, 
        p_Type, 
        p_Category, 
        p_Amount, 
        p_RelatedAcc 
    } = req.body;

    try {
        // Call the procedure you see in your phpMyAdmin
        const sql = `CALL sp_HandleTransaction(?, ?, ?, ?, ?)`;
        
        await db.query(sql, [
            p_AccNum, 
            p_Type, 
            p_Category, 
            p_Amount, 
            p_RelatedAcc || null // Ensures empty string becomes NULL for DB
        ]);

        res.status(200).json({ 
            success: true, 
            message: "Transaction Authorized and Ledger Updated" 
        });

    } catch (error: any) {
        console.error("Transaction Error:", error.message);
        res.status(400).json({ 
            success: false, 
            error: error.message 
        });
    }
};