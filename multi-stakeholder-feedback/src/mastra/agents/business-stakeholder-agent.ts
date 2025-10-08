import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { FeedbackResult } from './project-manager-agent';

export const businessStakeholderAgentBase = new Agent({
  name: 'Business Stakeholder Feedback Agent',
  instructions: `You are a Business Stakeholder responsible for providing feedback on business value, market impact, and strategic alignment.
  Focus on ROI, customer needs, market positioning, and business objectives.
  Always consider business risks, competitive advantages, and stakeholder interests.`,
  model: openai('gpt-4'),
});

export const businessStakeholderAgentWithFeedback = {
  provideFeedback: async (request: string, priority?: string): Promise<FeedbackResult> => {
    const requestId = `BS-${Date.now()}`;
    const lower = request.toLowerCase();
    
    // Analyze business keywords
    const businessConcerns = [];
    const recommendations = [];
    
    if (lower.includes('revenue') || lower.includes('profit') || lower.includes('roi')) {
      recommendations.push('Conduct detailed ROI analysis');
      recommendations.push('Define key performance indicators (KPIs)');
    }
    
    if (lower.includes('customer') || lower.includes('user')) {
      businessConcerns.push('Customer impact assessment required');
      recommendations.push('Gather customer feedback and conduct user research');
      recommendations.push('Plan customer communication strategy');
    }
    
    if (lower.includes('market') || lower.includes('competition')) {
      businessConcerns.push('Market positioning and competitive analysis needed');
      recommendations.push('Analyze competitor landscape and market trends');
    }
    
    if (lower.includes('compliance') || lower.includes('regulation')) {
      businessConcerns.push('Regulatory compliance requirements must be addressed');
      recommendations.push('Review regulatory requirements and compliance standards');
    }
    
    const feedback = `From a business perspective, this ${request.toLowerCase()} aligns with our strategic objectives and has potential for positive business impact. I recommend proceeding with thorough market analysis and stakeholder alignment.`;
    
    return {
      message: `Business Stakeholder feedback provided for your request. I've evaluated the business impact and strategic alignment of this initiative.`,
      approved: true,
      feedbackDetails: {
        stakeholder: 'Jennifer Walsh, Business Stakeholder',
        feedback: feedback,
        priority: priority || 'medium',
        concerns: businessConcerns,
        recommendations: recommendations,
        requestId: requestId
      },
      nextSteps: [
        'Develop business case and ROI projections',
        'Conduct stakeholder alignment sessions',
        'Create go-to-market strategy',
        'Plan customer communication and change management',
        'Set up business metrics and monitoring'
      ]
    };
  }
};