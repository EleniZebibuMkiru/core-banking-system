import type { Request, Response } from 'express';
import db from '../config/db';

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        // 1. Call the updated login procedure
        // Note: Using await db.query returns [rows, fields]
        const [result]: any = await db.query('CALL sp_ValidateUser(?, ?)', [email, password]);

        // 2. Procedures in mysql2 return a nested array: result[0] contains our data rows
        const users = result[0];

        if (!users || users.length === 0) {
            // This triggers the 401 Unauthorized if no match is found
            return res.status(401).json({ 
                success: false, 
                message: "Invalid email or password." 
            });
        }
        

        const user = users[0];

        // 3. Successful Login
        return res.status(200).json({
            success: true,
            message: `Welcome back, ${user.FirstName || user.Username}!`,
            user: {
                id: user.UserId,
                username: user.Username,
                email: user.Email,
                roleId: user.RoleId,
                roleName: user.RoleName,
                firstName: user.FirstName,
                lastName: user.LastName
            }
        });

    } catch (error: any) {
        console.error("Login Error:", error.message);
        res.status(500).json({ 
            success: false, 
            message: "Internal server error during login." 
        });
    }
};
