import { createTool } from '@mastra/core';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

// Mock campaign data - in production this would connect to real advertising platforms
const CAMPAIGNS_DATABASE = [
  {
    id: 'CAMP-001',
    campaignId: 'CAMP-001',
    name: 'Q4 Holiday Sales Campaign',
    platform: 'google_ads',
    status: 'active',
    budget: 50000.00,
    spent: 32500.75,
    impressions: 1250000,
    clicks: 18750,
    conversions: 567,
    revenue: 142500.00,
    startDate: '2024-11-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    targetAudience: 'Holiday shoppers, age 25-54',
    adGroups: ['Holiday Deals', 'Gift Cards', 'Special Offers'],
    keywords: ['holiday gifts', 'christmas deals', 'black friday'],
    lastUpdated: '2025-10-08T12:30:00Z',
    currency: 'USD',
    ctr: 1.5, // Click-through rate %
    cpc: 1.73, // Cost per click
    cpa: 57.33, // Cost per acquisition
    roas: 4.38, // Return on ad spend
  },
  {
    id: 'CAMP-002',
    campaignId: 'CAMP-002',
    name: 'Spring Product Launch',
    platform: 'facebook_ads',
    status: 'active',
    budget: 25000.00,
    spent: 18750.25,
    impressions: 875000,
    clicks: 12250,
    conversions: 294,
    revenue: 73500.00,
    startDate: '2024-03-01T00:00:00Z',
    endDate: '2024-05-31T23:59:59Z',
    targetAudience: 'Tech enthusiasts, age 18-45',
    adGroups: ['Product Features', 'Early Bird Offers', 'Tech Reviews'],
    keywords: ['new product', 'tech launch', 'innovation'],
    lastUpdated: '2025-10-08T11:15:00Z',
    currency: 'USD',
    ctr: 1.4,
    cpc: 1.53,
    cpa: 63.78,
    roas: 3.92,
  },
  {
    id: 'CAMP-003',
    campaignId: 'CAMP-003',
    name: 'Back to School Campaign',
    platform: 'linkedin_ads',
    status: 'paused',
    budget: 15000.00,
    spent: 14250.00,
    impressions: 425000,
    clicks: 6375,
    conversions: 153,
    revenue: 38250.00,
    startDate: '2024-08-01T00:00:00Z',
    endDate: '2024-09-30T23:59:59Z',
    targetAudience: 'Students and educators',
    adGroups: ['Student Discounts', 'Educational Tools', 'Study Materials'],
    keywords: ['back to school', 'student discount', 'education'],
    lastUpdated: '2025-10-08T10:45:00Z',
    currency: 'USD',
    ctr: 1.5,
    cpc: 2.24,
    cpa: 93.14,
    roas: 2.68,
  },
  {
    id: 'CAMP-004',
    campaignId: 'CAMP-004',
    name: 'Summer Promotion 2024',
    platform: 'tiktok_ads',
    status: 'completed',
    budget: 30000.00,
    spent: 29850.50,
    impressions: 2100000,
    clicks: 31500,
    conversions: 756,
    revenue: 189000.00,
    startDate: '2024-06-01T00:00:00Z',
    endDate: '2024-08-31T23:59:59Z',
    targetAudience: 'Young adults, age 16-30',
    adGroups: ['Summer Vibes', 'Trending Products', 'Influencer Collabs'],
    keywords: ['summer sale', 'trending', 'viral'],
    lastUpdated: '2025-10-08T09:20:00Z',
    currency: 'USD',
    ctr: 1.5,
    cpc: 0.95,
    cpa: 39.51,
    roas: 6.33,
  },
];

