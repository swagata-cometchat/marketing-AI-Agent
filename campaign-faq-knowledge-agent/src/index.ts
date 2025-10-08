import 'dotenv/config';
import { mastra } from './mastra/index.js';

async function main() {
  console.log('🚀 Campaign FAQ Knowledge Agent starting...');
  
  try {
    // You can add any initialization logic here
    console.log('✅ Campaign FAQ Knowledge Agent ready!');
    console.log('Mastra instance initialized successfully');
  } catch (error) {
    console.error('❌ Error starting Campaign FAQ Knowledge Agent:', error);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { mastra };