// src/mastra/server/routes/ingest.ts
import { safeErrorMessage } from '../util/safeErrorMessage.js';
import path from 'path';
import * as nodefs from 'node:fs';
import axios from 'axios';
import * as cheerio from 'cheerio';

const fs = nodefs.promises;

// Simple direct ingestion without tool framework
export const ingestSourcesHandler = async (c: any) => {
  try {
    const body = await c.req.json();
    const {
      sources = [],
      files = [],
      namespace = 'campaign',
      allowInsecureTLS = false,
    } = body ?? {};

    if ((sources.length + files.length) === 0) {
      return c.json({ error: 'Provide at least one entry in `sources` or `files`.' }, 400);
    }

    const written: any[] = [];
    
    // Find the actual project root by looking for package.json
    let projectRoot = process.cwd();
    while (projectRoot !== path.dirname(projectRoot)) {
      const packageJsonPath = path.join(projectRoot, 'package.json');
      try {
        await fs.access(packageJsonPath);
        break;
      } catch {
        projectRoot = path.dirname(projectRoot);
      }
    }
    
    // Create knowledge directory in the correct location
    const knowledgeDir = path.resolve(projectRoot, 'knowledge', namespace);
    await fs.mkdir(knowledgeDir, { recursive: true });

    // Process sources (URLs or text)
    for (const source of sources) {
      try {
        if (/^https?:\/\//i.test(source)) {
          // Handle URL
          const response = await axios.get(source, { timeout: 30000 });
          let content = '';
          
          if (source.toLowerCase().includes('.pdf')) {
            content = `# PDF Content from ${source}\n\n[PDF content processing would go here]`;
          } else {
            const $ = cheerio.load(response.data);
            const title = $('title').first().text() || source;
            const text = $('body').text().replace(/\s+/g, ' ').trim();
            content = `# ${title}\n\nSource: ${source}\n\n${text}`;
          }
          
          const filename = source.replace(/[^a-z0-9]/gi, '-').toLowerCase().slice(0, 100) + '.md';
          const filepath = path.join(knowledgeDir, filename);
          await fs.writeFile(filepath, content, 'utf8');
          
          written.push({
            file: path.relative(projectRoot, filepath),
            bytes: Buffer.byteLength(content, 'utf8'),
            kind: 'url',
            source
          });
        } else {
          // Handle raw text
          const filename = `campaign-ingested-${Date.now()}.md`;
          const filepath = path.join(knowledgeDir, filename);
          const content = `# Campaign Knowledge\n\n${source}`;
          await fs.writeFile(filepath, content, 'utf8');
          
          written.push({
            file: path.relative(projectRoot, filepath),
            bytes: Buffer.byteLength(content, 'utf8'),
            kind: 'text',
            source: 'inline'
          });
        }
      } catch (error: any) {
        written.push({
          file: `ERROR: ${error.message} @ ${source}`,
          bytes: 0,
          kind: 'error',
          source
        });
      }
    }

    // Process files
    for (const file of files) {
      try {
        const content = await fs.readFile(file, 'utf8');
        const filename = path.basename(file).replace(/\.[^/.]+$/, "") + '.md';
        const filepath = path.join(knowledgeDir, filename);
        await fs.writeFile(filepath, content, 'utf8');
        
        written.push({
          file: path.relative(projectRoot, filepath),
          bytes: Buffer.byteLength(content, 'utf8'),
          kind: 'file',
          source: file
        });
      } catch (error: any) {
        written.push({
          file: `ERROR: ${error.message} @ ${file}`,
          bytes: 0,
          kind: 'error',
          source: file
        });
      }
    }

    return c.json({ written });
  } catch (err) {
    return c.json({ error: safeErrorMessage(err) }, 500);
  }
};