import { createTool } from '@mastra/core';
import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

// Mock analytics data for campaign performance analysis
const ANALYTICS_DATABASE = [
  {
    id: 'ANA-001',
    campaignId: 'CAMP-001',
    reportType: 'daily',
    date: '2025-10-08',
    metrics: {
      impressions: 45000,
      clicks: 675,
      spend: 1166.25,
      conversions: 20,
      revenue: 5000.00,
      ctr: 1.5,
      cpc: 1.73,
      cpa: 58.31,
      roas: 4.29,
    },
    demographics: {
      age: { '18-24': 15, '25-34': 35, '35-44': 30, '45-54': 15, '55+': 5 },
      gender: { 'male': 45, 'female': 55 },
      location: { 'US': 70, 'CA': 15, 'UK': 10, 'AU': 5 },
    },
    devices: { 'mobile': 65, 'desktop': 30, 'tablet': 5 },
    hourlyData: [
      { hour: 0, impressions: 1200, clicks: 18, spend: 31.14 },
      { hour: 1, impressions: 800, clicks: 12, spend: 20.76 },
      { hour: 2, impressions: 600, clicks: 9, spend: 15.57 },
      { hour: 3, impressions: 500, clicks: 7, spend: 12.11 },
      { hour: 4, impressions: 700, clicks: 10, spend: 17.3 },
      { hour: 5, impressions: 900, clicks: 13, spend: 22.49 },
      { hour: 6, impressions: 1500, clicks: 22, spend: 38.06 },
      { hour: 7, impressions: 2200, clicks: 33, spend: 57.09 },
      { hour: 8, impressions: 2800, clicks: 42, spend: 72.66 },
      { hour: 9, impressions: 3200, clicks: 48, spend: 83.04 },
      { hour: 10, impressions: 3500, clicks: 52, spend: 89.96 },
      { hour: 11, impressions: 3800, clicks: 57, spend: 98.61 },
      { hour: 12, impressions: 4000, clicks: 60, spend: 103.8 },
      { hour: 13, impressions: 3900, clicks: 58, spend: 100.34 },
      { hour: 14, impressions: 3700, clicks: 55, spend: 95.15 },
      { hour: 15, impressions: 3600, clicks: 54, spend: 93.42 },
      { hour: 16, impressions: 3400, clicks: 51, spend: 88.23 },
      { hour: 17, impressions: 3100, clicks: 46, spend: 79.58 },
      { hour: 18, impressions: 2900, clicks: 43, spend: 74.39 },
      { hour: 19, impressions: 2700, clicks: 40, spend: 69.2 },
      { hour: 20, impressions: 2500, clicks: 37, spend: 64.01 },
      { hour: 21, impressions: 2200, clicks: 33, spend: 57.09 },
      { hour: 22, impressions: 1800, clicks: 27, spend: 46.71 },
      { hour: 23, impressions: 1400, clicks: 21, spend: 36.33 },
    ],
  },
  {
    id: 'ANA-002',
    campaignId: 'CAMP-002',
    reportType: 'weekly',
    date: '2025-10-01',
    metrics: {
      impressions: 125000,
      clicks: 1750,
      spend: 2677.50,
      conversions: 42,
      revenue: 10500.00,
      ctr: 1.4,
      cpc: 1.53,
      cpa: 63.75,
      roas: 3.92,
    },
    demographics: {
      age: { '18-24': 25, '25-34': 40, '35-44': 25, '45-54': 8, '55+': 2 },
      gender: { 'male': 60, 'female': 40 },
      location: { 'US': 65, 'CA': 20, 'UK': 8, 'AU': 7 },
    },
    devices: { 'mobile': 70, 'desktop': 25, 'tablet': 5 },
    topKeywords: [
      { keyword: 'new product', impressions: 25000, clicks: 400, ctr: 1.6, position: 2.1 },
      { keyword: 'tech launch', impressions: 20000, clicks: 320, ctr: 1.6, position: 2.3 },
      { keyword: 'innovation', impressions: 18000, clicks: 270, ctr: 1.5, position: 2.5 },
    ],
  },
];

