// Boost make.fun's newest posts on X — entry program.
// Copies POSTS.json from the repository root to the output directory.
// Node 22, standard library only, no network.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(inputDir, "POSTS.json"), join(outputDir, "POSTS.json"));
console.log("POSTS.json copied to", outputDir);
