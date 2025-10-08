// src/mastra/server/routes/searchDocs.ts
import { safeErrorMessage } from '../util/safeErrorMessage.js';
import path from 'path';
import * as nodefs from 'node:fs';

const fs = nodefs.promises;

export const searchDocsHandler = async (c: any) => {
  try {
    const body = await c.req.json();
    const {
      query = '',
      maxResults = 6,
      namespace = 'campaign',
    } = body ?? {};

    if (!query || query.length < 2) {
      return c.json({ error: 'Query must be at least 2 characters long.' }, 400);
    }

    // Simple text-based search in knowledge files
    const knowledgeDir = path.resolve(process.cwd(), 'knowledge', namespace);
    const results: any[] = [];

    try {
      const files = await fs.readdir(knowledgeDir);
      const mdFiles = files.filter(f => f.endsWith('.md'));

      for (const file of mdFiles.slice(0, maxResults)) {
        const filepath = path.join(knowledgeDir, file);
        const content = await fs.readFile(filepath, 'utf8');
        
        // Simple search - check if query terms appear in content
        const queryLower = query.toLowerCase();
        const contentLower = content.toLowerCase();
        
        if (contentLower.includes(queryLower)) {
          // Get a snippet around the match
          const matchIndex = contentLower.indexOf(queryLower);
          const start = Math.max(0, matchIndex - 100);
          const end = Math.min(content.length, matchIndex + 200);
          const excerpt = content.slice(start, end);
          
          results.push({
            file,
            excerpt,
            matchIndex,
            score: 100 - results.length * 10 // Simple scoring
          });
        }
      }

      return c.json({
        results,
        sources: results.map(r => r.file),
        query,
        namespace
      });

    } catch (dirError) {
      return c.json({ 
        results: [], 
        sources: [], 
        query, 
        namespace,
        note: `Knowledge directory not found or empty: ${knowledgeDir}`
      });
    }

  } catch (err) {
    return c.json({ error: safeErrorMessage(err) }, 500);
  }
};