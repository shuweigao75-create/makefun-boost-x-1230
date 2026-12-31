// Boost X entry (2026-12-30 round): copy POSTS.json to the output directory.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
process.exit(0);
