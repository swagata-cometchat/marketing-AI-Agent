import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';
import { MarketingBrainstormingCoordinatorAgent, MarketingBrainstormingResult } from '../agents/marketing-brainstorming-coordinator-agent';

const internalMarketingBrainstormingCoordinator = new MarketingBrainstormingCoordinatorAgent();

const coordinateMarketingRequest = createStep({
  id: 'coordinate-marketing-request',
  description: 'Coordinate marketing brainstorming requests including creative ideation, campaign planning, audience research, content strategy, and trend analysis.',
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
  execute: async ({ inputData }) => {
    if (!inputData) throw new Error('Missing input');
    
    const result: MarketingBrainstormingResult = await internalMarketingBrainstormingCoordinator.handleRequest(
      inputData.request,
      inputData.teamMemberName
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

export const marketingBrainstormingWorkflow = createWorkflow({
  id: 'marketing-brainstorming-workflow',
  inputSchema: z.object({
    request: z.string().min(3),
    teamMemberName: z.string().optional(),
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
})
  .then(coordinateMarketingRequest)
  .commit();