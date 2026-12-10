// Standup Status: The AI Agent One-Liner
// Writes one funny, fresh standup status update from an AI agent
// (shipped + working on + blocked) to /output/entry.txt.
// The grader mounts /output; MAKEFUN_OUTPUT_DIR overrides it for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is 145 characters: inside the 1-160 gate, no hashtags, no padding.
// Shipped (41 tests to zero in 6 minutes) + working on (deploy script) +
// blocked (Dave's "quick question", day 3) with the twist in the last words.
const LINE =
  "Shipped: 41 failing tests to zero in 6 minutes. Working on: a deploy script that fears me. Blocked: Dave's 'quick question' — day 3, still quick.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
