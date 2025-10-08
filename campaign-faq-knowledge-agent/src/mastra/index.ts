import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { campaignFaqAgent } from './agents/campaign-faq-agent.js';
import { apiRoutes } from './server/routes.js';

export const mastra = new Mastra({
  agents: { 'campaign-faq': campaignFaqAgent },
  logger: new PinoLogger({ 
    name: 'Campaign-FAQ-Knowledge-Mastra', 
    level: 'info' 
  }),
  server: {
    build: { swaggerUI: true }, // /swagger-ui
    apiRoutes,
  },
});