export const generateAnalyticsReportTool = createTool({
  id: 'generate-analytics-report',
  description: 'Generate detailed analytics reports for campaign performance with insights and recommendations',
  inputSchema: z.object({
    campaignId: z.string().describe('Campaign ID to generate report for'),
    reportType: z.enum(['daily', 'weekly', 'monthly', 'custom']).describe('Type of report to generate'),
    dateRange: z.object({
      startDate: z.string().describe('Start date for report (ISO 8601 format)'),
      endDate: z.string().describe('End date for report (ISO 8601 format)'),
    }).optional().describe('Custom date range (required for custom report type)'),
    includeSegments: z.array(z.enum(['demographics', 'devices', 'hourly', 'keywords', 'placements']))
      .optional().describe('Additional segments to include in the report'),
    comparisonPeriod: z.boolean().optional().describe('Include comparison with previous period'),
    exportFormat: z.enum(['json', 'summary']).optional().describe('Output format for the report'),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    report: z.object({
      id: z.string(),
      campaignId: z.string(),
      campaignName: z.string(),
      reportType: z.string(),
      generatedAt: z.string(),
      period: z.object({
        startDate: z.string(),
        endDate: z.string(),
      }),
      summary: z.object({
        totalImpressions: z.number(),
        totalClicks: z.number(),
        totalSpend: z.number(),
        totalConversions: z.number(),
        totalRevenue: z.number(),
        averageCTR: z.number(),
        averageCPC: z.number(),
        averageCPA: z.number(),
        averageROAS: z.number(),
        budgetUtilization: z.number(),
        performanceGrade: z.string(),
      }),
      insights: z.array(z.object({
        type: z.string(),
        priority: z.enum(['high', 'medium', 'low']),
        title: z.string(),
        description: z.string(),
        recommendation: z.string(),
      })),
      segments: z.object({
        demographics: z.object({
          age: z.record(z.number()),
          gender: z.record(z.number()),
          location: z.record(z.number()),
        }).optional(),
        devices: z.record(z.number()).optional(),
        hourlyData: z.array(z.object({
          hour: z.number(),
          impressions: z.number(),
          clicks: z.number(),
          spend: z.number(),
          ctr: z.number(),
        })).optional(),
        topKeywords: z.array(z.object({
          keyword: z.string(),
          impressions: z.number(),
          clicks: z.number(),
          ctr: z.number(),
          position: z.number(),
        })).optional(),
      }),
      comparison: z.object({
        previousPeriod: z.object({
          impressions: z.number(),
          clicks: z.number(),
          spend: z.number(),
          conversions: z.number(),
          revenue: z.number(),
        }),
        changes: z.object({
          impressions: z.number(),
          clicks: z.number(),
          spend: z.number(),
          conversions: z.number(),
          revenue: z.number(),
        }),
        trends: z.array(z.string()),
      }).optional(),
    }),
    message: z.string(),
  }),
  execute: async ({ context }) => {
    try {
      const {
        campaignId,
        reportType,
        dateRange,
        includeSegments = [],
        comparisonPeriod = false,
        exportFormat = 'summary',
      } = context as {
        campaignId: string;
        reportType: 'daily' | 'weekly' | 'monthly' | 'custom';
        dateRange?: { startDate: string; endDate: string };
        includeSegments?: Array<'demographics' | 'devices' | 'hourly' | 'keywords' | 'placements'>;
        comparisonPeriod?: boolean;
        exportFormat?: 'json' | 'summary';
      };

      // Find analytics data for the campaign
      const analyticsData = ANALYTICS_DATABASE.find(a => a.campaignId === campaignId);
      if (!analyticsData) {
        return {
          success: false,
          report: {} as any,
          message: `No analytics data found for campaign ${campaignId}`,
        };
      }

      // Mock campaign name lookup
      const campaignNames: Record<string, string> = {
        'CAMP-001': 'Q4 Holiday Sales Campaign',
        'CAMP-002': 'Spring Product Launch',
        'CAMP-003': 'Back to School Campaign',
        'CAMP-004': 'Summer Promotion 2024',
      };

      const campaignName = campaignNames[campaignId] || 'Unknown Campaign';

      // Calculate report period
      const now = new Date();
      let startDate: Date, endDate: Date;

      if (reportType === 'custom' && dateRange) {
        startDate = new Date(dateRange.startDate);
        endDate = new Date(dateRange.endDate);
      } else {
        switch (reportType) {
          case 'daily':
            startDate = new Date(now);
            startDate.setHours(0, 0, 0, 0);
            endDate = new Date(now);
            endDate.setHours(23, 59, 59, 999);
            break;
          case 'weekly':
            startDate = new Date(now);
            startDate.setDate(startDate.getDate() - 7);
            endDate = new Date(now);
            break;
          case 'monthly':
            startDate = new Date(now);
            startDate.setMonth(startDate.getMonth() - 1);
            endDate = new Date(now);
            break;
          default:
            startDate = new Date(now);
            endDate = new Date(now);
        }
      }

      // Generate insights based on performance metrics
      const insights = [];

      // Performance insights
      if (analyticsData.metrics.roas >= 4) {
        insights.push({
          type: 'performance',
          priority: 'high' as const,
          title: 'Excellent ROAS Performance',
          description: `Campaign is achieving a ${analyticsData.metrics.roas}x return on ad spend, significantly above the 3x benchmark.`,
          recommendation: 'Consider increasing budget allocation to scale this high-performing campaign.',
        });
      } else if (analyticsData.metrics.roas < 2) {
        insights.push({
          type: 'performance',
          priority: 'high' as const,
          title: 'Low ROAS Alert',
          description: `Campaign ROAS of ${analyticsData.metrics.roas}x is below the 2x minimum threshold.`,
          recommendation: 'Review targeting, ad creative, and landing page optimization. Consider pausing underperforming ad groups.',
        });
      }

      // CTR insights
      if (analyticsData.metrics.ctr < 1.0) {
        insights.push({
          type: 'creative',
          priority: 'medium' as const,
          title: 'Low Click-Through Rate',
          description: `CTR of ${analyticsData.metrics.ctr}% is below industry average of 1.5%.`,
          recommendation: 'Test new ad creative, headlines, and calls-to-action to improve engagement.',
        });
      }

      // Device insights
      if (analyticsData.devices && analyticsData.devices.mobile > 60) {
        insights.push({
          type: 'targeting',
          priority: 'medium' as const,
          title: 'Mobile-First Audience',
          description: `${analyticsData.devices.mobile}% of traffic comes from mobile devices.`,
          recommendation: 'Ensure landing pages are mobile-optimized and consider mobile-specific ad formats.',
        });
      }

      // Build segments based on includeSegments parameter
      const segments: any = {};

      if (includeSegments.includes('demographics') && analyticsData.demographics) {
        segments.demographics = analyticsData.demographics;
      }

      if (includeSegments.includes('devices') && analyticsData.devices) {
        segments.devices = analyticsData.devices;
      }

      if (includeSegments.includes('hourly') && analyticsData.hourlyData) {
        segments.hourlyData = analyticsData.hourlyData.map(hour => ({
          ...hour,
          ctr: Number(((hour.clicks / hour.impressions) * 100).toFixed(2)),
        }));
      }

      if (includeSegments.includes('keywords') && 'topKeywords' in analyticsData) {
        segments.topKeywords = (analyticsData as any).topKeywords;
      }

      // Generate comparison data if requested
      let comparison;
      if (comparisonPeriod) {
        // Mock previous period data (in real implementation, this would query historical data)
        const previousMetrics = {
          impressions: Math.floor(analyticsData.metrics.impressions * 0.85),
          clicks: Math.floor(analyticsData.metrics.clicks * 0.80),
          spend: analyticsData.metrics.spend * 0.90,
          conversions: Math.floor(analyticsData.metrics.conversions * 0.75),
          revenue: analyticsData.metrics.revenue * 0.85,
        };

        const changes = {
          impressions: Number((((analyticsData.metrics.impressions - previousMetrics.impressions) / previousMetrics.impressions) * 100).toFixed(1)),
          clicks: Number((((analyticsData.metrics.clicks - previousMetrics.clicks) / previousMetrics.clicks) * 100).toFixed(1)),
          spend: Number((((analyticsData.metrics.spend - previousMetrics.spend) / previousMetrics.spend) * 100).toFixed(1)),
          conversions: Number((((analyticsData.metrics.conversions - previousMetrics.conversions) / previousMetrics.conversions) * 100).toFixed(1)),
          revenue: Number((((analyticsData.metrics.revenue - previousMetrics.revenue) / previousMetrics.revenue) * 100).toFixed(1)),
        };

        const trends = [];
        if (changes.revenue > 10) trends.push('Strong revenue growth');
        if (changes.conversions > 15) trends.push('Increasing conversion rate');
        if (changes.impressions > 20) trends.push('Expanding reach');
        if (changes.clicks > changes.impressions) trends.push('Improving engagement');

        comparison = {
          previousPeriod: previousMetrics,
          changes,
          trends,
        };
      }

      // Calculate performance grade
      const getPerformanceGrade = (roas: number): string => {
        if (roas >= 5) return 'A+';
        if (roas >= 4) return 'A';
        if (roas >= 3) return 'B';
        if (roas >= 2) return 'C';
        return 'D';
      };

      const report = {
        id: uuidv4(),
        campaignId,
        campaignName,
        reportType,
        generatedAt: new Date().toISOString(),
        period: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
        },
        summary: {
          totalImpressions: analyticsData.metrics.impressions,
          totalClicks: analyticsData.metrics.clicks,
          totalSpend: analyticsData.metrics.spend,
          totalConversions: analyticsData.metrics.conversions,
          totalRevenue: analyticsData.metrics.revenue,
          averageCTR: analyticsData.metrics.ctr,
          averageCPC: analyticsData.metrics.cpc,
          averageCPA: analyticsData.metrics.cpa,
          averageROAS: analyticsData.metrics.roas,
          budgetUtilization: 65, // Mock budget utilization
          performanceGrade: getPerformanceGrade(analyticsData.metrics.roas),
        },
        insights,
        segments,
        comparison,
      };

      return {
        success: true,
        report,
        message: `Generated ${reportType} analytics report for campaign ${campaignName}`,
      };
    } catch (error) {
      return {
        success: false,
        report: {} as any,
        message: `Error generating analytics report: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  },
});