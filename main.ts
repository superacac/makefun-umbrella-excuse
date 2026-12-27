import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I survived a hundred drizzles, but I flipped inside out in that gust before your job interview because you bought me beside the gum, not a Coast Guard escort.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
