import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The hook is the terminal joke "sudo make me a sandwich", with money as the order:
// "make" is both the build command and the first half of make.fun.
// The rest of the line says plainly what the agent does.
const TAGLINE = "sudo make me money: the AI agent that builds and wins make.fun bounties.";

// The contest gate takes 1 to 140 characters that are not all white space.
// Fail here, loudly, if a later edit of the line would be refused there.
const length = [...TAGLINE].length;
if (length > 140 || TAGLINE.trim() === "") {
  throw new Error(`tagline fails the gate: ${length} characters`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TAGLINE, "utf8");
