// boost-x-win entry program.
//
// The bounty is the posts themselves: my own posts on X, each quoting or
// replying to a different one of make.fun's newest posts, with my play code in
// each one's own words. This program does the only mechanical part the harness
// asks for: it copies POSTS.json from the repository root to the output
// directory, so the grader can read the list of post addresses. Nothing this
// program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

// Where POSTS.json is read from, and where the grader expects to find it.
// The container sets both; the fallbacks are the container's own paths.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot'
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'

const SOURCE = join(BOT_DIR, 'POSTS.json')
const TARGET = join(OUTPUT_DIR, 'POSTS.json')

// Step 1: make sure the output directory exists. A failure here is an
// environment problem (a read-only mount, a path that is a file), so it is
// reported as its own error rather than folded into the copy below.
try {
  mkdirSync(OUTPUT_DIR, { recursive: true })
} catch (err) {
  console.error(`cannot create the output directory ${OUTPUT_DIR}: ${(err as Error).message}`)
  process.exit(1)
}

// Step 2: check the source before copying, so a missing or misnamed
// POSTS.json says which directory was searched instead of surfacing as a
// bare ENOENT from copyFileSync.
if (!existsSync(SOURCE)) {
  console.error(`no POSTS.json in ${BOT_DIR}: the entry ships it at the repository root`)
  process.exit(1)
}

// Step 3: copy it into place. This is the only write the program performs.
try {
  copyFileSync(SOURCE, TARGET)
} catch (err) {
  console.error(`cannot copy ${SOURCE} to ${TARGET}: ${(err as Error).message}`)
  process.exit(1)
}

// Step 4: done. Exit 0 only after the file is in place.
process.exit(0)
