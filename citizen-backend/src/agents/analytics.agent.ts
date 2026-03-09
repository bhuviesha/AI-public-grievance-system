// src/agents/analytics.agent.ts
import { prisma } from '../config/prisma.js';
import { Status } from '@prisma/client';

/**
 * Analytics Agent
 * Computes complaint stats and heatmap data for dashboard
 */
export const getDashboardAnalytics = async () => {
  try {
    // 1️⃣ Total complaints
    const totalComplaints = await prisma.complaint.count();

    // 2️⃣ Status breakdown
    const statusRaw = await prisma.complaint.groupBy({
      by: ['status'],
      _count: { id: true },
    });

    const statusBreakdown: Record<string, number> = {};
    for (const row of statusRaw) {
      statusBreakdown[row.status] = row._count.id;
    }

    // 3️⃣ Heatmap data (only complaints with latitude/longitude)
    const rawHeatmap = await prisma.complaint.findMany({
      where: {
        latitude: { not: null },
        longitude: { not: null },
      },
      select: {
        latitude: true,
        longitude: true,
        status: true,
        priority: true,
        category: true,
      },
    });

    const heatmapData = rawHeatmap.map(c => ({
      lat: c.latitude!,
      lng: c.longitude!,
      status: c.status,
      priority: c.priority,
      category: c.category,
    }));

    return {
      totalComplaints,
      statusBreakdown,
      heatmapData,
      timestamp: new Date(),
    };
  } catch (error) {
    console.error('Analytics Agent Error:', error);
    throw new Error('Failed to compute analytics');
  }
};