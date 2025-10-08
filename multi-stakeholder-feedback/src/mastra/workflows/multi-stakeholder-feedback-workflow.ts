import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';
import { MultiStakeholderFeedbackCoordinatorAgent, MultiFeedbackResult } from '../agents/multi-stakeholder-feedback-coordinator-agent';

const internalFeedbackCoordinator = new MultiStakeholderFeedbackCoordinatorAgent();

const gatherStakeholderFeedback = createStep({
  id: 'gather-stakeholder-feedback',
  description: 'Coordinate and gather feedback from multiple stakeholders for projects, decisions, and initiatives.',
  inputSchema: z.object({
    request: z.string().min(3).describe('Description of the project, decision, or initiative requiring stakeholder feedback'),
    stakeholders: z.array(z.enum(['project-manager', 'technical-lead', 'business-stakeholder'])).optional().describe('Specific stakeholders to consult'),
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
  execute: async ({ inputData }) => {
    if (!inputData) throw new Error('Missing input');
    
    const result: MultiFeedbackResult = await internalFeedbackCoordinator.gatherFeedback(
      inputData.request,
      inputData.stakeholders,
      inputData.priority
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

export const multiStakeholderFeedbackWorkflow = createWorkflow({
  id: 'multi-stakeholder-feedback-workflow',
  inputSchema: z.object({
    request: z.string().min(3),
    stakeholders: z.array(z.enum(['project-manager', 'technical-lead', 'business-stakeholder'])).optional(),
    priority: z.enum(['low', 'medium', 'high']).optional(),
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
})
  .then(gatherStakeholderFeedback)
  .commit();