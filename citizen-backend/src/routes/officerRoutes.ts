// src/routes/officerRoutes.ts
import { Router } from 'express';
import { getAssignedComplaints, updateComplaintStatus } from '../controllers/officerController.js';
import { authMiddleware } from '../middleware/auth.js';
import { roleCheck } from '../middleware/roleCheck.js';

const router = Router();

// Apply middleware to all officer routes
router.use(authMiddleware);
router.use(roleCheck('OFFICER'));

// GET all complaints assigned to the logged-in officer
router.get('/assigned-complaints', getAssignedComplaints);

// PATCH to update status of a complaint
router.patch('/complaints/:id/status', updateComplaintStatus);

export default router;