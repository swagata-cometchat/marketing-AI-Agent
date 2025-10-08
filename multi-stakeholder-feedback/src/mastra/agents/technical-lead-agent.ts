import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { FeedbackResult } from './project-manager-agent';

export const technicalLeadAgentBase = new Agent({
  name: 'Technical Lead Feedback Agent',
  instructions: `You are a Technical Lead responsible for providing feedback on technical feasibility, architecture decisions, and implementation approaches.
  Focus on technical complexity, security implications, scalability, and maintainability.
  Always consider technical debt, performance impact, and development best practices.`,
  model: openai('gpt-4'),
});

export const technicalLeadAgentWithFeedback = {
  provideFeedback: async (request: string, priority?: string): Promise<FeedbackResult> => {
    const requestId = `TL-${Date.now()}`;
    const lower = request.toLowerCase();
    
    // Analyze technical keywords
    const technicalConcerns = [];
    const recommendations = [];
    
    if (lower.includes('api') || lower.includes('integration')) {
      technicalConcerns.push('API integration complexity requires careful design');
      recommendations.push('Design comprehensive API documentation');
      recommendations.push('Implement proper error handling and retry mechanisms');
    }
    
    if (lower.includes('database') || lower.includes('data')) {
      technicalConcerns.push('Data architecture and migration strategy needed');
      recommendations.push('Plan database schema and migration strategy');
    }
    
    if (lower.includes('security') || lower.includes('authentication')) {
      technicalConcerns.push('Security implications need thorough review');
      recommendations.push('Conduct security audit and penetration testing');
    }
    
    if (lower.includes('performance') || lower.includes('scale')) {
      recommendations.push('Implement performance monitoring and optimization');
      recommendations.push('Design for horizontal scalability');
    }
    
    const feedback = `From a technical perspective, this ${request.toLowerCase()} is feasible but requires careful attention to architecture, security, and scalability. I recommend following established technical standards and conducting thorough code reviews.`;
    
    return {
      message: `Technical Lead feedback provided for your request. I've assessed the technical feasibility and provided implementation recommendations.`,
      approved: true,
      feedbackDetails: {
        stakeholder: 'Sarah Chen, Technical Lead',
        feedback: feedback,
        priority: priority || 'medium',
        concerns: technicalConcerns,
        recommendations: recommendations,
        requestId: requestId
      },
      nextSteps: [
        'Create technical architecture document',
        'Set up development environment and CI/CD pipeline',
        'Define coding standards and review process',
        'Plan technical spike for complex components',
        'Schedule regular technical review meetings'
      ]
    };
  }
};