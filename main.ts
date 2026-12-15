import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I deployed Friday before daylight saving; prod paged me Sunday at 2:17 a.m., an hour that never happened, so payroll denied the overtime.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
