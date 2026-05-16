import type { Request, Response } from 'express';
import db from '../config/db.js';

export const createProduct = async (req: Request, res: Response) => {
    const { productId, productName, productType, activeFromDate, expiryDate, minimumBalance } = req.body;

    try {
        const sql = `CALL sp_CreateProduct(?, ?, ?, ?, ?, ?)`;
        const params = [productId, productName, productType, activeFromDate, expiryDate, minimumBalance];

        await db.query(sql, params);

        return res.status(201).json({ 
            success: true, 
            message: "Banking product deployed successfully to the system." 
        });
    } catch (error: any) {
        if (error.errno === 1062) {
            return res.status(400).json({ success: false, message: "A product with this ID already exists." });
        }
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    const { id } = req.params; // Grab product ID from route URL
    const { productName, productType, activeFromDate, expiryDate, minimumBalance } = req.body;

    try {
        // SQL Statement for updating details safely
        const sql = `
            UPDATE products 
            SET ProductName = COALESCE(?, ProductName),
                ProductType = COALESCE(?, ProductType),
                ActiveFromDate = COALESCE(?, ActiveFromDate),
                ExpiryDate = COALESCE(?, ExpiryDate),
                MinimumBalance = COALESCE(?, MinimumBalance)
            WHERE ProductId = ?`;
            
        await db.query(sql, [productName, productType, activeFromDate, expiryDate, minimumBalance, id]);

        return res.json({ success: true, message: "Product configuration updated successfully." });
    } catch (error: any) {
        return res.status(500).json({ success: false, message: error.message });
    }
};
