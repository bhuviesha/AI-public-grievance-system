// src/routes/citizenRoutes.ts
import { Router } from 'express';
import { submitComplaint, getMyComplaints, trackComplaint } from '../controllers/citizenController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// Protect all routes
router.use(authMiddleware);

router.post('/complaints', submitComplaint);
router.get('/complaints', getMyComplaints);
router.get('/complaints/:id', trackComplaint);

export default router;