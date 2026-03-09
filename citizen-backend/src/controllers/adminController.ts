// src/controllers/adminController.ts
import { type Request, type Response } from 'express';
import { Role, Status } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { type AuthRequest } from '../middleware/auth.js';
import { getDashboardAnalytics } from '../agents/analytics.agent.js';

export const getAnalyticsDashboard = async (req: AuthRequest, res: Response) => {
  console.log('📊 [Admin]: Fetching dashboard analytics agent data...');
  try {
    const analytics = await getDashboardAnalytics();
    res.json(analytics);
  } catch (error) {
    console.error('❌ Get Dashboard Analytics Error:', error);
    res.status(500).json({ error: 'Failed to load analytics' });
  }
};

/**
 * Get all users (citizens, officers, admins)
 */
export const getAllUsers = async (_req: AuthRequest, res: Response) => {
  console.log('👥 [Admin]: Fetching all users from database...');
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });
    console.log(`✅ [Admin]: Found ${users.length} users.`);
    res.json(users);
  } catch (error) {
    console.error('❌ Get All Users Error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

/**
 * Update user role
 */
export const updateUserRole = async (req: AuthRequest, res: Response) => {
  let { userId, role } = req.body;
  console.log(`🛠️ [Admin]: Role update request for User: ${userId} to Role: ${role}`);

  if (Array.isArray(userId)) userId = userId[0];
  if (Array.isArray(role)) role = role[0];

  if (!userId || !role) {
    console.log('⚠️ [Admin]: Missing userId or role in request body');
    return res.status(400).json({ error: 'User ID and Role are required' });
  }

  if (!Object.values(Role).includes(role as Role)) {
    console.log(`⚠️ [Admin]: Invalid role provided: ${role}`);
    return res.status(400).json({ error: `Role must be one of: ${Object.values(Role).join(', ')}` });
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { role: role as Role },
    });
    console.log(`✅ [Admin]: Role successfully updated for ${updatedUser.email}`);
    res.json({ message: 'User role updated', user: updatedUser });
  } catch (error) {
    console.error('❌ Update User Role Error:', error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
};

/**
 * Get analytics for dashboard
 */
export const getAnalytics = async (_req: AuthRequest, res: Response) => {
  console.log('📈 [Admin]: Calculating standard dashboard analytics...');
  try {
    const totalComplaints = await prisma.complaint.count();

    const statusBreakdownRaw = await prisma.complaint.groupBy({
      by: ['status'],
      _count: { id: true },
    });

    const statusBreakdown: Record<string, number> = {};
    for (const row of statusBreakdownRaw) {
      statusBreakdown[row.status] = row._count.id;
    }

    const coordinates = await prisma.complaint.findMany({
      where: {
        latitude: { not: null },
        longitude: { not: null },
      },
      select: { latitude: true, longitude: true },
    });

    console.log('✅ [Admin]: Analytics calculated successfully.');
    res.json({
      totalComplaints,
      statusBreakdown,
      heatmap: coordinates.map(c => ({
        lat: c.latitude!,
        lng: c.longitude!,
      })),
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('❌ Get Analytics Error:', error);
    res.status(500).json({ error: 'Failed to load analytics' });
  }
};

/**
 * Assign a complaint to an officer (Admin only)
 */
export const assignComplaintToOfficer = async (req: AuthRequest, res: Response) => {
  let { complaintId } = req.params;
  let { officerId } = req.body;

  console.log(`📋 [Admin]: Assigning Complaint ${complaintId} to Officer ${officerId}`);

  if (Array.isArray(complaintId)) complaintId = complaintId[0];
  if (Array.isArray(officerId)) officerId = officerId[0];

  if (!complaintId || !officerId) {
    console.log('⚠️ [Admin]: Assignment failed - missing complaintId or officerId');
    return res.status(400).json({ error: 'Complaint ID and Officer ID are required' });
  }

  try {
    console.log(`🔍 [Admin]: Verifying officer role for ID: ${officerId}`);
    const officer = await prisma.user.findUnique({
      where: { id: officerId },
      select: { id: true, role: true, name: true },
    });

    if (!officer || officer.role !== Role.OFFICER) {
      console.log(`❌ [Admin]: User ${officerId} not found or is not an OFFICER`);
      return res.status(404).json({ error: 'Officer not found or invalid role' });
    }

    console.log(`🔄 [Admin]: Updating complaint ${complaintId} in DB...`);
    const updatedComplaint = await prisma.complaint.update({
      where: { id: complaintId },
      data: {
        officerId,
        status: Status.IN_PROGRESS, 
      },
      include: {
        citizen: { select: { id: true, name: true, email: true } },
        officer: { select: { id: true, name: true, email: true } },
      },
    });
   
    console.log(`✅ [Admin]: Complaint successfully assigned to ${officer.name}`);
    res.json({
      message: 'Complaint assigned',
      complaint: updatedComplaint,
    });
  } catch (error) {
    console.error('❌ Assign Complaint Error:', error);
    res.status(500).json({ error: 'Failed to assign complaint' });
  }
};

/**
 * Get all complaints (Admin only)
 */
export const getAllComplaints = async (_req: AuthRequest, res: Response) => {
  console.log('📝 [Admin]: Fetching all complaints list...');
  try {
    const complaints = await prisma.complaint.findMany({
      orderBy: { createdAt: 'desc' }, 
      include: {
        citizen: { select: { id: true, name: true, email: true } },
        officer: { select: { id: true, name: true, email: true } },
      },
    });

    if (complaints.length === 0) {
      console.log('📝 [Admin]: No complaints found in system.');
      return res.json({ message: 'No complaints found', complaints: [] });
    }

    console.log(`✅ [Admin]: Returning ${complaints.length} complaints.`);
    res.json({ complaints });
  } catch (error) {
    console.error('❌ Get All Complaints Error:', error);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
};
