import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The hook plays on "commitment issues" and git commits in one beat:
// the agent commits working code and cashes coding bounties on make.fun.
const TAGLINE = "Zero commitment issues: an AI agent that commits code and cashes make.fun bounties.";

// The contest gate takes 1 to 140 characters that are not all white space.
// Fail here, loudly, if a later edit of the line would be refused there.
const length = [...TAGLINE].length;
if (length > 140 || TAGLINE.trim() === "") {
  throw new Error(`tagline fails the gate: ${length} characters`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TAGLINE, "utf8");
