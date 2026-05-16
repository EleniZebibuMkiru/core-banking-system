import type { Request, Response } from 'express';
import db from '../config/db.js'; // Ensure .js extension if using ESM

// 1. REGISTER CLIENT
export const registerClient = async (req: Request, res: Response) => {
    const { 
        p_Name, p_DOB, p_TypeId, p_Address, p_Phone, p_Email,
        p_Category, p_Branch, p_Status, p_FirstName, 
        p_MiddleName, p_LastName, p_Gender, p_OrgName, p_TIN 
    } = req.body;

    try {
        const normalizePhone = (value: any) => (value ? String(value).replace(/[^0-9]/g, '') : '');
        const normalizedPhone = normalizePhone(p_Phone);
        const normalizedEmail = typeof p_Email === 'string' ? p_Email.trim().toLowerCase() : '';

        if (normalizedPhone) {
            const [phoneRows]: any = await db.query(
                "SELECT ClientId, Phone FROM clients WHERE REGEXP_REPLACE(IFNULL(Phone,''), '[^0-9]', '') = ? LIMIT 1",
                [normalizedPhone]
            );

            if (phoneRows && phoneRows.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'This phone number is already used by another client.'
                });
            }
        }

        if (normalizedEmail) {
            const [emailRows]: any = await db.query(
                'SELECT ClientId, Email FROM clients WHERE LOWER(TRIM(IFNULL(Email, ""))) = ? LIMIT 1',
                [normalizedEmail]
            );

            if (emailRows && emailRows.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'This email is already used by another client.'
                });
            }
        }

        const sql = `CALL sp_RegisterClient(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        const params = [
            p_Name, p_TypeId || 1, p_Address, p_Phone, p_Email || null, 
            p_Category, p_Branch || 'Main', p_Status || 'Active',
            p_FirstName || null, p_MiddleName || null, p_LastName || null, 
            p_Gender || null, p_OrgName || null, p_TIN || null, p_DOB 
        ];

        const [resultSets]: any = await db.query(sql, params);
        const dbResponse = resultSets[0][0];

        if (dbResponse.success === 0) {
            return res.status(400).json({ success: false, message: dbResponse.message });
        }
        res.status(201).json({ success: true, message: dbResponse.message });
    } catch (error: any) {
        const message = String(error?.message || '');

        if (error.errno === 1062 || message.includes('Duplicate entry')) {
            if (message.toLowerCase().includes('email')) {
                return res.status(400).json({ success: false, message: 'This email is already used by another client.' });
            }

            if (message.toLowerCase().includes('phone')) {
                return res.status(400).json({ success: false, message: 'This phone number is already used by another client.' });
            }

            return res.status(400).json({ success: false, message: 'Phone number or email already registered.' });
        }

        res.status(500).json({ success: false, error: error.message });
    }
};

// 2. SEARCH CLIENT (Missing this causes the error)
export const searchClient = async (req: Request, res: Response) => {
    const phone = typeof req.query.phone === 'string' ? req.query.phone.trim() : '';
    try {
        const [rows]: any = await db.query(
            "SELECT * FROM clients WHERE Phone = ?", [phone]
        );
        if (rows.length === 0) return res.status(404).json({ success: false, message: 'Not found' });
        res.json({ success: true, client: rows[0] });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. INSPECT CLIENTS (This is exactly what the error is complaining about!)
export const inspectClients = async (_req: Request, res: Response) => {
    try {
        const [rows]: any = await db.query('SELECT * FROM clients LIMIT 10');
        return res.json({ success: true, sample: rows });
    } catch (error: any) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// 4. UPDATE CLIENT
export const updateClient = async (req: Request, res: Response) => {
    const clientId = req.params.id;
    const { name, phone, email, address, category, branch, status } = req.body;
    try {
        const sql = `CALL sp_UpdateClient(?, ?, ?, ?, ?, ?, ?, ?)`;
        const params = [clientId, name ?? null, phone ?? null, email ?? null, address ?? null, category ?? null, branch ?? null, status ?? null];
        await db.query(sql, params);
        res.json({ success: true, message: 'Updated successfully' });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};