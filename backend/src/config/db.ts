import mysql from 'mysql2/promise';
// This 'type' keyword tells Node not to look for 'Pool' at runtime
import type { Pool } from 'mysql2/promise'; 
import dotenv from 'dotenv';

dotenv.config();

// Define the pool with the type
const db: Pool = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root', 
    database: process.env.DB_NAME || 'core_banking',
    port: Number(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export const testConnection = async (): Promise<void> => {
    try {
        await db.query('SELECT 1 + 1 AS result');
        console.log('✅ Connected to MySQL Database (core_banking)');
    } catch (err: any) {
        console.error('❌ Database connection failed:', err.message);
    }
};
  
export default db;