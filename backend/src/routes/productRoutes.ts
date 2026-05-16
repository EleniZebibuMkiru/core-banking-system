import express from 'express';
import type { Request, Response } from 'express';
import db from '../config/db.js';

const router = express.Router();

// 1. Create a new banking product (Updated with your 6 core fields)
router.post('/add', async (req: Request, res: Response) => {
    const { 
        productId, 
        productName, 
        productType,     // 'Saving' or 'Loan'
        activeFromDate, 
        expiryDate, 
        minimumBalance 
    } = req.body;

    try {
        await db.execute(
            'CALL sp_CreateProduct(?, ?, ?, ?, ?, ?)',
            [
                productId, 
                productName, 
                productType, 
                activeFromDate, 
                expiryDate, 
                minimumBalance || 0
            ]
        );
        res.status(201).json({ success: true, message: "Banking product created successfully!" });
    } catch (error: any) {
        if (error.errno === 1062) {
            return res.status(400).json({ success: false, error: "A product with this ID already exists." });
        }
        res.status(400).json({ success: false, error: error.sqlMessage || error.message });
    }
});

// 2. Update an existing product configuration
router.put('/update/:id', async (req: Request, res: Response) => {
    const { id } = req.params;
    const { productName, productType, activeFromDate, expiryDate, minimumBalance } = req.body;

    try {
        const sql = `
            UPDATE products 
            SET ProductName = COALESCE(?, ProductName),
                ProductType = COALESCE(?, ProductType),
                ActiveFromDate = COALESCE(?, ActiveFromDate),
                ExpiryDate = COALESCE(?, ExpiryDate),
                MinimumBalance = COALESCE(?, MinimumBalance)
            WHERE ProductId = ?`;
            
        await db.execute(sql, [productName, productType, activeFromDate, expiryDate, minimumBalance, id]);
        res.json({ success: true, message: "Product configuration updated successfully!" });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 3. Get all products (Used for dropdowns in Account Opening or Maintenance pages)
router.get('/all', async (_req: Request, res: Response) => {
    try {
        const [rows]: any = await db.execute('SELECT * FROM products');
        res.json({ success: true, data: rows });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;