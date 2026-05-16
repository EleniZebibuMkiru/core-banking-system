import express from 'express';
import db from '../config/db.js';
import registerStaff from '../controllers/staff.js';

const router = express.Router();

// GET /api/staff - List all staff
router.get('/', async (req, res) => {
	try {
		const [rows]: any = await db.query('SELECT UserId, Username, Email, RoleId FROM system_users');
		res.json({ staff: rows });
	} catch (error: any) {
		res.status(500).json({ error: error.message });
	}
});

// POST /api/staff/register - Register new staff
router.post('/register', registerStaff);

// DELETE /api/staff/:id - Delete staff
router.delete('/:id', async (req, res) => {
	const { id } = req.params;
	try {
		const [rows]: any = await db.query('CALL sp_DeleteStaff(?)', [id]);
		const resultSet = Array.isArray(rows) ? rows[0] : rows;
		const result = Array.isArray(resultSet) ? resultSet[0] : resultSet;

		res.json({
			success: Boolean(result?.success),
			message: result?.message || 'Staff deletion completed.',
		});
	} catch (error: any) {
		res.status(500).json({ success: false, message: error.message });
	}
});

// PUT /api/staff/:id/role - Assign/change role
router.put('/:id/role', async (req, res) => {
	const { id } = req.params;
	const { roleId } = req.body;
	try {
		await db.query('UPDATE system_users SET RoleId = ? WHERE UserId = ?', [roleId, id]);
		res.json({ success: true });
	} catch (error: any) {
		res.status(500).json({ success: false, message: error.message });
	}
});

export default router;