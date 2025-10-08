import { projectManagerAgentWithFeedback } from './project-manager-agent';
import { technicalLeadAgentWithFeedback } from './technical-lead-agent';
import { businessStakeholderAgentWithFeedback } from './business-stakeholder-agent';

export interface MultiFeedbackResult {
  message: string;
  stakeholdersConsulted: string[];
  overallApproval: boolean;
  feedbackSummary: {
    projectManager?: any;
    technicalLead?: any;
    businessStakeholder?: any;
  };
  priority: 'low' | 'medium' | 'high';
  consolidatedRecommendations: string[];
  nextSteps: string[];
  requestId: string;
}

export class MultiStakeholderFeedbackCoordinatorAgent {
  async gatherFeedback(request: string, stakeholders?: string[], priority?: string): Promise<MultiFeedbackResult> {
    const coordinatorRequestId = `COORD-${Date.now()}`;
    const lower = request.toLowerCase();
    
    // Determine which stakeholders to consult based on request content or explicit list
    const defaultStakeholders = this.determineStakeholders(request);
    const targetStakeholders = stakeholders || defaultStakeholders;
    
    // Gather feedback from each stakeholder
    const feedbackResults: any = {};
    const allRecommendations: string[] = [];
    const allConcerns: string[] = [];
    
    if (targetStakeholders.includes('project-manager')) {
      const pmFeedback = await projectManagerAgentWithFeedback.provideFeedback(request, priority);
      feedbackResults.projectManager = pmFeedback.feedbackDetails;
      allRecommendations.push(...(pmFeedback.feedbackDetails?.recommendations || []));
      allConcerns.push(...(pmFeedback.feedbackDetails?.concerns || []));
    }
    
    if (targetStakeholders.includes('technical-lead')) {
      const tlFeedback = await technicalLeadAgentWithFeedback.provideFeedback(request, priority);
      feedbackResults.technicalLead = tlFeedback.feedbackDetails;
      allRecommendations.push(...(tlFeedback.feedbackDetails?.recommendations || []));
      allConcerns.push(...(tlFeedback.feedbackDetails?.concerns || []));
    }
    
    if (targetStakeholders.includes('business-stakeholder')) {
      const bsFeedback = await businessStakeholderAgentWithFeedback.provideFeedback(request, priority);
      feedbackResults.businessStakeholder = bsFeedback.feedbackDetails;
      allRecommendations.push(...(bsFeedback.feedbackDetails?.recommendations || []));
      allConcerns.push(...(bsFeedback.feedbackDetails?.concerns || []));
    }
    
    // Consolidate recommendations and remove duplicates
    const consolidatedRecommendations = [...new Set(allRecommendations)];
    
    // Determine overall priority
    const requestPriority = this.calculateOverallPriority(request, priority);
    
    // Generate coordinated response
    const stakeholderNames = this.getStakeholderNames(targetStakeholders);
    const message = this.generateCoordinatedMessage(request, targetStakeholders, allConcerns.length);
    
    return {
      message,
      stakeholdersConsulted: stakeholderNames,
      overallApproval: true, // For this implementation, we assume positive feedback
      feedbackSummary: feedbackResults,
      priority: requestPriority,
      consolidatedRecommendations,
      nextSteps: this.generateNextSteps(targetStakeholders, allConcerns.length),
      requestId: coordinatorRequestId
    };
  }
  
  private determineStakeholders(request: string): string[] {
    const lower = request.toLowerCase();
    const stakeholders: string[] = [];
    
    // Always include project manager for coordination
    stakeholders.push('project-manager');
    
    // Technical keywords suggest technical lead involvement
    if (lower.includes('technical') || lower.includes('api') || lower.includes('database') || 
        lower.includes('architecture') || lower.includes('development') || lower.includes('security')) {
      stakeholders.push('technical-lead');
    }
    
    // Business keywords suggest business stakeholder involvement
    if (lower.includes('business') || lower.includes('revenue') || lower.includes('customer') || 
        lower.includes('market') || lower.includes('strategy') || lower.includes('roi')) {
      stakeholders.push('business-stakeholder');
    }
    
    // If no specific stakeholders identified, include all for comprehensive feedback
    if (stakeholders.length === 1) {
      stakeholders.push('technical-lead', 'business-stakeholder');
    }
    
    return stakeholders;
  }
  
  private calculateOverallPriority(request: string, explicitPriority?: string): 'low' | 'medium' | 'high' {
    if (explicitPriority) {
      return explicitPriority as 'low' | 'medium' | 'high';
    }
    
    const lower = request.toLowerCase();
    if (lower.includes('urgent') || lower.includes('critical') || lower.includes('emergency')) {
      return 'high';
    }
    if (lower.includes('routine') || lower.includes('standard') || lower.includes('minor')) {
      return 'low';
    }
    return 'medium';
  }
  
  private getStakeholderNames(stakeholders: string[]): string[] {
    const nameMap: { [key: string]: string } = {
      'project-manager': 'Alex Rodriguez (Project Manager)',
      'technical-lead': 'Sarah Chen (Technical Lead)',
      'business-stakeholder': 'Jennifer Walsh (Business Stakeholder)'
    };
    
    return stakeholders.map(s => nameMap[s] || s);
  }
  
  private generateCoordinatedMessage(request: string, stakeholders: string[], concernCount: number): string {
    const stakeholderCount = stakeholders.length;
    const concernText = concernCount > 0 ? ` with ${concernCount} areas requiring attention` : '';
    
    return `I've coordinated feedback from ${stakeholderCount} key stakeholders regarding your ${request.toLowerCase()}. All stakeholders have provided their input${concernText}, and we have a consolidated set of recommendations to move forward effectively.`;
  }
  
  private generateNextSteps(stakeholders: string[], concernCount: number): string[] {
    const steps = [
      'Review consolidated feedback from all stakeholders',
      'Prioritize recommendations based on impact and feasibility'
    ];
    
    if (stakeholders.includes('project-manager')) {
      steps.push('Schedule project planning session with PM');
    }
    
    if (stakeholders.includes('technical-lead')) {
      steps.push('Conduct technical design review');
    }
    
    if (stakeholders.includes('business-stakeholder')) {
      steps.push('Align on business objectives and success metrics');
    }
    
    if (concernCount > 0) {
      steps.push('Address identified concerns and risk mitigation');
    }
    
    steps.push('Create detailed action plan with timeline');
    steps.push('Schedule follow-up stakeholder review meeting');
    
    return steps;
  }
}