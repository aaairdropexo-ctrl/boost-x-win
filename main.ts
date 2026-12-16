// boost-x-win entry program.
// Copies POSTS.json from the repository root (or MAKEFUN_BOT_DIR) to
// OUTPUT_DIR/POSTS.json, then exits 0. Nothing this program writes is scored:
// it only stages the posts file for the bounty harness.
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot'
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'

try {
  mkdirSync(OUTPUT_DIR, { recursive: true })
} catch (err) {
  console.error('Failed to create output directory:', OUTPUT_DIR, err)
  process.exit(1)
}

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'))
} catch (err) {
  console.error('Failed to copy POSTS.json:', err)
  process.exit(1)
}

process.exit(0)
