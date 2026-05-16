import type { Request, Response } from 'express';
import db from '../config/db.js';
export const registerStaff = async (req: Request, res: Response) => {
    const { 
        firstName, lastName, username, email, 
        password, roleId, branchId, adminId 
    } = req.body;

    // 1. Pre-validation
    if (!firstName || !lastName || !adminId || !password) {
        return res.status(400).json({ 
            success: false, 
            message: "Missing required fields (Names, Password, or Admin ID)" 
        });
    }
    try {
        // 2. Execute Procedure
        await db.query('SET @response = 0');
        await db.query(
            'CALL sp_RegisterStaff(?, ?, ?, ?, ?, ?, ?, ?, @response)',
            [firstName, lastName, username, email, password, roleId, branchId, adminId]
        );

        // 3. Get the Response Code
        const [rows]: any = await db.query('SELECT @response AS code');
        const code = rows[0].code; // Simplified extraction

        // 4. Handle all scenarios including the new Duplicate Password check
        switch (code) {
            case 0:
                return res.status(201).json({ 
                    success: true, 
                    message: `Staff member ${username} registered successfully!` 
                });
            case 1:
                return res.status(400).json({ 
                    success: false, 
                    message: "Registration failed: This email is already in use." 
                });
            case 3:
                return res.status(400).json({ 
                    success: false, 
                    message: "Registration failed: This username is already taken." 
                });
            case 4:
                return res.status(400).json({ 
                    success: false, 
                    message: "Security Error: This password has already been used by another staff member. Please choose a unique password." 
                });
            default:
                return res.status(400).json({ 
                    success: false, 
                    message: "Registration failed. Please check your inputs." 
                });
        }

    } catch (error: any) {
        console.error("DB Error:", error.message);
        res.status(500).json({ 
            success: false, 
            message: "Database connection error. Ensure your MySQL server is running." 
        });
    }
};

export default registerStaff;