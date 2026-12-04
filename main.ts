// Boost X entry for make.fun boost-x-daily-20261204-0800 (Node 22, stdlib only).
// The entry is POSTS.json: four posts from @liuxiaobo8472, each quoting a
// different @makefunai pool post, each carrying make.fun and a play code.
// This program copies POSTS.json to the output directory and exits 0; the
// house scores the posts' reposts, quotes and likes on X.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));

// Self-check: the copied list must hold 1-4 post URLs.
import { readFileSync } from 'node:fs';
const posts = JSON.parse(readFileSync(join(outputDir, 'POSTS.json'), 'utf8')).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list 1-4 post URLs');
  process.exit(1);
}
