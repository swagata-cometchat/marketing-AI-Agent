import { createTool } from '@mastra/core/tools';
import { z } from 'zod';
import { MultiStakeholderFeedbackCoordinatorAgent, MultiFeedbackResult } from '../agents/multi-stakeholder-feedback-coordinator-agent';

const internalFeedbackCoordinator = new MultiStakeholderFeedbackCoordinatorAgent();

export const multiStakeholderFeedbackTool = createTool({
  id: 'multiStakeholderFeedback',
  description: 'Coordinate and gather feedback from multiple stakeholders (project managers, technical leads, business stakeholders) for projects, decisions, and initiatives.',
  inputSchema: z.object({
    request: z.string().min(3).describe('Description of the project, decision, or initiative requiring stakeholder feedback'),
    stakeholders: z.array(z.enum(['project-manager', 'technical-lead', 'business-stakeholder'])).optional().describe('Specific stakeholders to consult (if not provided, will be determined automatically)'),
    priority: z.enum(['low', 'medium', 'high']).optional().describe('Priority level of the request'),
  }),
  outputSchema: z.object({
    message: z.string(),
    stakeholdersConsulted: z.array(z.string()),
    overallApproval: z.boolean(),
    feedbackSummary: z.object({
      projectManager: z.object({
        stakeholder: z.string(),
        feedback: z.string(),
        priority: z.string(),
        concerns: z.array(z.string()),
        recommendations: z.array(z.string()),
        requestId: z.string(),
      }).optional(),
      technicalLead: z.object({
        stakeholder: z.string(),
        feedback: z.string(),
        priority: z.string(),
        concerns: z.array(z.string()),
        recommendations: z.array(z.string()),
        requestId: z.string(),
      }).optional(),
      businessStakeholder: z.object({
        stakeholder: z.string(),
        feedback: z.string(),
        priority: z.string(),
        concerns: z.array(z.string()),
        recommendations: z.array(z.string()),
        requestId: z.string(),
      }).optional(),
    }),
    priority: z.enum(['low', 'medium', 'high']),
    consolidatedRecommendations: z.array(z.string()),
    nextSteps: z.array(z.string()),
    requestId: z.string(),
  }),
  execute: async ({ context }) => {
    const { request, stakeholders, priority } = context as { 
      request: string; 
      stakeholders?: string[]; 
      priority?: string; 
    };
    
    const result: MultiFeedbackResult = await internalFeedbackCoordinator.gatherFeedback(
      request, 
      stakeholders, 
      priority
    );
    
    return {
      message: result.message,
      stakeholdersConsulted: result.stakeholdersConsulted,
      overallApproval: result.overallApproval,
      feedbackSummary: result.feedbackSummary,
      priority: result.priority,
      consolidatedRecommendations: result.consolidatedRecommendations,
      nextSteps: result.nextSteps,
      requestId: result.requestId,
    };
  },
});