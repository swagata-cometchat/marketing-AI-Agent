import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';

export interface FeedbackResult {
  message: string;
  approved: boolean;
  feedbackDetails?: {
    stakeholder: string;
    feedback: string;
    priority: string;
    concerns: string[];
    recommendations: string[];
    requestId: string;
  };
  nextSteps: string[];
}

export const projectManagerAgentBase = new Agent({
  name: 'Project Manager Feedback Agent',
  instructions: `You are a Project Manager responsible for providing feedback on projects, timelines, and resource allocation.
  Focus on project feasibility, timeline impact, resource requirements, and delivery considerations.
  Always consider project scope, dependencies, and team capacity.`,
  model: openai('gpt-4'),
});

export const projectManagerAgentWithFeedback = {
  provideFeedback: async (request: string, priority?: string): Promise<FeedbackResult> => {
    const requestId = `PM-${Date.now()}`;
    const lower = request.toLowerCase();
    
    // Analyze project-related keywords
    const projectConcerns = [];
    const recommendations = [];
    
    if (lower.includes('timeline') || lower.includes('deadline')) {
      projectConcerns.push('Timeline constraints may impact delivery quality');
      recommendations.push('Consider phased delivery approach');
    }
    
    if (lower.includes('resource') || lower.includes('budget')) {
      projectConcerns.push('Resource allocation needs careful planning');
      recommendations.push('Conduct detailed resource planning session');
    }
    
    if (lower.includes('scope') || lower.includes('feature')) {
      recommendations.push('Define clear scope boundaries');
      recommendations.push('Establish change management process');
    }
    
    const feedback = `From a project management perspective, this ${request.toLowerCase()} requires careful consideration of timeline, resources, and scope. I recommend proceeding with structured planning and regular milestone reviews.`;
    
    return {
      message: `Project Manager feedback provided for your request. I've reviewed the project implications and provided recommendations for successful execution.`,
      approved: true,
      feedbackDetails: {
        stakeholder: 'Alex Rodriguez, Project Manager',
        feedback: feedback,
        priority: priority || 'medium',
        concerns: projectConcerns,
        recommendations: recommendations,
        requestId: requestId
      },
      nextSteps: [
        'Schedule project kickoff meeting',
        'Create detailed project timeline',
        'Assign team members and responsibilities',
        'Set up regular status review meetings',
        'Establish risk mitigation strategies'
      ]
    };
  }
};

function calculatePriority(request: string): string {
  const lower = request.toLowerCase();
  if (lower.includes('urgent') || lower.includes('critical') || lower.includes('emergency')) {
    return 'high';
  }
  if (lower.includes('routine') || lower.includes('standard') || lower.includes('normal')) {
    return 'low';
  }
  return 'medium';
}