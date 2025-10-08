import { creativeIdeationAgent } from './creative-ideation-agent';
import { campaignPlanningAgent } from './campaign-planning-agent';
import { audienceResearchAgent } from './audience-research-agent';
import { contentStrategyAgent } from './content-strategy-agent';
import { trendAnalysisAgent } from './trend-analysis-agent';

export interface MarketingBrainstormingResult {
  response: string;
  routedTo: 'creative-ideation' | 'campaign-planning' | 'audience-research' | 'content-strategy' | 'trend-analysis';
  actionTaken: boolean;
  brainstormingSessionDetails?: {
    topic: string;
    type: string;
    participants?: string[];
    scheduledTime?: string;
    sessionId: string;
  };
  helpType: 'idea-generation' | 'campaign-development' | 'market-analysis' | 'content-planning' | 'trend-research';
  nextSteps: string[];
}

export class MarketingBrainstormingCoordinatorAgent {
  async handleRequest(request: string, teamMemberName?: string): Promise<MarketingBrainstormingResult> {
    const lower = request.toLowerCase();
    
    // Creative ideation keywords
    const creativeKeywords = [
      'ideas', 'creative', 'brainstorm', 'concept', 'innovation', 'creative session',
      'think tank', 'ideation', 'creative thinking', 'out of the box', 'campaign ideas'
    ];
    
    // Campaign planning keywords
    const campaignKeywords = [
      'campaign', 'plan', 'strategy', 'timeline', 'launch', 'execution',
      'campaign planning', 'marketing plan', 'project plan', 'roadmap', 'schedule'
    ];
    
    // Audience research keywords
    const audienceKeywords = [
      'audience', 'target', 'demographics', 'market research', 'customer',
      'personas', 'segments', 'consumer', 'user research', 'market analysis'
    ];
    
    // Content strategy keywords
    const contentKeywords = [
      'content', 'messaging', 'copy', 'social media', 'blog', 'content calendar',
      'brand voice', 'storytelling', 'content strategy', 'editorial', 'copywriting'
    ];
    
    // Trend analysis keywords
    const trendKeywords = [
      'trends', 'trending', 'insights', 'industry', 'market trends', 'analysis',
      'competitor', 'research', 'data', 'analytics', 'performance', 'metrics'
    ];

    // Route to appropriate specialist
    if (creativeKeywords.some(keyword => lower.includes(keyword))) {
      const result = await creativeIdeationAgent.generateIdeas(request, teamMemberName);
      return {
        response: result.response,
        routedTo: 'creative-ideation',
        actionTaken: result.ideasGenerated,
        brainstormingSessionDetails: result.sessionDetails,
        helpType: 'idea-generation',
        nextSteps: result.nextSteps
      };
    }

    if (campaignKeywords.some(keyword => lower.includes(keyword))) {
      const result = await campaignPlanningAgent.planCampaign(request);
      return {
        response: result.response,
        routedTo: 'campaign-planning',
        actionTaken: result.planCreated,
        brainstormingSessionDetails: result.sessionDetails,
        helpType: 'campaign-development',
        nextSteps: result.nextSteps
      };
    }

    if (audienceKeywords.some(keyword => lower.includes(keyword))) {
      const result = await audienceResearchAgent.analyzeAudience(request);
      return {
        response: result.response,
        routedTo: 'audience-research',
        actionTaken: result.researchCompleted,
        brainstormingSessionDetails: result.sessionDetails,
        helpType: 'market-analysis',
        nextSteps: result.nextSteps
      };
    }

    if (contentKeywords.some(keyword => lower.includes(keyword))) {
      const result = await contentStrategyAgent.developStrategy(request);
      return {
        response: result.response,
        routedTo: 'content-strategy',
        actionTaken: result.strategyDeveloped,
        brainstormingSessionDetails: result.sessionDetails,
        helpType: 'content-planning',
        nextSteps: result.nextSteps
      };
    }

    if (trendKeywords.some(keyword => lower.includes(keyword))) {
      const result = await trendAnalysisAgent.analyzeTrends(request);
      return {
        response: result.response,
        routedTo: 'trend-analysis',
        actionTaken: result.analysisCompleted,
        brainstormingSessionDetails: result.sessionDetails,
        helpType: 'trend-research',
        nextSteps: result.nextSteps
      };
    }

    // Default to creative ideation for general marketing requests
    const result = await creativeIdeationAgent.generateIdeas(request, teamMemberName);
    return {
      response: result.response,
      routedTo: 'creative-ideation',
      actionTaken: result.ideasGenerated,
      brainstormingSessionDetails: result.sessionDetails,
      helpType: 'idea-generation',
      nextSteps: result.nextSteps
    };
  }
}