import express from 'express';
import { registerClient, searchClient, inspectClients, updateClient } from '../controllers/client.js'; // Import from your new controller

const router = express.Router();

// Define the POST endpoint
router.post('/register', registerClient);

// GET /api/clients/search?phone=...&accountNumber=...
router.get('/search', searchClient);

// GET /api/clients/inspect - Debug: show columns and sample rows
router.get('/inspect', inspectClients);

// PUT /api/clients/:id - update client using stored procedure
router.put('/:id', updateClient);

export default router;