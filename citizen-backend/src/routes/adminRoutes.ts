// src/routes/adminRoutes.ts
import { Router } from 'express';
import { getAllUsers, updateUserRole, getAnalytics, getAllComplaints, assignComplaintToOfficer} from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/auth.js';
import { roleCheck } from '../middleware/roleCheck.js';

const router = Router();

// Admin-only routes
// All admin routes must be authenticated & admin role
router.use(authMiddleware);
router.use(roleCheck('ADMIN'));



router.get('/users', getAllUsers);
router.patch('/users/role', updateUserRole);
router.get('/analytics', getAnalytics);
// Complaints
router.get('/complaints', getAllComplaints);
router.patch('/assign-complaint/:complaintId', assignComplaintToOfficer);



export default router;