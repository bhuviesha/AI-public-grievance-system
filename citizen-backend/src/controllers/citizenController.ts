// src/controllers/citizenController.ts
import { type Response } from 'express';
import { Status } from '@prisma/client';
import { prisma } from '../config/prisma.js';
import { type AuthRequest } from '../middleware/auth.js';
import { categorizeComplaint as categorizeAgent } from '../agents/categorization.agent.js';
import { determinePriority } from '../agents/prioritization.agent.js';

/**
 * Submit a new complaint (Citizen Module)
 */
export const submitComplaint = async (req: AuthRequest, res: Response) => {
  let { title, description, location, latitude, longitude } = req.body;

  const userId = req.user?.id;
  console.log(`📝 [Citizen]: User ${userId} is submitting a new complaint.`);

  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  if (!title || !description)
    return res.status(400).json({ error: 'Title and description required' });

  // Normalize string[] to string
  if (Array.isArray(title)) title = title[0];
  if (Array.isArray(description)) description = description[0];
  if (Array.isArray(location)) location = location[0];
  if (Array.isArray(latitude)) latitude = latitude[0];
  if (Array.isArray(longitude)) longitude = longitude[0];

  try {
    // 1️⃣ Categorize complaint using AI agent
    console.log('🤖 [Agent]: Categorizing complaint...');
    const category = categorizeAgent(title, description);

    // 2️⃣ Determine priority using Priority Agent
    console.log('⚖️ [Agent]: Determining priority...');
    const priority = determinePriority(title, description, category);

    // 3️⃣ Create complaint in database
    const newComplaint = await prisma.complaint.create({
      data: {
        title,
        description,
        category,
        priority, 
        location: location || 'Unknown',
        status: Status.PENDING,
        citizenId: userId,
        latitude: latitude !== undefined ? Number(latitude) : null,
        longitude: longitude !== undefined ? Number(longitude) : null,
      },
    });

    console.log(`✅ [Citizen Success]: Complaint created: ${newComplaint.id}`);
    res.status(201).json({ message: 'Complaint submitted', complaint: newComplaint });
  } catch (error) {
    console.error('❌ Submit Complaint Error:', error);
    res.status(500).json({ error: 'Failed to submit complaint' });
  }
};

/**
 * Get all complaints submitted by logged-in citizen
 */
export const getMyComplaints = async (req: AuthRequest, res: Response) => {
  const userId = req.user?.id;
  console.log(`👤 [Citizen]: Fetching all complaints for User: ${userId}`);
  
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const complaints = await prisma.complaint.findMany({
      where: { citizenId: userId },
      orderBy: { createdAt: 'desc' },
      include: {
        officer: { select: { name: true, role: true } } // Added so user can see assigned officer
      }
    });
    console.log(`✅ [Citizen Success]: Found ${complaints.length} complaints.`);
    res.json(complaints);
  } catch (error) {
    console.error('❌ Get My Complaints Error:', error);
    res.status(500).json({ error: 'Failed to fetch complaints' });
  }
};

/**
 * Track a specific complaint by ID
 */
export const trackComplaint = async (req: AuthRequest, res: Response) => {
  let { id } = req.params;
  console.log(`🔍 [Citizen]: Tracking complaint ID: ${id}`);

  if (Array.isArray(id)) id = id[0];
  if (!id) return res.status(400).json({ error: 'Complaint ID is required' });

  try {
    const complaint = await prisma.complaint.findUnique({ 
      where: { id },
      include: {
        officer: { select: { name: true, email: true } } // Added for details view
      }
    });

    if (!complaint) {
      console.log('❌ [Citizen Fail]: Complaint not found.');
      return res.status(404).json({ error: 'Complaint not found' });
    }

    console.log(`✅ [Citizen Success]: Details fetched for ${id}`);
    res.json({
      id: complaint.id,
      title: complaint.title,
      description: complaint.description,
      category: complaint.category,
      status: complaint.status,
      priority: complaint.priority,
      location: complaint.location,
      latitude: complaint.latitude ?? null,
      longitude: complaint.longitude ?? null,
      assignedOfficer: complaint.officer?.name ?? 'Not Assigned Yet', // Shows name instead of ID
      createdAt: complaint.createdAt,
      updatedAt: complaint.updatedAt,
    });
  } catch (error) {
    console.error('❌ Track Complaint Error:', error);
    res.status(500).json({ error: 'Failed to track complaint' });
  }
};

/**
 * Update complaint status (Officer Module)
 */
export const updateComplaintStatus = async (req: AuthRequest, res: Response) => {
  let { id } = req.params;
  let { status } = req.body;
  console.log(`🔄 [System]: Updating Status for ${id} to ${status}`);

  if (Array.isArray(id)) id = id[0];
  if (Array.isArray(status)) status = status[0];
  if (!id || !status) return res.status(400).json({ error: 'ID and status required' });

  if (!Object.values(Status).includes(status as Status))
    return res.status(400).json({ error: 'Invalid status value' });

  try {
    const updated = await prisma.complaint.update({
      where: { id },
      data: { status: status as Status },
    });

    console.log(`✅ [System Success]: ${id} is now ${status}`);
    res.json({ message: 'Status updated successfully', updated });
  } catch (error) {
    console.error('❌ Update Complaint Status Error:', error);
    res.status(400).json({ error: 'Update failed. Check ID or status value.' });
  }
};
