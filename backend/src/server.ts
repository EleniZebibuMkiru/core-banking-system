import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Internal imports - removing .js for tsx compatibility
import db from './config/db';
import authRoutes from './routes/authRoutes';
import clientRoutes from './routes/clientRoutes';
import bankRoutes from './routes/bankRoutes';
import accountRoutes from './routes/accountRoutes';
import transactionRoutes from './routes/transaction'; 
import staffRoutes from './routes/staffRoutes.js'; // Use correct filename and .js extension for ESM

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); 
app.use(express.json());

// --- Routes Configuration ---
app.use('/api/auth', authRoutes);           // Login / Logout
app.use('/api/clients', clientRoutes);     // Client Management
app.use('/api/bank', bankRoutes);           // Branch/Bank info
app.use('/api/accounts', accountRoutes);   // Savings/Current accounts
app.use('/api/transactions', transactionRoutes); // Deposits/Withdrawals
app.use('/api/staff', staffRoutes);         // Staff Registration & Management

app.get('/', (req, res) => {
    res.send('Core Banking System API is Running...');
});

// --- Server Lifecycle ---
const startServer = async () => {
    try {
        // Test Database Connection
        const connection = await db.getConnection();
        console.log("-----------------------------------------");
        console.log("✅ Database Connected: core_banking");
        connection.release();

        // Start Listening
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📍 Ready for requests from Addis Ababa`);
            console.log("-----------------------------------------");
        });
    } catch (error: any) {
        console.error("-----------------------------------------");
        console.error("❌ CRITICAL: Database Connection Failed!");
        console.error("Error Trace:", error.message);
        console.log("-----------------------------------------");
        process.exit(1);
    }
};

startServer();