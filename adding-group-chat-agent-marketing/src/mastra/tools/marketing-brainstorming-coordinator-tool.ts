import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { MarketingBrainstormingCoordinatorAgent, MarketingBrainstormingResult } from '../agents/marketing-brainstorming-coordinator-agent';

const internalMarketingBrainstormingCoordinator = new MarketingBrainstormingCoordinatorAgent();

export const marketingBrainstormingCoordinatorTool = createTool({
  id: 'marketingBrainstormingCoordinator',
  description: 'Coordinate marketing brainstorming activities including creative ideation, campaign planning, audience research, content strategy, and trend analysis for marketing teams.',
  inputSchema: z.object({
    request: z.string().min(3).describe('Marketing team request for brainstorming assistance'),
    teamMemberName: z.string().optional().describe('Name of the team member requesting help'),
  }),
  outputSchema: z.object({
    response: z.string(),
    routedTo: z.enum(['creative-ideation', 'campaign-planning', 'audience-research', 'content-strategy', 'trend-analysis']),
    actionTaken: z.boolean(),
    brainstormingSessionDetails: z.object({
      topic: z.string(),
      type: z.string(),
      participants: z.array(z.string()).optional(),
      scheduledTime: z.string().optional(),
      sessionId: z.string(),
    }).optional(),
    helpType: z.enum(['idea-generation', 'campaign-development', 'market-analysis', 'content-planning', 'trend-research']),
    nextSteps: z.array(z.string()),
  }),
  execute: async ({ context }) => {
    const { request, teamMemberName } = context as { 
      request: string; 
      teamMemberName?: string; 
    };
    
    const result: MarketingBrainstormingResult = await internalMarketingBrainstormingCoordinator.handleRequest(
      request, 
      teamMemberName
    );
    
    return {
      response: result.response,
      routedTo: result.routedTo,
      actionTaken: result.actionTaken,
      brainstormingSessionDetails: result.brainstormingSessionDetails,
      helpType: result.helpType,
      nextSteps: result.nextSteps,
    };
  },
});