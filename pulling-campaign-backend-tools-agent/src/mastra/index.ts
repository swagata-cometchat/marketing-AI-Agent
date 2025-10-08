import { Mastra } from '@mastra/core/mastra';
import { campaignPerformanceAgent } from './agents/campaign-performance-agent';

export const mastra = new Mastra({
  agents: { campaignPerformanceAgent },
});