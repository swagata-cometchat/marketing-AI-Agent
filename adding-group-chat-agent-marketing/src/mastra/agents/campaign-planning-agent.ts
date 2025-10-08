export interface CampaignPlanningResult {
  response: string;
  planCreated: boolean;
  sessionDetails?: {
    topic: string;
    type: string;
    participants?: string[];
    scheduledTime?: string;
    sessionId: string;
  };
  nextSteps: string[];
}

export class CampaignPlanningAgent {
  async planCampaign(request: string): Promise<CampaignPlanningResult> {
    const sessionId = `campaign-${Date.now()}`;
    
    const plan = this.generateCampaignPlan(request);
    
    const response = `🚀 **Campaign Planning & Strategy Session**

I'll help you structure a comprehensive marketing campaign with clear timelines and actionable steps.

**📋 Campaign Overview:**
**Campaign Name:** ${plan.campaignName}
**Objective:** ${plan.objective}
**Duration:** ${plan.duration}
**Budget Tier:** ${plan.budgetTier}

**🎯 Campaign Strategy:**

**Target Audience:**
${plan.audience.map(segment => `• ${segment}`).join('\n')}

**Key Messages:**
${plan.messages.map(message => `• ${message}`).join('\n')}

**📅 Campaign Timeline:**
${plan.timeline.map((phase, index) => `**Phase ${index + 1} - ${phase.name}** (${phase.duration})
${phase.activities.map(activity => `  • ${activity}`).join('\n')}`).join('\n\n')}

**📱 Channel Strategy:**
${plan.channels.map(channel => `• **${channel.name}**: ${channel.strategy}`).join('\n')}

**📊 Success Metrics & KPIs:**
${plan.metrics.map(metric => `• ${metric}`).join('\n')}

**💡 Creative Concepts:**
${plan.creativeIdeas.map(idea => `• ${idea}`).join('\n')}

**⚠️ Risk Management:**
${plan.risks.map(risk => `• **${risk.risk}**: ${risk.mitigation}`).join('\n')}

Campaign planning session (ID: ${sessionId}) created to guide your campaign development and execution.

*Strategic planning leads to campaign success!* 🎯`;

    const nextSteps = [
      'Finalize campaign budget and resource allocation',
      'Develop detailed creative briefs for each channel',
      'Set up campaign tracking and analytics systems',
      'Create content production timeline and assignments',
      'Schedule campaign review and optimization checkpoints',
      'Prepare campaign launch checklist and contingency plans'
    ];

    return {
      response,
      planCreated: true,
      sessionDetails: {
        topic: this.extractCampaignTopic(request),
        type: 'Campaign Planning Session',
        sessionId
      },
      nextSteps
    };
  }

  private generateCampaignPlan(request: string) {
    const lower = request.toLowerCase();
    
    // Extract campaign type hints from request
    const campaignName = this.generateCampaignName(request);
    
    const plan = {
      campaignName,
      objective: 'Increase brand awareness and drive customer engagement',
      duration: '8-12 weeks',
      budgetTier: 'Mid-range ($10K-$50K)',
      
      audience: [
        'Primary: Young professionals (25-35) interested in innovation',
        'Secondary: Tech-savvy millennials (28-40) with disposable income',
        'Tertiary: Early adopters and trend influencers in relevant industry'
      ],
      
      messages: [
        'Innovation meets accessibility - experience the difference',
        'Join a community of forward-thinking individuals',
        'Quality and value that exceeds expectations',
        'Sustainable solutions for modern challenges'
      ],
      
      timeline: [
        {
          name: 'Campaign Foundation',
          duration: 'Weeks 1-2',
          activities: [
            'Finalize creative assets and brand guidelines',
            'Set up tracking and analytics infrastructure',
            'Prepare influencer and partnership outreach',
            'Launch teaser content and build anticipation'
          ]
        },
        {
          name: 'Launch & Amplification',
          duration: 'Weeks 3-6',
          activities: [
            'Execute coordinated multi-channel launch',
            'Activate paid advertising campaigns',
            'Engage influencers and brand ambassadors',
            'Monitor performance and optimize in real-time'
          ]
        },
        {
          name: 'Sustain & Optimize',
          duration: 'Weeks 7-10',
          activities: [
            'Scale successful campaign elements',
            'A/B test creative variations and messaging',
            'Engage community and user-generated content',
            'Prepare for campaign conclusion and analysis'
          ]
        },
        {
          name: 'Analysis & Next Steps',
          duration: 'Weeks 11-12',
          activities: [
            'Comprehensive campaign performance analysis',
            'Document learnings and best practices',
            'Plan follow-up campaigns and retention strategies',
            'Celebrate success and recognize team contributions'
          ]
        }
      ],
      
      channels: [
        {
          name: 'Social Media',
          strategy: 'Native content, Stories, and community engagement across platforms'
        },
        {
          name: 'Digital Advertising',
          strategy: 'Targeted ads on Google, Facebook, Instagram, and LinkedIn'
        },
        {
          name: 'Content Marketing',
          strategy: 'Blog posts, videos, and downloadable resources'
        },
        {
          name: 'Email Marketing',
          strategy: 'Segmented campaigns and automated nurture sequences'
        },
        {
          name: 'Influencer Partnerships',
          strategy: 'Micro and macro-influencer collaborations'
        }
      ],
      
      metrics: [
        'Reach and impressions across all channels',
        'Engagement rate (likes, shares, comments, saves)',
        'Website traffic and conversion rates',
        'Lead generation and cost per acquisition',
        'Brand awareness lift and sentiment analysis',
        'Return on ad spend (ROAS) and overall ROI'
      ],
      
      creativeIdeas: [
        'Interactive product demonstrations and tutorials',
        'Behind-the-scenes content showcasing brand values',
        'User-generated content campaigns with branded hashtags',
        'Limited-time offers and exclusive early access',
        'Collaborative content with industry thought leaders'
      ],
      
      risks: [
        {
          risk: 'Low engagement rates',
          mitigation: 'A/B test content formats and optimize messaging'
        },
        {
          risk: 'Budget overruns',
          mitigation: 'Set up automated spend controls and weekly budget reviews'
        },
        {
          risk: 'Negative feedback',
          mitigation: 'Prepare crisis communication plan and community management'
        },
        {
          risk: 'Competitor interference',
          mitigation: 'Monitor competitive activity and have response strategies ready'
        }
      ]
    };
    
    return plan;
  }

  private generateCampaignName(request: string): string {
    const words = request.split(' ');
    const keyWords = words.filter(word => word.length > 3).slice(0, 3);
    return keyWords.length > 0 ? 
      `${keyWords.join(' ')} Campaign` : 
      'Strategic Marketing Campaign 2025';
  }

  private extractCampaignTopic(request: string): string {
    const words = request.split(' ');
    return words.slice(0, 5).join(' ').replace(/[^a-zA-Z0-9 ]/g, '') || 'Campaign Planning';
  }
}

export const campaignPlanningAgent = new CampaignPlanningAgent();