export const getCampaignMetricsTool = createTool({
  id: 'get-campaign-metrics',
  description: 'Retrieve campaign performance metrics and analytics data by campaign ID or list all campaigns with optional filtering',
  inputSchema: z.object({
    campaignId: z.string().optional().describe('Specific campaign ID to retrieve (if not provided, returns all campaigns)'),
    platform: z.string().optional().describe('Filter campaigns by platform (google_ads, facebook_ads, linkedin_ads, tiktok_ads)'),
    status: z.string().optional().describe('Filter campaigns by status (active, paused, completed, draft)'),
    dateRange: z.object({
      startDate: z.string().optional().describe('Start date for filtering (ISO 8601 format)'),
      endDate: z.string().optional().describe('End date for filtering (ISO 8601 format)'),
    }).optional().describe('Date range filter for campaigns'),
    minBudget: z.number().optional().describe('Minimum budget filter'),
    maxBudget: z.number().optional().describe('Maximum budget filter'),
    sortBy: z.string().optional().describe('Sort campaigns by field (name, budget, spent, roas, ctr, conversions)'),
    sortOrder: z.enum(['asc', 'desc']).optional().describe('Sort order'),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    campaigns: z.array(z.object({
      id: z.string(),
      campaignId: z.string(),
      name: z.string(),
      platform: z.string(),
      status: z.string(),
      budget: z.number(),
      spent: z.number(),
      impressions: z.number(),
      clicks: z.number(),
      conversions: z.number(),
      revenue: z.number(),
      startDate: z.string(),
      endDate: z.string(),
      targetAudience: z.string(),
      adGroups: z.array(z.string()),
      keywords: z.array(z.string()),
      lastUpdated: z.string(),
      currency: z.string(),
      ctr: z.number(),
      cpc: z.number(),
      cpa: z.number(),
      roas: z.number(),
      // Calculated display fields
      displayBudget: z.string(),
      displaySpent: z.string(),
      displayRevenue: z.string(),
      budgetUtilization: z.number(),
      performanceGrade: z.string(),
      displayStartDate: z.string(),
      displayEndDate: z.string(),
      displayLastUpdated: z.string(),
    })),
    message: z.string(),
    total: z.number(),
    totalBudget: z.number(),
    totalSpent: z.number(),
    totalRevenue: z.number(),
    totalConversions: z.number(),
    aggregateMetrics: z.object({
      averageROAS: z.number(),
      averageCTR: z.number(),
      averageCPC: z.number(),
      averageCPA: z.number(),
      totalImpressions: z.number(),
      totalClicks: z.number(),
    }),
  }),
  execute: async ({ context }) => {
    try {
      const {
        campaignId,
        platform,
        status,
        dateRange,
        minBudget,
        maxBudget,
        sortBy = 'lastUpdated',
        sortOrder = 'desc',
      } = context as {
        campaignId?: string;
        platform?: string;
        status?: string;
        dateRange?: { startDate?: string; endDate?: string };
        minBudget?: number;
        maxBudget?: number;
        sortBy?: string;
        sortOrder?: 'asc' | 'desc';
      };

      let filteredCampaigns = [...CAMPAIGNS_DATABASE];

      // Filter by specific campaign ID
      if (campaignId) {
        const campaign = filteredCampaigns.find(c => c.campaignId === campaignId);
        if (!campaign) {
          return {
            success: false,
            campaigns: [],
            message: `Campaign with ID ${campaignId} not found`,
            total: 0,
            totalBudget: 0,
            totalSpent: 0,
            totalRevenue: 0,
            totalConversions: 0,
            aggregateMetrics: {
              averageROAS: 0,
              averageCTR: 0,
              averageCPC: 0,
              averageCPA: 0,
              totalImpressions: 0,
              totalClicks: 0,
            },
          };
        }
        filteredCampaigns = [campaign];
      }

      // Apply filters
      if (platform) {
        filteredCampaigns = filteredCampaigns.filter(c => c.platform === platform);
      }

      if (status) {
        filteredCampaigns = filteredCampaigns.filter(c => c.status === status);
      }

      if (dateRange?.startDate) {
        const startDate = new Date(dateRange.startDate);
        filteredCampaigns = filteredCampaigns.filter(c => new Date(c.startDate) >= startDate);
      }

      if (dateRange?.endDate) {
        const endDate = new Date(dateRange.endDate);
        filteredCampaigns = filteredCampaigns.filter(c => new Date(c.endDate) <= endDate);
      }

      if (minBudget !== undefined) {
        filteredCampaigns = filteredCampaigns.filter(c => c.budget >= minBudget);
      }

      if (maxBudget !== undefined) {
        filteredCampaigns = filteredCampaigns.filter(c => c.budget <= maxBudget);
      }

      // Sort campaigns
      filteredCampaigns.sort((a, b) => {
        let aValue, bValue;
        
        switch (sortBy) {
          case 'name':
            aValue = a.name.toLowerCase();
            bValue = b.name.toLowerCase();
            break;
          case 'budget':
            aValue = a.budget;
            bValue = b.budget;
            break;
          case 'spent':
            aValue = a.spent;
            bValue = b.spent;
            break;
          case 'roas':
            aValue = a.roas;
            bValue = b.roas;
            break;
          case 'ctr':
            aValue = a.ctr;
            bValue = b.ctr;
            break;
          case 'conversions':
            aValue = a.conversions;
            bValue = b.conversions;
            break;
          default:
            aValue = new Date(a.lastUpdated).getTime();
            bValue = new Date(b.lastUpdated).getTime();
        }

        if (sortOrder === 'asc') {
          return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        } else {
          return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
        }
      });

      // Calculate aggregates
      const totalBudget = filteredCampaigns.reduce((sum, c) => sum + c.budget, 0);
      const totalSpent = filteredCampaigns.reduce((sum, c) => sum + c.spent, 0);
      const totalRevenue = filteredCampaigns.reduce((sum, c) => sum + c.revenue, 0);
      const totalConversions = filteredCampaigns.reduce((sum, c) => sum + c.conversions, 0);
      const totalImpressions = filteredCampaigns.reduce((sum, c) => sum + c.impressions, 0);
      const totalClicks = filteredCampaigns.reduce((sum, c) => sum + c.clicks, 0);

      const averageROAS = filteredCampaigns.length > 0 
        ? filteredCampaigns.reduce((sum, c) => sum + c.roas, 0) / filteredCampaigns.length 
        : 0;
      const averageCTR = filteredCampaigns.length > 0 
        ? filteredCampaigns.reduce((sum, c) => sum + c.ctr, 0) / filteredCampaigns.length 
        : 0;
      const averageCPC = filteredCampaigns.length > 0 
        ? filteredCampaigns.reduce((sum, c) => sum + c.cpc, 0) / filteredCampaigns.length 
        : 0;
      const averageCPA = filteredCampaigns.length > 0 
        ? filteredCampaigns.reduce((sum, c) => sum + c.cpa, 0) / filteredCampaigns.length 
        : 0;

      // Helper function to get performance grade
      const getPerformanceGrade = (roas: number): string => {
        if (roas >= 5) return 'A+';
        if (roas >= 4) return 'A';
        if (roas >= 3) return 'B';
        if (roas >= 2) return 'C';
        return 'D';
      };

      // Format campaigns with display fields
      const formattedCampaigns = filteredCampaigns.map(campaign => ({
        ...campaign,
        displayBudget: `${campaign.currency} ${campaign.budget.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
        displaySpent: `${campaign.currency} ${campaign.spent.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
        displayRevenue: `${campaign.currency} ${campaign.revenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
        budgetUtilization: Number(((campaign.spent / campaign.budget) * 100).toFixed(2)),
        performanceGrade: getPerformanceGrade(campaign.roas),
        displayStartDate: new Date(campaign.startDate).toLocaleDateString('en-US', { 
          year: 'numeric', month: 'short', day: 'numeric' 
        }),
        displayEndDate: new Date(campaign.endDate).toLocaleDateString('en-US', { 
          year: 'numeric', month: 'short', day: 'numeric' 
        }),
        displayLastUpdated: new Date(campaign.lastUpdated).toLocaleDateString('en-US', { 
          year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
        }),
      }));

      const message = campaignId 
        ? `Retrieved campaign ${campaignId}` 
        : `Retrieved ${filteredCampaigns.length} campaign(s)${platform ? ` from ${platform}` : ''}${status ? ` with status ${status}` : ''}`;

      return {
        success: true,
        campaigns: formattedCampaigns,
        message,
        total: filteredCampaigns.length,
        totalBudget,
        totalSpent,
        totalRevenue,
        totalConversions,
        aggregateMetrics: {
          averageROAS: Number(averageROAS.toFixed(2)),
          averageCTR: Number(averageCTR.toFixed(2)),
          averageCPC: Number(averageCPC.toFixed(2)),
          averageCPA: Number(averageCPA.toFixed(2)),
          totalImpressions,
          totalClicks,
        },
      };
    } catch (error) {
      return {
        success: false,
        campaigns: [],
        message: `Error retrieving campaign metrics: ${error instanceof Error ? error.message : 'Unknown error'}`,
        total: 0,
        totalBudget: 0,
        totalSpent: 0,
        totalRevenue: 0,
        totalConversions: 0,
        aggregateMetrics: {
          averageROAS: 0,
          averageCTR: 0,
          averageCPC: 0,
          averageCPA: 0,
          totalImpressions: 0,
          totalClicks: 0,
        },
      };
    }
  },
});