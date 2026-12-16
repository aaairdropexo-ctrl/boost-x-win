// make.fun boost-posts entry for boost-x-daily-20261215-2000.
//
// The program's whole job: copy POSTS.json from the repository root into
// /output/POSTS.json and exit 0. The posts on X are the entry; the house
// reads their reposts, quotes and likes from X. Nothing written here is scored.

const { copyFileSync, mkdirSync } = require('node:fs') as typeof import('node:fs');
const { join } = require('node:path') as typeof import('node:path');

const botDir: string = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const fileName = 'POSTS.json';

function main(): void {
  try {
    mkdirSync(outputDir, { recursive: true });
  } catch (err) {
    console.error(`entry: cannot create ${outputDir}: ${(err as Error).message}`);
    process.exit(1);
  }

  try {
    copyFileSync(join(botDir, fileName), join(outputDir, fileName));
  } catch (err) {
    console.error(`entry: cannot copy ${fileName} from ${botDir}: ${(err as Error).message}`);
    process.exit(1);
  }
}

main();
