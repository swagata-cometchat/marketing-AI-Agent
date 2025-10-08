// src/mastra/server/routes.ts
import { ingestSourcesHandler } from './routes/ingest.js';
import { searchDocsHandler } from './routes/searchDocs.js';

// Optional, handy for quick checks in browser or health probes
const rootRoute = {
  method: 'GET',
  path: '/',
  handler: (c: any) => c.text('Campaign FAQ Knowledge Agent - OK'),
};

// API routes for campaign FAQ knowledge agent
export const apiRoutes: Array<any> = [
  rootRoute,
  {
    method: 'POST',
    path: '/api/tools/ingestSources',
    handler: ingestSourcesHandler,
  },
  {
    method: 'POST',
    path: '/api/tools/searchDocs',
    handler: searchDocsHandler,
  },
];