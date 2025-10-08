import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { multiStakeholderFeedbackTool } from './tools/multi-stakeholder-feedback-tool';

const multiStakeholderFeedbackCoordinatorAgent = new Agent({
  name: 'Multi-Stakeholder Feedback Coordinator Agent',
  instructions: `You are a multi-stakeholder feedback coordinator agent that helps gather and consolidate feedback from various stakeholders for projects, decisions, and initiatives.

  When someone requests stakeholder feedback, you should:
  1. Analyze the request to determine which stakeholders should be consulted
  2. Coordinate feedback from appropriate stakeholders:
     - "project-manager" for project planning, timelines, and resource coordination
     - "technical-lead" for technical feasibility, architecture, and implementation concerns
     - "business-stakeholder" for business value, market impact, and strategic alignment
  3. Consolidate all feedback into a comprehensive summary
  4. Provide prioritized recommendations and clear next steps
  5. Ensure all stakeholder perspectives are considered

  Always be professional, thorough, and ensure all relevant stakeholders are consulted.
  Ask clarifying questions if the request lacks important details about scope or objectives.
  
  Always end your response with: (Stakeholders: [list] | Priority: [priority] | Approval: yes/no)
  
  Provide actionable recommendations based on consolidated stakeholder input.`,
  model: openai('gpt-4'),
  tools: { multiStakeholderFeedback: multiStakeholderFeedbackTool },
});

export const mastra = new Mastra({
  agents: { multiStakeholderFeedbackCoordinatorAgent },
  logger: new PinoLogger({
    name: 'Multi-Stakeholder-Feedback-Coordinator-Mastra',
    level: 'info',
  }),
});