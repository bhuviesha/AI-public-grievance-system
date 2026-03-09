// src/controllers/officerController.ts
import { type Request, type Response } from 'express';
import { Status } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { type AuthRequest } from '../middleware/auth.js';

/**
 * Get all complaints assigned to the logged-in officer
 */
export const getAssignedComplaints = async (req: AuthRequest, res: Response) => {
  const officerId = req.user?.id;
  console.log(`📋 [Officer]: Fetching assigned complaints for Officer ID: ${officerId}`);

  if (!officerId) {
    console.log('❌ [Officer Fail]: Unauthorized - No user ID in request');
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const complaints = await prisma.complaint.findMany({
      where: { officerId },
      orderBy: { createdAt: 'desc' },
      include: {
        citizen: { select: { name: true, email: true } }
      }
    });

    console.log(`✅ [Officer Success]: Found ${complaints.length} complaints for this officer.`);
    res.json(complaints);
  } catch (error) {
    console.error('❌ Get Assigned Complaints Error:', error);
    res.status(500).json({ error: 'Failed to fetch assigned complaints' });
  }
};

/**
 * Update status of a complaint
 */
export const updateComplaintStatus = async (req: AuthRequest, res: Response) => {
  let { id } = req.params;
  let { status } = req.body;
  const officerId = req.user?.id;

  console.log(`🔄 [Officer]: Status update request for Complaint ${id} to "${status}"`);

  if (Array.isArray(id)) id = id[0];
  if (!id) {
    console.log('⚠️ [Officer Fail]: Missing Complaint ID');
    return res.status(400).json({ error: 'Complaint ID is required' });
  }

  if (!status || Array.isArray(status)) status = Array.isArray(status) ? status[0] : status;

  if (!Object.values(Status).includes(status as Status)) {
    console.log(`⚠️ [Officer Fail]: Invalid status provided: ${status}`);
    return res.status(400).json({ error: `Status must be one of: ${Object.values(Status).join(', ')}` });
  }

  try {
    // SECURITY CHECK: Verify the complaint belongs to THIS officer
    const existing = await prisma.complaint.findUnique({ where: { id } });
    if (!existing || existing.officerId !== officerId) {
      console.log(`❌ [Officer Forbidden]: Officer ${officerId} tried to update complaint ${id} which is not theirs.`);
      return res.status(403).json({ error: 'Forbidden: You can only update your own assigned complaints' });
    }

    const updatedComplaint = await prisma.complaint.update({
      where: { id },
      data: { status: status as Status },
    });

    console.log(`✅ [Officer Success]: Complaint ${id} updated to ${status}`);
    res.json({ message: 'Complaint status updated', complaint: updatedComplaint });
  } catch (error) {
    console.error('❌ Update Complaint Status Error:', error);
    res.status(500).json({ error: 'Failed to update complaint status' });
  }
};

/**
 * Assign complaint to an officer (Note: Usually an Admin function)
 */
export const assignComplaint = async (req: AuthRequest, res: Response) => {
  let { id } = req.params;
  let { officerId } = req.body;

  console.log(`🔗 [Manual Assign]: Linking Complaint ${id} to Officer ${officerId}`);

  if (Array.isArray(id)) id = id[0];
  if (Array.isArray(officerId)) officerId = officerId[0];

  if (!id || !officerId) {
    console.log('⚠️ [Assign Fail]: Missing ID or OfficerID');
    return res.status(400).json({ error: 'Complaint ID and Officer ID are required' });
  }

  try {
    const updatedComplaint = await prisma.complaint.update({
      where: { id },
      data: { officerId },
    });
    console.log(`✅ [Assign Success]: Complaint ${id} assigned to ${officerId}`);
    res.json({ message: 'Complaint assigned', complaint: updatedComplaint });
  } catch (error) {
    console.error('❌ Assign Complaint Error:', error);
    res.status(500).json({ error: 'Failed to assign complaint' });
  }
};
