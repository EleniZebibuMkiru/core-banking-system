import express from 'express';
import type { Request, Response } from 'express';
import db from '../config/db.js';

const router = express.Router();

// Create a new product
router.post('/add', async (req: Request, res: Response) => {
    const { productId, productName, interestRate, description } = req.body;

    try {
        await db.execute(
            'CALL sp_CreateProduct(?, ?, ?, ?)',
            [productId, productName, interestRate || 0, description]
        );
        res.status(201).json({ success: true, message: "Product created successfully!" });
    } catch (error: any) {
        res.status(400).json({ success: false, error: error.sqlMessage || error.message });
    }
});

// Get all products (Used for the dropdown in the Account Opening page)
router.get('/all', async (_req: Request, res: Response) => {
    try {
        const [rows]: any = await db.execute('SELECT * FROM products');
        res.json({ success: true, data: rows });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;