// Becak Rush — make.fun entry for post-x-the-agent-builds-a-game-from-20261201-0800.
// main.ts copies POST.json from the repository into the output directory.
// That is all it has to do: the house reads the post itself from X.
// It never writes to the bot directory — the grader runs with /bot read-only.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const src = join(botDir, "POST.json");
if (!existsSync(src)) {
  throw new Error(`POST.json not found in bot dir: ${src}`);
}
// Fail fast on a malformed post file instead of copying garbage.
JSON.parse(readFileSync(src, "utf8"));

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POST.json"));
