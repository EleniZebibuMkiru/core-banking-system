import type { Request, Response } from 'express';
import db from '../config/db';

/**
 * Controller to handle full client registration.
 * The ClientId is handled automatically by the database (Auto-Increment).
 */
export const registerClient = async (req: Request, res: Response) => {
    const { 
        p_Name, 
        p_DOB, 
        p_TypeId, 
        p_Address, 
        p_Phone, 
        p_Email,
        p_Category, 
        p_Branch, 
        p_Status,
        p_FirstName, 
        p_MiddleName, 
        p_LastName, 
        p_Gender,
        p_OrgName, 
        p_TIN 
    } = req.body;

    try {
        // Calling the stored procedure with 15 parameters (no ClientId)
        const sql = `CALL sp_RegisterClientFull(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        
        const params = [
            p_Name,                      // 1
            p_DOB,                       // 2
            p_TypeId || 1,               // 3
            p_Address,                   // 4
            p_Phone,                     // 5
            p_Email || null,             // 6
            p_Category,                  // 7
            p_Branch || 'Main',          // 8
            p_Status || 'Active',        // 9
            p_FirstName || null,         // 10
            p_MiddleName || null,        // 11
            p_LastName || null,          // 12
            p_Gender || null,            // 13
            p_OrgName || null,           // 14
            p_TIN || null                // 15
        ];

        await db.query(sql, params);

        res.status(201).json({ 
            success: true, 
            message: "Client registered successfully. ID assigned automatically by the system." 
        });
    } catch (error: any) {
        console.error("Database Error:", error.message);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
};