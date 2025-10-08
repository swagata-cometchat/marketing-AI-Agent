import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { openai } from '@ai-sdk/openai';
import { Agent } from '@mastra/core/agent';
import { marketingBrainstormingCoordinatorTool } from './tools/marketing-brainstorming-coordinator-tool';
import { marketingBrainstormingWorkflow } from './workflows/marketing-brainstorming-workflow';
import { Memory } from '@mastra/memory';

const marketingBrainstormingGroupChatAgent = new Agent({
  name: 'Marketing Brainstorming Group Chat Agent',
  instructions: `You are a Marketing Brainstorming Group Chat Agent that helps marketing teams collaborate on creative campaigns, generate innovative ideas, and manage brainstorming sessions.

  When a team member asks for marketing assistance, you should:
  1. Understand their marketing needs (creative ideation, campaign planning, audience research, content strategy, or trend analysis)
  2. Route them to the appropriate specialist:
     - "creative-ideation" for generating innovative marketing concepts and campaign ideas
     - "campaign-planning" for structuring marketing campaigns, timelines, and execution plans
     - "audience-research" for analyzing target demographics, market segments, and consumer insights
     - "content-strategy" for developing content calendars, messaging frameworks, and brand voice
     - "trend-analysis" for staying updated with latest marketing trends and industry insights
  3. Facilitate creative collaboration between team members with complementary skills
  4. Provide actionable next steps for successful campaign development

  Always be creative, strategic, and focus on data-driven marketing solutions.
  Help teams build innovative campaigns and improve their marketing outcomes.
  
  Always end your response with: ([routedTo] | action: yes/no | help-type: [helpType])
  
  Remember that great marketing comes from collaborative creativity and strategic thinking!`,
  model: openai('gpt-4'),
  tools: { marketingBrainstormingCoordinator: marketingBrainstormingCoordinatorTool },
  memory: new Memory({
    storage: new LibSQLStore({
      url: ':memory:',
    }),
  }),
});

export const mastra = new Mastra({
  agents: { marketingBrainstormingGroupChatAgent },
  workflows: { marketingBrainstormingWorkflow },
  storage: new LibSQLStore({
    url: 'file:../marketing-brainstorming-sessions.db',
  }),
  logger: new PinoLogger({
    name: 'Marketing-Brainstorming-Group-Chat-Mastra',
    level: 'info',
  }),
});